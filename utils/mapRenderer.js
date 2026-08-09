/**
 * mapRenderer.js — 纯 Canvas 2D 行政区划热力地图渲染器
 * 功能：读取 GeoJSON，将各区县按均价染色绘制到 Canvas 上，支持点击交互
 */

// 颜色渐变：从低价（冷色调）到高价（暖色调）
const COLOR_STOPS = [
  { pos: 0.0, r: 79, g: 195, b: 186 },   // 青绿 #4FC3BA
  { pos: 0.25, r: 72, g: 209, b: 130 },   // 翠绿 #48D182
  { pos: 0.5, r: 253, g: 216, b: 53 },    // 明黄 #FDD835
  { pos: 0.75, r: 255, g: 138, b: 61 },   // 橙色 #FF8A3D
  { pos: 1.0, r: 239, g: 68, b: 68 }      // 红色 #EF4444
];

function lerpColor(t) {
  t = Math.max(0, Math.min(1, t));
  let lower = COLOR_STOPS[0], upper = COLOR_STOPS[COLOR_STOPS.length - 1];
  for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
    if (t >= COLOR_STOPS[i].pos && t <= COLOR_STOPS[i + 1].pos) {
      lower = COLOR_STOPS[i];
      upper = COLOR_STOPS[i + 1];
      break;
    }
  }
  const range = upper.pos - lower.pos;
  const f = range === 0 ? 0 : (t - lower.pos) / range;
  const r = Math.round(lower.r + (upper.r - lower.r) * f);
  const g = Math.round(lower.g + (upper.g - lower.g) * f);
  const b = Math.round(lower.b + (upper.b - lower.b) * f);
  return { r, g, b };
}

function colorToRgba(c, alpha) {
  return `rgba(${c.r},${c.g},${c.b},${alpha || 1})`;
}

/**
 * 从 GeoJSON FeatureCollection 中提取每个 feature 的 bounding box
 * 返回整体的 bounding box
 */
function getBounds(features) {
  let minLng = Infinity, maxLng = -Infinity, minLat = Infinity, maxLat = -Infinity;
  features.forEach(f => {
    const coords = f.geometry.type === 'MultiPolygon'
      ? f.geometry.coordinates.flat(1)
      : f.geometry.coordinates;
    coords.forEach(ring => {
      ring.forEach(([lng, lat]) => {
        if (lng < minLng) minLng = lng;
        if (lng > maxLng) maxLng = lng;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      });
    });
  });
  return { minLng, maxLng, minLat, maxLat };
}

/**
 * 将经纬度转为 canvas 坐标
 */
function project(lng, lat, bounds, canvasW, canvasH, padding) {
  const pw = canvasW - padding * 2;
  const ph = canvasH - padding * 2;
  const geoW = bounds.maxLng - bounds.minLng;
  const geoH = bounds.maxLat - bounds.minLat;
  const scaleX = pw / geoW;
  const scaleY = ph / geoH;
  const scale = Math.min(scaleX, scaleY);
  const offsetX = padding + (pw - geoW * scale) / 2;
  const offsetY = padding + (ph - geoH * scale) / 2;
  const x = offsetX + (lng - bounds.minLng) * scale;
  const y = offsetY + (bounds.maxLat - lat) * scale; // Y 轴翻转
  return { x, y };
}

/**
 * 计算一个多边形的重心（用于标注文字）
 */
function getCentroid(rings) {
  let totalX = 0, totalY = 0, totalLen = 0;
  rings.forEach(ring => {
    ring.forEach(([lng, lat]) => {
      totalX += lng;
      totalY += lat;
      totalLen++;
    });
  });
  return totalLen > 0 ? [totalX / totalLen, totalY / totalLen] : [0, 0];
}

/**
 * 获取 feature 的所有 polygon 环
 */
function getPolygons(feature) {
  if (feature.geometry.type === 'MultiPolygon') {
    return feature.geometry.coordinates.map(poly => poly);
  }
  return [feature.geometry.coordinates];
}

/**
 * 主渲染函数
 * @param {CanvasRenderingContext2D} ctx - Canvas 2D 上下文
 * @param {Object} geoJSON - GeoJSON FeatureCollection
 * @param {Object} priceData - { "区名": { pricePerSqm, momChange } }
 * @param {Number} canvasW - canvas 宽度(px)
 * @param {Number} canvasH - canvas 高度(px)
 * @param {Number} dpr - 设备像素比
 * @param {String|null} highlightName - 当前高亮的区域名
 * @returns {Array} hitAreas - 可用于点击判定的区域信息
 */
function renderMap(ctx, geoJSON, priceData, canvasW, canvasH, dpr, highlightName) {
  const features = geoJSON.features || [];
  const bounds = getBounds(features);
  const padding = 20 * dpr;
  const W = canvasW * dpr;
  const H = canvasH * dpr;

  // 计算价格范围
  const prices = Object.values(priceData).map(d => d.pricePerSqm).filter(v => v > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 1;
  const priceRange = maxPrice - minPrice || 1;

  ctx.clearRect(0, 0, W, H);

  // 绘制背景
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  const hitAreas = [];

  // 绘制各区域
  features.forEach(feature => {
    const name = feature.properties.name || '';
    const data = priceData[name];
    const price = data ? data.pricePerSqm : 0;
    const t = price > 0 ? (price - minPrice) / priceRange : -1;
    const isHighlight = name === highlightName;
    const polygons = getPolygons(feature);

    // 选择颜色
    let fillColor, strokeColor, lineWidth;
    if (t >= 0) {
      const c = lerpColor(t);
      fillColor = isHighlight ? colorToRgba(c, 0.95) : colorToRgba(c, 0.75);
      strokeColor = isHighlight ? '#ffffff' : 'rgba(255,255,255,0.35)';
      lineWidth = isHighlight ? 3 * dpr : 1.2 * dpr;
    } else {
      fillColor = isHighlight ? 'rgba(100,116,139,0.6)' : 'rgba(71,85,105,0.35)';
      strokeColor = isHighlight ? '#ffffff' : 'rgba(255,255,255,0.15)';
      lineWidth = isHighlight ? 2.5 * dpr : 0.8 * dpr;
    }

    // 绘制多边形
    polygons.forEach(poly => {
      poly.forEach((ring, ringIdx) => {
        ctx.beginPath();
        ring.forEach(([lng, lat], i) => {
          const { x, y } = project(lng, lat, bounds, canvasW, canvasH, padding / dpr);
          const px = x * dpr;
          const py = y * dpr;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        if (ringIdx === 0) {
          ctx.fillStyle = fillColor;
          ctx.fill();
        }
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      });
    });

    // 计算重心用于文字标注
    const allRings = polygons.flat();
    const [cLng, cLat] = getCentroid(allRings);
    const { x: cx, y: cy } = project(cLng, cLat, bounds, canvasW, canvasH, padding / dpr);

    hitAreas.push({
      name,
      centerX: cx,
      centerY: cy,
      price,
      momChange: data ? data.momChange : null,
      bounds: (() => {
        let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
        allRings.forEach(ring => {
          ring.forEach(([lng, lat]) => {
            const { x, y } = project(lng, lat, bounds, canvasW, canvasH, padding / dpr);
            if (x < x1) x1 = x; if (x > x2) x2 = x;
            if (y < y1) y1 = y; if (y > y2) y2 = y;
          });
        });
        return { x1, y1, x2, y2 };
      })()
    });
  });

  // 绘制文字标注
  const fontSize = Math.max(9, Math.round(11 * dpr));
  const smallFontSize = Math.max(7, Math.round(9 * dpr));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  hitAreas.forEach(area => {
    const px = area.centerX * dpr;
    const py = area.centerY * dpr;
    const isHighlightArea = area.name === highlightName;

    // 区名
    ctx.font = `${isHighlightArea ? 'bold ' : ''}${fontSize}px -apple-system, sans-serif`;
    ctx.fillStyle = isHighlightArea ? '#ffffff' : 'rgba(255,255,255,0.92)';
    
    // 简化长区名
    let displayName = area.name.replace(/市$/, '').replace(/区$/, '').replace(/县$/, '');
    if (displayName.length > 4) displayName = displayName.slice(0, 3) + '..';
    ctx.fillText(displayName, px, py - smallFontSize * 0.6);

    // 均价
    if (area.price > 0) {
      ctx.font = `bold ${smallFontSize}px -apple-system, sans-serif`;
      ctx.fillStyle = isHighlightArea ? '#fde68a' : 'rgba(253,230,138,0.85)';
      const priceText = area.price >= 10000
        ? `${(area.price / 10000).toFixed(1)}万`
        : `${area.price}`;
      ctx.fillText(priceText, px, py + fontSize * 0.6);
    }
  });

  // 绘制图例
  drawLegend(ctx, W, H, dpr, minPrice, maxPrice);

  return hitAreas;
}

/**
 * 绘制图例
 */
function drawLegend(ctx, W, H, dpr, minPrice, maxPrice) {
  const legendW = 160 * dpr;
  const legendH = 14 * dpr;
  const legendX = (W - legendW) / 2;
  const legendY = H - 40 * dpr;

  // 渐变色条
  const grad = ctx.createLinearGradient(legendX, 0, legendX + legendW, 0);
  COLOR_STOPS.forEach(stop => {
    grad.addColorStop(stop.pos, `rgb(${stop.r},${stop.g},${stop.b})`);
  });

  // 圆角矩形背景
  const bgPadX = 16 * dpr;
  const bgPadY = 10 * dpr;
  const bgX = legendX - bgPadX;
  const bgY = legendY - bgPadY - 14 * dpr;
  const bgW = legendW + bgPadX * 2;
  const bgH = legendH + bgPadY * 2 + 18 * dpr;
  const bgR = 8 * dpr;
  ctx.beginPath();
  ctx.moveTo(bgX + bgR, bgY);
  ctx.lineTo(bgX + bgW - bgR, bgY);
  ctx.arcTo(bgX + bgW, bgY, bgX + bgW, bgY + bgR, bgR);
  ctx.lineTo(bgX + bgW, bgY + bgH - bgR);
  ctx.arcTo(bgX + bgW, bgY + bgH, bgX + bgW - bgR, bgY + bgH, bgR);
  ctx.lineTo(bgX + bgR, bgY + bgH);
  ctx.arcTo(bgX, bgY + bgH, bgX, bgY + bgH - bgR, bgR);
  ctx.lineTo(bgX, bgY + bgR);
  ctx.arcTo(bgX, bgY, bgX + bgR, bgY, bgR);
  ctx.closePath();
  ctx.fillStyle = 'rgba(15,23,42,0.75)';
  ctx.fill();

  // 色条
  const barR = 4 * dpr;
  ctx.beginPath();
  ctx.moveTo(legendX + barR, legendY);
  ctx.lineTo(legendX + legendW - barR, legendY);
  ctx.arcTo(legendX + legendW, legendY, legendX + legendW, legendY + barR, barR);
  ctx.lineTo(legendX + legendW, legendY + legendH - barR);
  ctx.arcTo(legendX + legendW, legendY + legendH, legendX + legendW - barR, legendY + legendH, barR);
  ctx.lineTo(legendX + barR, legendY + legendH);
  ctx.arcTo(legendX, legendY + legendH, legendX, legendY + legendH - barR, barR);
  ctx.lineTo(legendX, legendY + barR);
  ctx.arcTo(legendX, legendY, legendX + barR, legendY, barR);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // 标注文字
  const labelFontSize = Math.max(8, Math.round(10 * dpr));
  ctx.font = `bold ${labelFontSize}px -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.8)';

  const formatPrice = (p) => {
    if (p >= 10000) return `${(p / 10000).toFixed(1)}万/㎡`;
    return `${p}元/㎡`;
  };

  ctx.textAlign = 'left';
  ctx.fillText(formatPrice(minPrice), legendX, legendY - 6 * dpr);
  ctx.textAlign = 'right';
  ctx.fillText(formatPrice(maxPrice), legendX + legendW, legendY - 6 * dpr);
}

/**
 * 点击命中检测
 */
function hitTest(x, y, hitAreas) {
  // 使用简单的 bounding box 命中测试
  for (let i = hitAreas.length - 1; i >= 0; i--) {
    const area = hitAreas[i];
    const b = area.bounds;
    if (x >= b.x1 && x <= b.x2 && y >= b.y1 && y <= b.y2) {
      return area;
    }
  }
  return null;
}

module.exports = {
  renderMap,
  hitTest,
  lerpColor,
  colorToRgba,
  COLOR_STOPS
};
