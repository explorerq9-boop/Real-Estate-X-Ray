const {
  cityMarketData,
  districtPresetSource,
  districtPresetMap,
  DEFAULT_CITY,
  findDistrictIndex
} = require('../../utils/marketData');
const { numberValue, estimateMacroMonths, computeMetrics } = require('../../utils/metrics');

const HISTORY_KEY = 'valuationXrayHistory';
const HISTORY_LIMIT = 10;
const DEFAULT_CITY_INDEX = Math.max(0, cityMarketData.findIndex((item) => item.city === DEFAULT_CITY));
const QUICK_CITIES = Object.keys(districtPresetMap).map((city) => ({ city }));

const defaults = {
  income: 15,
  price: 90,
  rent: 2000,
  areaSize: 90,
  totalUnits: 1000,
  listingUnits: 50,
  cityListings: 13200,
  citySales: 1000
};

function presetSourceText(city) {
  return `已加载${city}区县行情参考。来源：${districtPresetSource.name}，记录日期：${districtPresetSource.date}。${districtPresetSource.note}`;
}

/** 切换城市时需要同步更新的那组字段（初始化、切换城市、重置共用） */
function buildCityState(cityIndex) {
  const city = cityMarketData[cityIndex].city;
  const districtList = districtPresetMap[city] || [];
  const hasDistrictPresets = districtList.length > 0;
  return {
    cityIndex,
    cityStats: cityMarketData[cityIndex],
    hasDistrictPresets,
    districtPresetLabel: hasDistrictPresets ? '第三方行情参考' : '该城市暂未内置',
    districtNames: hasDistrictPresets ? districtList.map((item) => item.name) : ['不使用预设'],
    districtIndex: 0,
    districtInfo: hasDistrictPresets
      ? presetSourceText(city)
      : '该城市暂未内置区县预设。可继续用城市大盘 + 手动房屋数据测算。'
  };
}

Page({
  data: {
    form: { ...defaults },
    cityNames: cityMarketData.map((item) => item.city),
    citySearch: '',
    citySearchResults: [],
    quickCities: QUICK_CITIES,
    useAutoMacro: true,
    showMarketAdvanced: false,
    showCommunityAdvanced: false,
    ...buildCityState(DEFAULT_CITY_INDEX),
    metrics: [],
    healthScore: 0,
    healthLabel: '等待输入',
    healthColor: 'health-neutral',
    summaryText: '',
    history: []
  },

  onLoad() {
    this.setData({
      history: wx.getStorageSync(HISTORY_KEY) || []
    });
    this.applyMacroEstimate();
  },

  onNumberInput(event) {
    const field = event.currentTarget.dataset.field;
    this.setData({
      [`form.${field}`]: event.detail.value
    });
    this.calculate();
  },

  onAreaInput(event) {
    this.setData({
      'form.areaSize': event.detail.value
    });
    this.applyDistrictPreset();
  },

  onCityChange(event) {
    this.setCity(Number(event.detail.value));
  },

  onQuickCityTap(event) {
    const city = event.currentTarget.dataset.city;
    const cityIndex = cityMarketData.findIndex((item) => item.city === city);
    if (cityIndex >= 0) {
      this.setCity(cityIndex);
      this.setData({
        citySearch: '',
        citySearchResults: []
      });
    }
  },

  onCitySearchInput(event) {
    const keyword = String(event.detail.value || '').trim();
    const results = keyword
      ? cityMarketData.filter((item) => item.city.includes(keyword)).slice(0, 8)
      : [];
    this.setData({
      citySearch: keyword,
      citySearchResults: results
    });
  },

  clearCitySearch() {
    this.setData({
      citySearch: '',
      citySearchResults: []
    });
  },

  setCity(cityIndex) {
    this.setData(buildCityState(cityIndex));
    this.applyMacroEstimate();
  },

  onAutoMacroChange(event) {
    this.setData({
      useAutoMacro: event.detail.value
    });
    this.applyMacroEstimate();
  },

  onDistrictChange(event) {
    this.setData({
      districtIndex: Number(event.detail.value)
    });
    this.applyDistrictPreset();
  },

  toggleMarketAdvanced() {
    this.setData({
      showMarketAdvanced: !this.data.showMarketAdvanced
    });
  },

  toggleCommunityAdvanced() {
    this.setData({
      showCommunityAdvanced: !this.data.showCommunityAdvanced
    });
  },

  applyMacroEstimate() {
    if (this.data.useAutoMacro) {
      const months = estimateMacroMonths(cityMarketData[this.data.cityIndex]);
      this.setData({
        'form.citySales': 1000,
        'form.cityListings': Math.round(months * 1000)
      });
    }
    this.calculate();
  },

  getCurrentDistrict() {
    if (!this.data.hasDistrictPresets) return null;
    const city = cityMarketData[this.data.cityIndex].city;
    return (districtPresetMap[city] || [])[this.data.districtIndex] || null;
  },

  applyDistrictPreset() {
    const data = this.getCurrentDistrict();
    if (!data) {
      this.calculate();
      return;
    }
    if (!data.pricePerSqm) {
      this.setData({
        districtInfo: '当前未使用区县预设，或该区县暂无可核验的近月区县级挂牌行情。'
      });
      this.calculate();
      return;
    }

    const area = numberValue(this.data.form.areaSize) || defaults.areaSize;
    const estimatedPrice = data.pricePerSqm * area / 10000;
    const patch = {
      'form.price': estimatedPrice.toFixed(1),
      districtInfo: `${data.name}：第三方公开行情参考，均价约 ${data.pricePerSqm.toLocaleString('zh-CN')} 元/㎡，环比 ${data.momChange.toFixed(2)}%。已按 ${area}㎡ 估算总价；缺失项会保留手动输入。来源：${districtPresetSource.name}，记录日期：${districtPresetSource.date}。${districtPresetSource.note}`
    };

    if (data.saleRentYears) {
      const estimatedRent = estimatedPrice * 10000 / (data.saleRentYears * 12);
      patch['form.rent'] = Math.round(estimatedRent / 50) * 50;
    }
    if (data.listings) {
      patch['form.listingUnits'] = data.listings;
    }
    this.setData(patch);
    this.calculate();
  },

  calculate() {
    const result = computeMetrics(this.data.form);
    const { pirRaw, rprRaw, lrRaw, crRaw, pir, rpr, lr, cr, healthScore, health } = result;
    const city = cityMarketData[this.data.cityIndex].city;
    const lrText = lrRaw === null ? '挂牌压力暂不可计算' : `小区挂牌率为 ${lrRaw.toFixed(1)}%`;

    this.setData({
      metrics: [
        { key: 'pir', title: '房价收入比', sub: '房屋总价 / 家庭年收入', value: pirRaw === null ? '-' : pirRaw.toFixed(1), unit: '倍', label: pir.label, color: pir.color, note: pir.note },
        { key: 'rpr', title: '房价租售比', sub: '总价折算为多少个月租金', value: rprRaw === null ? '-' : rprRaw.toFixed(0), unit: '个月', label: rpr.label, color: rpr.color, note: rpr.note },
        { key: 'lr', title: '小区挂牌率', sub: '在售挂牌数 / 小区总户数', value: lrRaw === null ? '-' : `${lrRaw.toFixed(1)}%`, unit: '', label: lr.label, color: lr.color, note: '反映小区抛售情绪。数值越高，说明同一小区里主动出售的房源越密集。' },
        { key: 'cr', title: '房产流通率', sub: '城市挂牌库存 / 月均去化', value: crRaw === null ? '-' : crRaw.toFixed(1), unit: '个月', label: cr.label, color: cr.color, note: cr.note }
      ],
      healthScore,
      healthLabel: health.label,
      healthColor: health.color,
      summaryText: healthScore
        ? `当前综合健康指数为 ${healthScore} 分。收入维度判断为“${pir.label}”，租金维度判断为“${rpr.label}”，${lrText}，${city}宏观流通维度为“${cr.label}”。建议把结果作为初筛，再叠加房龄、学区、楼层、物业、成交价差和贷款现金流压力。`
        : '请至少填入有效的价格、收入、租金和市场数据，系统会生成综合判断。'
    });
  },

  saveSnapshot() {
    this.calculate();
    if (!this.data.healthScore) return;
    const values = this.data.metrics.reduce((memo, item) => {
      memo[item.key] = item.value;
      return memo;
    }, {});
    const district = this.getCurrentDistrict();
    const now = new Date();
    const history = [{
      date: now.toLocaleString('zh-CN', { hour12: false }),
      city: cityMarketData[this.data.cityIndex].city,
      district: district && district.pricePerSqm ? district.name : '',
      price: this.data.form.price,
      healthScore: this.data.healthScore,
      label: this.data.healthLabel,
      pir: values.pir,
      rpr: values.rpr,
      lr: values.lr,
      cr: values.cr
    }].concat(this.data.history).slice(0, HISTORY_LIMIT);

    wx.setStorageSync(HISTORY_KEY, history);
    this.setData({ history });
    wx.showToast({ title: '已保存', icon: 'success' });
  },

  clearHistory() {
    wx.showModal({
      title: '清空历史记录',
      content: '确定要删除全部历史记录吗？',
      success: (res) => {
        if (!res.confirm) return;
        wx.removeStorageSync(HISTORY_KEY);
        this.setData({ history: [] });
      }
    });
  },

  resetForm() {
    this.setData({
      form: { ...defaults },
      useAutoMacro: true,
      showMarketAdvanced: false,
      showCommunityAdvanced: false,
      ...buildCityState(DEFAULT_CITY_INDEX)
    });
    this.applyMacroEstimate();
  },

  openPriceMap() {
    const city = cityMarketData[this.data.cityIndex].city;
    wx.navigateTo({
      url: `/packageMap/pages/map/map?city=${encodeURIComponent(city)}`
    });
  },

  /** 由热力图页回调：切换到对应城市并选中区县 */
  selectDistrictByName(cityName, districtName) {
    const cityIndex = cityMarketData.findIndex((item) => item.city === cityName);
    if (cityIndex < 0) return;
    if (cityIndex !== this.data.cityIndex) {
      this.setCity(cityIndex);
    }
    const districtIndex = findDistrictIndex(districtPresetMap[cityName] || [], districtName);
    if (districtIndex >= 0) {
      this.setData({ districtIndex });
      this.applyDistrictPreset();
    }
  }
});
