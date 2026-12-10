const { prepareMap, drawMap, hitTest, lerpColor, colorToRgba } = require('../../utils/mapRenderer');
const {
  districtPresetSource,
  DEFAULT_CITY,
  MAP_CITIES,
  getMapDistricts,
  findDistrictIndex
} = require('../../../utils/marketData');

/**
 * GeoJSON 加载器。必须写成字面量路径：
 * 小程序上传时会按静态依赖分析过滤"未引用文件"，模板字符串拼出来的 require 路径分析不到，
 * 真机上会出现地图数据丢失。函数包一层，只有切到该城市时才真正执行模块。
 */
const GEO_LOADERS = {
  南宁: () => require('../../mapData/南宁.js'),
  北京: () => require('../../mapData/北京.js'),
  上海: () => require('../../mapData/上海.js'),
  广州: () => require('../../mapData/广州.js'),
  深圳: () => require('../../mapData/深圳.js'),
  杭州: () => require('../../mapData/杭州.js'),
  成都: () => require('../../mapData/成都.js'),
  武汉: () => require('../../mapData/武汉.js'),
  西安: () => require('../../mapData/西安.js'),
  重庆: () => require('../../mapData/重庆.js'),
  天津: () => require('../../mapData/天津.js')
};

const TAP_MOVE_TOLERANCE = 10; // 手指移动超过 10px 视为滚动，不触发选中

/** 把 GeoJSON 区名映射到价格数据（先精确，再去后缀匹配） */
function buildPriceMap(districtList, geoJSON) {
  const map = {};
  (geoJSON.features || []).forEach((f) => {
    const geoName = f.properties.name || '';
    const idx = findDistrictIndex(districtList, geoName);
    if (idx >= 0) {
      map[geoName] = { pricePerSqm: districtList[idx].pricePerSqm, momChange: districtList[idx].momChange };
    }
  });
  return map;
}

function formatPrice(price) {
  if (!price || price <= 0) return '暂无';
  return `${price.toLocaleString('zh-CN')} 元/㎡`;
}

function formatMom(mom) {
  if (mom === null || mom === undefined) return '暂无';
  return `${mom > 0 ? '+' : ''}${mom.toFixed(2)}%`;
}

function getMomColor(mom) {
  if (mom > 0) return 'momUp';
  if (mom < 0) return 'momDown';
  return 'momFlat';
}

function toDetail(name, price, momChange) {
  return {
    name,
    pricePerSqm: price,
    momChange,
    priceText: formatPrice(price),
    momText: formatMom(momChange),
    momColor: getMomColor(momChange)
  };
}

Page({
  data: {
    cityName: DEFAULT_CITY,
    availableCities: MAP_CITIES,
    dataDate: districtPresetSource.date,
    sourceName: districtPresetSource.name,
    loading: true,
    selectedDistrict: null,
    sortedDistricts: []
  },

  onLoad(options) {
    const requested = options.city ? decodeURIComponent(options.city) : DEFAULT_CITY;
    const city = GEO_LOADERS[requested] ? requested : DEFAULT_CITY;
    this.setData({ cityName: city });
    this.loadCityMap(city);
  },

  onUnload() {
    this._canvas = null;
    this._ctx = null;
    this._prepared = null;
  },

  loadCityMap(cityName) {
    this.setData({ loading: true, selectedDistrict: null });

    let geoJSON;
    try {
      geoJSON = GEO_LOADERS[cityName]();
    } catch (e) {
      console.error('Failed to load GeoJSON for', cityName, e);
      wx.showToast({ title: '地图数据加载失败', icon: 'none' });
      this.setData({ loading: false });
      return;
    }

    const districtList = getMapDistricts(cityName);
    const priceMap = buildPriceMap(districtList, geoJSON);

    const prices = districtList.map((d) => d.pricePerSqm);
    const minPrice = prices.length ? Math.min(...prices) : 0;
    const range = (prices.length ? Math.max(...prices) : 0) - minPrice || 1;

    const sortedDistricts = districtList
      .slice()
      .sort((a, b) => b.pricePerSqm - a.pricePerSqm)
      .map((d) => ({
        ...toDetail(d.name, d.pricePerSqm, d.momChange),
        badgeColor: colorToRgba(lerpColor((d.pricePerSqm - minPrice) / range), 0.85)
      }));

    this.setData({ sortedDistricts });
    this.renderCanvasMap(cityName, geoJSON, priceMap);
  },

  renderCanvasMap(cityName, geoJSON, priceMap) {
    const query = this.createSelectorQuery();
    query.select('#mapCanvas').fields({ node: true, size: true }).exec((res) => {
      // 用户快速切换城市时，丢弃过期的回调
      if (cityName !== this.data.cityName) return;
      if (!res || !res[0] || !res[0].node) {
        console.error('Canvas node not found');
        this.setData({ loading: false });
        return;
      }

      const { node: canvas, width, height } = res[0];
      const dpr = wx.getWindowInfo().pixelRatio;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      this._canvas = canvas;
      this._ctx = canvas.getContext('2d');
      this._dpr = dpr;
      this._prepared = prepareMap(geoJSON, priceMap, width, height);
      this.redraw(null);
      this.setData({ loading: false });
    });
  },

  redraw(highlightName) {
    if (this._ctx && this._prepared) {
      drawMap(this._ctx, this._prepared, this._dpr, highlightName);
    }
  },

  onMapTouchStart(e) {
    const t = e.touches[0];
    this._touchStart = t ? { x: t.x, y: t.y } : null;
  },

  onMapTouchEnd(e) {
    const start = this._touchStart;
    this._touchStart = null;
    const t = e.changedTouches && e.changedTouches[0];
    if (!start || !t) return;
    if (Math.abs(t.x - start.x) > TAP_MOVE_TOLERANCE || Math.abs(t.y - start.y) > TAP_MOVE_TOLERANCE) return;

    const hit = hitTest(t.x, t.y, this._prepared);
    if (!hit) return;
    this.redraw(hit.name);
    this.setData({ selectedDistrict: toDetail(hit.name, hit.price, hit.momChange) });
  },

  onRankTap(e) {
    const name = e.currentTarget.dataset.name;
    const d = this.data.sortedDistricts.find((item) => item.name === name);
    if (!d) return;
    // 排行榜的区名可能与 GeoJSON 区名后缀不同，按同一规则找到地图上的区块
    const areas = this._prepared ? this._prepared.areas : [];
    const idx = findDistrictIndex(areas, name);
    this.redraw(idx >= 0 ? areas[idx].name : name);
    this.setData({ selectedDistrict: toDetail(d.name, d.pricePerSqm, d.momChange) });
  },

  closeDetail() {
    this.redraw(null);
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

    const pages = getCurrentPages();
    const prevPage = pages.length > 1 ? pages[pages.length - 2] : null;
    if (prevPage && typeof prevPage.selectDistrictByName === 'function') {
      prevPage.selectDistrictByName(this.data.cityName, district.name);
      wx.navigateBack();
    } else {
      // 从分享/直达进入时没有上一页，直接回首页
      wx.reLaunch({ url: '/pages/index/index' });
    }
  }
});
