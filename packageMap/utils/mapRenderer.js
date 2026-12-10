/**
 * mapRenderer.js — 纯 Canvas 2D 行政区划热力地图渲染器
 *
 * 分两步：
 *   1. prepareMap()  把 GeoJSON 一次性投影成画布坐标并计算标注点、价格区间（只在切换城市/尺寸变化时做）
 *   2. drawMap()     用已投影好的路径绘制，高亮切换时只重绘，不再重复投影
 * hitTest() 使用真实多边形（射线法）判断点击，而不是外接矩形，避免相邻区县误选。
 */

// 颜色渐变：从低价（冷色调）到高价（暖色调）
const COLOR_STOPS = [
  { pos: 0.0, r: 79, g: 195, b: 186 },   // 青绿 #4FC3BA
  { pos: 0.25, r: 72, g: 209, b: 130 },  // 翠绿 #48D182
  { pos: 0.5, r: 253, g: 216, b: 53 },   // 明黄 #FDD835
  { pos: 0.75, r: 255, g: 138, b: 61 },  // 橙色 #FF8A3D
  { pos: 1.0, r: 239, g: 68, b: 68 }     // 红色 #EF4444
];

const NO_DATA_COLOR = { r: 71, g: 85, b: 105 };
const PADDING = 20;
const LEGEND_SPACE = 56; // 底部给图例留出的高度，避免图例压住南部区县

function lerpColor(t) {
  t = Math.max(0, Math.min(1, t));
  let lower = COLOR_STOPS[0];
  let upper = COLOR_STOPS[COLOR_STOPS.length - 1];
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    if (t >= COLOR_STOPS[i].pos && t <= COLOR_STOPS[i + 1].pos) {
      lower = COLOR_STOPS[i];
      upper = COLOR_STOPS[i + 1];
      break;
    }
  }
  const range = upper.pos - lower.pos;
  const f = range === 0 ? 0 : (t - lower.pos) / range;
  return {
    r: Math.round(lower.r + (upper.r - lower.r) * f),
    g: Math.round(lower.g + (upper.g - lower.g) * f),
    b: Math.round(lower.b + (upper.b - lower.b) * f)
  };
}

function colorToRgba(c, alpha) {
  return `rgba(${c.r},${c.g},${c.b},${alpha === undefined ? 1 : alpha})`;
}

/** 返回 feature 的多边形数组，每个多边形是 [外环, 洞1, 洞2...] */
function getPolygons(feature) {
  return feature.geometry.type === 'MultiPolygon'
    ? feature.geometry.coordinates
    : [feature.geometry.coordinates];
}

function getBounds(features) {
  let minLng = Infinity, maxLng = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach((f) => {
    getPolygons(f).forEach((poly) => {
      poly.forEach((ring) => {
        ring.forEach(([lng, lat]) => {
          if (lng < minLng) minLng = lng;
          if (lng > maxLng) maxLng = lng;
          if (lat < minLat) minLat = lat;
          if (lat > maxLat) maxLat = lat;
        });
      });
    });
  });
  return { minLng, maxLng, minLat, maxLat };
}

/**
 * 构造投影函数。经度按所在纬度的 cos 压缩（等距圆柱投影），
 * 否则高纬度城市会被横向拉宽变形。
 */
function createProjector(bounds, width, height) {
  const kx = Math.cos(((bounds.minLat + bounds.maxLat) / 2) * Math.PI / 180);
  const geoW = (bounds.maxLng - bounds.minLng) * kx || 1;
  const geoH = (bounds.maxLat - bounds.minLat) || 1;
  const pw = width - PADDING * 2;
  const ph = height - PADDING * 2 - LEGEND_SPACE;
  const scale = Math.min(pw / geoW, ph / geoH);
  const offsetX = PADDING + (pw - geoW * scale) / 2;
  const offsetY = PADDING + (ph - geoH * scale) / 2;
  return ([lng, lat]) => [
    offsetX + (lng - bounds.minLng) * kx * scale,
    offsetY + (bounds.maxLat - lat) * scale
  ];
}

/** 多边形有向面积与面积重心（shoelace 公式），用于标注位置 */
function ringAreaCentroid(ring) {
  let area = 0, cx = 0, cy = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x0, y0] = ring[j];
    const [x1, y1] = ring[i];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }
  area /= 2;
  if (Math.abs(area) < 1e-9) {
    const n = ring.length || 1;
    return { area: 0, x: ring.reduce((s, p) => s + p[0], 0) / n, y: ring.reduce((s, p) => s + p[1], 0) / n };
  }
  return { area: Math.abs(area), x: cx / (6 * area), y: cy / (6 * area) };
}

function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/** 点在多边形内：在外环内且不在任何洞内 */
function pointInPolygon(x, y, poly) {
  if (!pointInRing(x, y, poly[0])) return false;
  for (let k = 1; k < poly.length; k++) {
    if (pointInRing(x, y, poly[k])) return false;
  }
  return true;
}

/**
 * 预处理：投影 + 价格区间 + 标注点。
 * @param {Object} geoJSON FeatureCollection
 * @param {Object} priceData { 区名: { pricePerSqm, momChange } }
 * @param {Number} width  画布 CSS 宽度
 * @param {Number} height 画布 CSS 高度
 */
function prepareMap(geoJSON, priceData, width, height) {
  const features = geoJSON.features || [];
  const project = createProjector(getBounds(features), width, height);

  const prices = Object.values(priceData).map((d) => d.pricePerSqm).filter((v) => v > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const priceRange = maxPrice - minPrice || 1;

  const areas = features.map((feature) => {
    const name = feature.properties.name || '';
    const data = priceData[name];
    const price = data && data.pricePerSqm > 0 ? data.pricePerSqm : 0;
    const polygons = getPolygons(feature).map((poly) => poly.map((ring) => ring.map(project)));

    // 标注放在面积最大的那块多边形的面积重心上（飞地/岛屿不会把标注拉偏）
    let best = { area: -1, x: 0, y: 0 };
    let totalArea = 0;
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    polygons.forEach((poly) => {
      const c = ringAreaCentroid(poly[0]);
      totalArea += c.area;
      if (c.area > best.area) best = c;
      poly[0].forEach(([x, y]) => {
        if (x < x1) x1 = x;
        if (x > x2) x2 = x;
        if (y < y1) y1 = y;
        if (y > y2) y2 = y;
      });
    });

    return {
      name,
      price,
      momChange: data ? data.momChange : null,
      color: price > 0 ? lerpColor((price - minPrice) / priceRange) : null,
      polygons,
      bbox: { x1, y1, x2, y2 },
      area: totalArea,
      centerX: best.x,
      centerY: best.y
    };
  });

  return { width, height, minPrice, maxPrice, areas };
}

function tracePolygon(ctx, poly, dpr) {
  ctx.beginPath();
  poly.forEach((ring) => {
    ring.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x * dpr, y * dpr);
      else ctx.lineTo(x * dpr, y * dpr);
    });
    ctx.closePath();
  });
}

function shortLabel(name) {
  let label = name.replace(/(土家族|苗族|自治县)+$/, '').replace(/[市区县]$/, '');
  if (label.length > 4) label = `${label.slice(0, 3)}…`;
  return label;
}

function formatPriceShort(price) {
  return price >= 10000 ? `${(price / 10000).toFixed(1)}万` : `${price}`;
}

/**
 * 绘制地图
 * @param {CanvasRenderingContext2D} ctx
 * @param {Object} prepared prepareMap() 的结果
 * @param {Number} dpr 设备像素比
 * @param {String|null} highlightName 高亮区名
 */
function drawMap(ctx, prepared, dpr, highlightName) {
  const { width, height, areas, minPrice, maxPrice } = prepared;
  const W = width * dpr;
  const H = height * dpr;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);
  ctx.lineJoin = 'round';

  let highlighted = null;
  areas.forEach((area) => {
    const isHighlight = area.name === highlightName;
    if (isHighlight) highlighted = area;
    const fill = area.color
      ? colorToRgba(area.color, isHighlight ? 0.95 : 0.75)
      : colorToRgba(NO_DATA_COLOR, isHighlight ? 0.6 : 0.35);
    area.polygons.forEach((poly) => {
      tracePolygon(ctx, poly, dpr);
      ctx.fillStyle = fill;
      ctx.fill('evenodd');
      ctx.strokeStyle = area.color ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.15)';
      ctx.lineWidth = (area.color ? 1.2 : 0.8) * dpr;
      ctx.stroke();
    });
  });

  // 高亮描边最后画，避免被相邻区县的边线盖住
  if (highlighted) {
    highlighted.polygons.forEach((poly) => {
      tracePolygon(ctx, poly, dpr);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3 * dpr;
      ctx.stroke();
    });
  }

  drawLabels(ctx, areas, dpr, highlightName);
  if (maxPrice > 0) drawLegend(ctx, W, H, dpr, minPrice, maxPrice);
}

/**
 * 标注：高亮区 → 有价格的大区 → 其他，依次放置；与已放置标注重叠则跳过，
 * 避免市中心小区县文字糊成一团（被跳过的区仍可点击或在排行榜里查看）。
 */
function drawLabels(ctx, areas, dpr, highlightName) {
  const fontSize = 11;
  const smallFontSize = 9;
  const placed = [];
  const order = areas.slice().sort((a, b) => {
    if (a.name === highlightName) return -1;
    if (b.name === highlightName) return 1;
    if (!!a.price !== !!b.price) return a.price ? -1 : 1;
    return b.area - a.area;
  });

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  order.forEach((area) => {
    const isHighlight = area.name === highlightName;
    const label = shortLabel(area.name);
    const priceText = area.price > 0 ? formatPriceShort(area.price) : '';
    // 估算文字占位（中文约 1em 宽，数字约 0.6em），四周再留 3px 间隙
    const boxW = Math.max(label.length * fontSize, priceText.length * smallFontSize * 0.7) + 6;
    const boxH = (priceText ? fontSize * 1.2 + smallFontSize * 1.2 : fontSize * 1.2) + 6;
    const box = {
      x1: area.centerX - boxW / 2,
      x2: area.centerX + boxW / 2,
      y1: area.centerY - boxH / 2,
      y2: area.centerY + boxH / 2
    };
    const overlaps = placed.some((p) => box.x1 < p.x2 && box.x2 > p.x1 && box.y1 < p.y2 && box.y2 > p.y1);
    if (overlaps && !isHighlight) return;
    placed.push(box);

    const px = area.centerX * dpr;
    const py = area.centerY * dpr;
    const nameY = priceText ? py - (smallFontSize * 0.6) * dpr : py;
    ctx.font = `${isHighlight ? 'bold ' : ''}${fontSize * dpr}px -apple-system, sans-serif`;
    ctx.fillStyle = isHighlight ? '#ffffff' : 'rgba(255,255,255,0.92)';
    ctx.fillText(label, px, nameY);

    if (priceText) {
      ctx.font = `bold ${smallFontSize * dpr}px -apple-system, sans-serif`;
      ctx.fillStyle = isHighlight ? '#fde68a' : 'rgba(253,230,138,0.85)';
      ctx.fillText(priceText, px, py + (fontSize * 0.6) * dpr);
    }
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function drawLegend(ctx, W, H, dpr, minPrice, maxPrice) {
  const legendW = 160 * dpr;
  const legendH = 14 * dpr;
  const legendX = (W - legendW) / 2;
  const legendY = H - 28 * dpr;

  const bgPadX = 16 * dpr;
  const bgPadY = 8 * dpr;
  roundRectPath(
    ctx,
    legendX - bgPadX,
    legendY - bgPadY - 14 * dpr,
    legendW + bgPadX * 2,
    legendH + bgPadY * 2 + 14 * dpr,
    8 * dpr
  );
  ctx.fillStyle = 'rgba(15,23,42,0.75)';
  ctx.fill();

  const grad = ctx.createLinearGradient(legendX, 0, legendX + legendW, 0);
  COLOR_STOPS.forEach((stop) => grad.addColorStop(stop.pos, `rgb(${stop.r},${stop.g},${stop.b})`));
  roundRectPath(ctx, legendX, legendY, legendW, legendH, 4 * dpr);
  ctx.fillStyle = grad;
  ctx.fill();

  const fmt = (p) => (p >= 10000 ? `${(p / 10000).toFixed(1)}万/㎡` : `${p}元/㎡`);
  ctx.font = `bold ${10 * dpr}px -apple-system, sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.textAlign = 'left';
  ctx.fillText(fmt(minPrice), legendX, legendY - 5 * dpr);
  ctx.textAlign = 'right';
  ctx.fillText(fmt(maxPrice), legendX + legendW, legendY - 5 * dpr);
}

/**
 * 点击命中：先用外接矩形快速过滤，再做真实多边形判断。
 * 坐标为画布 CSS 像素。
 */
function hitTest(x, y, prepared) {
  if (!prepared) return null;
  const areas = prepared.areas;
  for (let i = areas.length - 1; i >= 0; i--) {
    const a = areas[i];
    const b = a.bbox;
    if (x < b.x1 || x > b.x2 || y < b.y1 || y > b.y2) continue;
    if (a.polygons.some((poly) => pointInPolygon(x, y, poly))) return a;
  }
  return null;
}

module.exports = {
  prepareMap,
  drawMap,
  hitTest,
  lerpColor,
  colorToRgba,
  pointInPolygon,
  COLOR_STOPS
};
