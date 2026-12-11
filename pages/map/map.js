const { renderMap, hitTest, lerpColor, colorToRgba } = require('../../utils/mapRenderer');

const { districtPriceMap } = require('../../utils/districtData');

const AVAILABLE_CITIES = ['南宁', '北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '西安', '重庆', '天津'];
const DATA_DATE = '2026-05-22';

/**
 * 将区县价格数据转为 { "区名": { pricePerSqm, momChange } } 格式
 * 同时匹配 GeoJSON 中的区名（可能有后缀差异）
 */
function buildPriceMap(districtList, geoJSON) {
  const map = {};
  const features = geoJSON.features || [];

  districtList.forEach(d => {
    // 直接用名字匹配
    map[d.name] = { pricePerSqm: d.pricePerSqm || 0, momChange: d.momChange };
  });

  // 尝试将 GeoJSON feature name 与 districtList 名字模糊匹配
  features.forEach(f => {
    const geoName = f.properties.name || '';
    if (map[geoName]) return; // 已经精确匹配

    // 尝试去掉后缀匹配
    for (const d of districtList) {
      const dShort = d.name.replace(/[市区县]$/, '');
      const gShort = geoName.replace(/[市区县]$/, '');
      if (dShort === gShort || geoName.includes(dShort) || d.name.includes(gShort)) {
        map[geoName] = { pricePerSqm: d.pricePerSqm || 0, momChange: d.momChange };
        break;
      }
    }
  });

  return map;
}

function formatPrice(price) {
  if (!price || price <= 0) return '暂无';
  return price.toLocaleString('zh-CN') + ' 元/㎡';
}

function formatMom(mom) {
  if (mom === null || mom === undefined) return '暂无';
  const prefix = mom > 0 ? '+' : '';
  return prefix + mom.toFixed(2) + '%';
}

function getMomColor(mom) {
  if (mom === null || mom === undefined) return 'momFlat';
  if (mom > 0) return 'momUp';
  if (mom < 0) return 'momDown';
  return 'momFlat';
}

Page({
  data: {
    cityName: '南宁',
    availableCities: AVAILABLE_CITIES,
    dataDate: DATA_DATE,
    loading: true,
    selectedDistrict: null,
    sortedDistricts: [],
    fromCity: ''
  },

  hitAreas: [],
  canvasWidth: 0,
  canvasHeight: 0,

  onLoad(options) {
    const city = options.city || '南宁';
    this.setData({
      cityName: city,
      fromCity: options.fromCity || ''
    });
    this.loadCityMap(city);
  },

  loadCityMap(cityName) {
    this.setData({ loading: true, selectedDistrict: null });

    // 动态加载 GeoJSON
    let geoJSON;
    try {
      geoJSON = require(`../../utils/mapData/${cityName}`);
    } catch (e) {
      console.error('Failed to load GeoJSON for', cityName, e);
      wx.showToast({ title: '地图数据加载失败', icon: 'none' });
      this.setData({ loading: false });
      return;
    }

    const districtList = districtPriceMap[cityName] || [];
    const priceMap = buildPriceMap(districtList, geoJSON);

    // 准备排行列表数据
    const prices = districtList.filter(d => d.pricePerSqm > 0).map(d => d.pricePerSqm);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const maxPrice = prices.length ? Math.max(...prices) : 1;
    const range = maxPrice - minPrice || 1;

    const sorted = [...districtList]
      .sort((a, b) => (b.pricePerSqm || 0) - (a.pricePerSqm || 0))
      .map(d => {
        const t = d.pricePerSqm > 0 ? (d.pricePerSqm - minPrice) / range : -1;
        const c = t >= 0 ? lerpColor(t) : { r: 71, g: 85, b: 105 };
        return {
          name: d.name,
          pricePerSqm: d.pricePerSqm,
          momChange: d.momChange,
          priceText: formatPrice(d.pricePerSqm),
          momText: formatMom(d.momChange),
          momColor: getMomColor(d.momChange),
          badgeColor: colorToRgba(c, 0.85)
        };
      });

    this.setData({ sortedDistricts: sorted });

    // 渲染 Canvas 地图
    this.renderCanvasMap(geoJSON, priceMap);
  },

  renderCanvasMap(geoJSON, priceMap) {
    const query = this.createSelectorQuery();
    query.select('#mapCanvas').fields({ node: true, size: true }).exec(res => {
      if (!res || !res[0] || !res[0].node) {
        console.error('Canvas node not found');
        this.setData({ loading: false });
        return;
      }

      const canvas = res[0].node;
      const ctx = canvas.getContext('2d');
      const dpr = wx.getWindowInfo().pixelRatio;
      const width = res[0].width;
      const height = res[0].height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      this.canvasWidth = width;
      this.canvasHeight = height;
      this._canvas = canvas;
      this._ctx = ctx;
      this._geoJSON = geoJSON;
      this._priceMap = priceMap;
      this._dpr = dpr;

      this.hitAreas = renderMap(ctx, geoJSON, priceMap, width, height, dpr, null);
      this.setData({ loading: false });
    });
  },

  onMapTap(e) {
    if (!this.hitAreas.length) return;
    const touch = e.touches[0];
    if (!touch) return;

    const hit = hitTest(touch.x, touch.y, this.hitAreas);
    if (hit) {
      // 重新渲染地图高亮选中区
      if (this._ctx && this._geoJSON && this._priceMap) {
        this.hitAreas = renderMap(
          this._ctx, this._geoJSON, this._priceMap,
          this.canvasWidth, this.canvasHeight, this._dpr, hit.name
        );
      }

      this.setData({
        selectedDistrict: {
          name: hit.name,
          pricePerSqm: hit.price,
          momChange: hit.momChange,
          priceText: formatPrice(hit.price),
          momText: formatMom(hit.momChange),
          momColor: getMomColor(hit.momChange)
        }
      });
    }
  },

  onRankTap(e) {
    const name = e.currentTarget.dataset.name;
    const d = this.data.sortedDistricts.find(item => item.name === name);
    if (!d) return;

    // 高亮地图
    if (this._ctx && this._geoJSON && this._priceMap) {
      this.hitAreas = renderMap(
        this._ctx, this._geoJSON, this._priceMap,
        this.canvasWidth, this.canvasHeight, this._dpr, name
      );
    }

    this.setData({
      selectedDistrict: {
        name: d.name,
        pricePerSqm: d.pricePerSqm,
        momChange: d.momChange,
        priceText: d.priceText,
        momText: d.momText,
        momColor: d.momColor
      }
    });
  },

  closeDetail() {
    // 取消高亮
    if (this._ctx && this._geoJSON && this._priceMap) {
      this.hitAreas = renderMap(
        this._ctx, this._geoJSON, this._priceMap,
        this.canvasWidth, this.canvasHeight, this._dpr, null
      );
    }
    this.setData({ selectedDistrict: null });
  },

  onCityTab(e) {
    const city = e.currentTarget.dataset.city;
    if (city === this.data.cityName) return;
    this.setData({ cityName: city });
    this.loadCityMap(city);
  },

  useThisDistrict() {
    const district = this.data.selectedDistrict;
    if (!district) return;

    // 带参数返回首页，自动选中该区县
    const pages = getCurrentPages();
    if (pages.length > 1) {
      const prevPage = pages[pages.length - 2];
      if (prevPage && prevPage.selectDistrictByName) {
        prevPage.selectDistrictByName(this.data.cityName, district.name);
      }
    }
    wx.navigateBack();
  }
});
