const { renderMap, hitTest, lerpColor, colorToRgba } = require('../../utils/mapRenderer');

// 各城市区县均价数据（与首页 districtPresetMap 保持一致）
const districtPriceMap = {
  南宁: [
    { name: '青秀区', pricePerSqm: 13475, momChange: 2.49 },
    { name: '良庆区', pricePerSqm: 9859, momChange: -0.27 },
    { name: '西乡塘区', pricePerSqm: 8089, momChange: 1.11 },
    { name: '兴宁区', pricePerSqm: 7699, momChange: -1.00 },
    { name: '江南区', pricePerSqm: 7690, momChange: -5.05 },
    { name: '邕宁区', pricePerSqm: 7421, momChange: -7.39 },
    { name: '横州市', pricePerSqm: 5573, momChange: 2.09 },
    { name: '武鸣区', pricePerSqm: 4700, momChange: -3.25 },
    { name: '宾阳县', pricePerSqm: 3850, momChange: -1.20 },
    { name: '上林县', pricePerSqm: 3200, momChange: -0.80 },
    { name: '隆安县', pricePerSqm: 3100, momChange: -0.60 },
    { name: '马山县', pricePerSqm: 2900, momChange: -1.50 }
  ],
  北京: [
    { name: '西城区', pricePerSqm: 112176, momChange: -5.16 },
    { name: '东城区', pricePerSqm: 90663, momChange: 0.73 },
    { name: '海淀区', pricePerSqm: 84118, momChange: -1.03 },
    { name: '朝阳区', pricePerSqm: 61299, momChange: -0.70 },
    { name: '丰台区', pricePerSqm: 47139, momChange: -0.73 },
    { name: '石景山区', pricePerSqm: 44618, momChange: 0.14 },
    { name: '大兴区', pricePerSqm: 39605, momChange: 7.34 },
    { name: '门头沟区', pricePerSqm: 35584, momChange: 13.23 },
    { name: '通州区', pricePerSqm: 35391, momChange: 3.06 },
    { name: '昌平区', pricePerSqm: 34707, momChange: -5.02 },
    { name: '顺义区', pricePerSqm: 33603, momChange: -1.14 },
    { name: '房山区', pricePerSqm: 23342, momChange: 2.44 },
    { name: '怀柔区', pricePerSqm: 22418, momChange: -4.11 },
    { name: '密云区', pricePerSqm: 18545, momChange: 2.34 },
    { name: '平谷区', pricePerSqm: 17200, momChange: -2.10 },
    { name: '延庆区', pricePerSqm: 16067, momChange: -9.21 }
  ],
  上海: [
    { name: '黄浦区', pricePerSqm: 107597, momChange: 5.80 },
    { name: '徐汇区', pricePerSqm: 83180, momChange: 1.29 },
    { name: '静安区', pricePerSqm: 82967, momChange: -0.40 },
    { name: '长宁区', pricePerSqm: 70363, momChange: -3.08 },
    { name: '虹口区', pricePerSqm: 66412, momChange: 10.44 },
    { name: '浦东新区', pricePerSqm: 64065, momChange: 0.62 },
    { name: '杨浦区', pricePerSqm: 62953, momChange: -0.73 },
    { name: '普陀区', pricePerSqm: 60678, momChange: -1.69 },
    { name: '闵行区', pricePerSqm: 54880, momChange: 2.84 },
    { name: '青浦区', pricePerSqm: 42189, momChange: -1.13 },
    { name: '宝山区', pricePerSqm: 41447, momChange: -1.83 },
    { name: '嘉定区', pricePerSqm: 40667, momChange: 5.33 },
    { name: '松江区', pricePerSqm: 39883, momChange: 0.79 },
    { name: '奉贤区', pricePerSqm: 22161, momChange: -7.59 },
    { name: '崇明区', pricePerSqm: 18682, momChange: -8.25 },
    { name: '金山区', pricePerSqm: 14044, momChange: -12.40 }
  ],
  广州: [
    { name: '天河区', pricePerSqm: 62053, momChange: 4.30 },
    { name: '越秀区', pricePerSqm: 55882, momChange: 4.29 },
    { name: '海珠区', pricePerSqm: 41259, momChange: 4.83 },
    { name: '荔湾区', pricePerSqm: 35713, momChange: -1.67 },
    { name: '白云区', pricePerSqm: 32002, momChange: -1.87 },
    { name: '黄埔区', pricePerSqm: 31264, momChange: 9.78 },
    { name: '番禺区', pricePerSqm: 29220, momChange: -1.19 },
    { name: '南沙区', pricePerSqm: 18205, momChange: 0.40 },
    { name: '花都区', pricePerSqm: 15870, momChange: -0.95 },
    { name: '增城区', pricePerSqm: 13287, momChange: 4.66 },
    { name: '从化区', pricePerSqm: 9776, momChange: 5.59 }
  ],
  深圳: [
    { name: '南山区', pricePerSqm: 108191, momChange: -0.81 },
    { name: '福田区', pricePerSqm: 96710, momChange: 10.47 },
    { name: '宝安区', pricePerSqm: 66369, momChange: 9.71 },
    { name: '龙华区', pricePerSqm: 59458, momChange: -2.43 },
    { name: '罗湖区', pricePerSqm: 52939, momChange: -1.30 },
    { name: '盐田区', pricePerSqm: 51840, momChange: -1.38 },
    { name: '龙岗区', pricePerSqm: 41424, momChange: 2.10 },
    { name: '光明区', pricePerSqm: 36946, momChange: 1.94 },
    { name: '坪山区', pricePerSqm: 27633, momChange: 10.63 }
  ],
  杭州: [
    { name: '西湖区', pricePerSqm: 39000, momChange: 1.80 },
    { name: '上城区', pricePerSqm: 38000, momChange: 2.10 },
    { name: '滨江区', pricePerSqm: 37500, momChange: 1.20 },
    { name: '拱墅区', pricePerSqm: 35000, momChange: 2.50 },
    { name: '萧山区', pricePerSqm: 28000, momChange: -0.50 },
    { name: '余杭区', pricePerSqm: 24500, momChange: -1.30 },
    { name: '钱塘区', pricePerSqm: 21500, momChange: -0.80 },
    { name: '临平区', pricePerSqm: 19000, momChange: -1.50 },
    { name: '富阳区', pricePerSqm: 19000, momChange: -0.60 },
    { name: '临安区', pricePerSqm: 11500, momChange: -0.90 },
    { name: '桐庐县', pricePerSqm: 9800, momChange: -1.10 },
    { name: '建德市', pricePerSqm: 8500, momChange: -0.70 },
    { name: '淳安县', pricePerSqm: 7200, momChange: -0.50 }
  ],
  成都: [
    { name: '锦江区', pricePerSqm: 22050, momChange: 0.80 },
    { name: '武侯区', pricePerSqm: 21700, momChange: 0.50 },
    { name: '青羊区', pricePerSqm: 19850, momChange: 0.60 },
    { name: '双流区', pricePerSqm: 16100, momChange: 0.40 },
    { name: '成华区', pricePerSqm: 16050, momChange: 0.30 },
    { name: '金牛区', pricePerSqm: 13800, momChange: -0.20 },
    { name: '龙泉驿区', pricePerSqm: 11950, momChange: -0.50 },
    { name: '温江区', pricePerSqm: 11200, momChange: -0.30 },
    { name: '郫都区', pricePerSqm: 10050, momChange: -0.60 },
    { name: '新都区', pricePerSqm: 10000, momChange: -0.80 },
    { name: '都江堰市', pricePerSqm: 8200, momChange: -0.40 },
    { name: '新津区', pricePerSqm: 7500, momChange: -0.90 },
    { name: '青白江区', pricePerSqm: 6800, momChange: -1.20 },
    { name: '崇州市', pricePerSqm: 6200, momChange: -0.70 },
    { name: '彭州市', pricePerSqm: 5800, momChange: -1.50 },
    { name: '邛崃市', pricePerSqm: 5500, momChange: -1.00 },
    { name: '简阳市', pricePerSqm: 5200, momChange: -1.30 },
    { name: '大邑县', pricePerSqm: 5000, momChange: -0.80 },
    { name: '金堂县', pricePerSqm: 4800, momChange: -1.10 },
    { name: '蒲江县', pricePerSqm: 4500, momChange: -0.60 }
  ],
  武汉: [
    { name: '武昌区', pricePerSqm: 17350, momChange: 0.80 },
    { name: '江岸区', pricePerSqm: 16100, momChange: 0.50 },
    { name: '江汉区', pricePerSqm: 13550, momChange: 0.30 },
    { name: '洪山区', pricePerSqm: 12850, momChange: 0.20 },
    { name: '硚口区', pricePerSqm: 11900, momChange: -0.30 },
    { name: '青山区', pricePerSqm: 11350, momChange: -0.40 },
    { name: '汉阳区', pricePerSqm: 11150, momChange: -0.50 },
    { name: '江夏区', pricePerSqm: 10650, momChange: -0.60 },
    { name: '东西湖区', pricePerSqm: 10500, momChange: -0.80 },
    { name: '黄陂区', pricePerSqm: 7800, momChange: -1.20 },
    { name: '蔡甸区', pricePerSqm: 6500, momChange: -1.00 },
    { name: '新洲区', pricePerSqm: 6500, momChange: -1.50 },
    { name: '汉南区', pricePerSqm: 5800, momChange: -1.80 }
  ],
  西安: [
    { name: '雁塔区', pricePerSqm: 14200, momChange: 0.60 },
    { name: '长安区', pricePerSqm: 12900, momChange: -0.30 },
    { name: '灞桥区', pricePerSqm: 12500, momChange: -0.20 },
    { name: '碑林区', pricePerSqm: 11350, momChange: 0.40 },
    { name: '未央区', pricePerSqm: 10900, momChange: -0.50 },
    { name: '莲湖区', pricePerSqm: 9750, momChange: -0.80 },
    { name: '新城区', pricePerSqm: 9150, momChange: -0.30 },
    { name: '高陵区', pricePerSqm: 7200, momChange: -1.50 },
    { name: '鄠邑区', pricePerSqm: 6800, momChange: -1.20 },
    { name: '临潼区', pricePerSqm: 6500, momChange: -0.90 },
    { name: '阎良区', pricePerSqm: 5800, momChange: -1.00 },
    { name: '蓝田县', pricePerSqm: 4500, momChange: -1.30 },
    { name: '周至县', pricePerSqm: 4200, momChange: -0.80 }
  ],
  重庆: [
    { name: '渝中区', pricePerSqm: 14023, momChange: 2.37 },
    { name: '渝北区', pricePerSqm: 12833, momChange: 0.84 },
    { name: '江北区', pricePerSqm: 12267, momChange: -3.39 },
    { name: '南岸区', pricePerSqm: 10703, momChange: -2.10 },
    { name: '沙坪坝区', pricePerSqm: 10675, momChange: -1.20 },
    { name: '九龙坡区', pricePerSqm: 9236, momChange: 1.07 },
    { name: '北碚区', pricePerSqm: 9037, momChange: 0.21 },
    { name: '巴南区', pricePerSqm: 8257, momChange: 4.44 },
    { name: '大渡口区', pricePerSqm: 8127, momChange: 0.88 },
    { name: '璧山区', pricePerSqm: 6800, momChange: -0.50 },
    { name: '涪陵区', pricePerSqm: 5800, momChange: -0.60 },
    { name: '永川区', pricePerSqm: 5500, momChange: -0.80 },
    { name: '合川区', pricePerSqm: 5200, momChange: -1.20 },
    { name: '江津区', pricePerSqm: 5100, momChange: -0.70 },
    { name: '万州区', pricePerSqm: 5000, momChange: -0.90 },
    { name: '长寿区', pricePerSqm: 4800, momChange: -1.00 },
    { name: '綦江区', pricePerSqm: 4200, momChange: -1.50 }
  ],
  天津: [
    { name: '和平区', pricePerSqm: 48477, momChange: 0.50 },
    { name: '河西区', pricePerSqm: 27673, momChange: 0.20 },
    { name: '南开区', pricePerSqm: 25993, momChange: -0.30 },
    { name: '红桥区', pricePerSqm: 19627, momChange: -0.50 },
    { name: '河东区', pricePerSqm: 17826, momChange: -0.40 },
    { name: '河北区', pricePerSqm: 16327, momChange: -0.60 },
    { name: '西青区', pricePerSqm: 15552, momChange: -0.80 },
    { name: '东丽区', pricePerSqm: 13099, momChange: -1.00 },
    { name: '北辰区', pricePerSqm: 12961, momChange: -0.90 },
    { name: '武清区', pricePerSqm: 11923, momChange: -1.20 },
    { name: '静海区', pricePerSqm: 11259, momChange: -1.10 },
    { name: '津南区', pricePerSqm: 11242, momChange: -1.50 },
    { name: '滨海新区', pricePerSqm: 11074, momChange: -0.70 },
    { name: '蓟州区', pricePerSqm: 10424, momChange: -1.30 },
    { name: '宁河区', pricePerSqm: 7500, momChange: -1.60 },
    { name: '宝坻区', pricePerSqm: 6820, momChange: -2.00 }
  ]
};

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
