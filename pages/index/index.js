const cityMarketData = [
  { city: '北京', mom: 100.4, yoy: 92.6, avg: 91.8 }, { city: '天津', mom: 99.7, yoy: 93.7, avg: 93.9 },
  { city: '石家庄', mom: 99.5, yoy: 94.0, avg: 94.4 }, { city: '太原', mom: 99.7, yoy: 95.6, avg: 95.3 },
  { city: '呼和浩特', mom: 99.7, yoy: 94.1, avg: 94.1 }, { city: '沈阳', mom: 100.1, yoy: 97.7, avg: 97.1 },
  { city: '大连', mom: 100.0, yoy: 95.4, avg: 95.0 }, { city: '长春', mom: 99.8, yoy: 95.9, avg: 95.7 },
  { city: '哈尔滨', mom: 99.6, yoy: 95.2, avg: 95.1 }, { city: '上海', mom: 100.7, yoy: 94.4, avg: 93.8 },
  { city: '南京', mom: 100.0, yoy: 92.8, avg: 92.0 }, { city: '杭州', mom: 99.9, yoy: 95.0, avg: 95.3 },
  { city: '宁波', mom: 100.1, yoy: 94.1, avg: 93.5 }, { city: '合肥', mom: 100.1, yoy: 93.2, avg: 92.7 },
  { city: '福州', mom: 99.9, yoy: 94.2, avg: 94.0 }, { city: '厦门', mom: 100.2, yoy: 93.6, avg: 92.9 },
  { city: '南昌', mom: 99.6, yoy: 92.7, avg: 92.9 }, { city: '济南', mom: 99.8, yoy: 94.6, avg: 94.6 },
  { city: '青岛', mom: 99.9, yoy: 93.3, avg: 93.3 }, { city: '郑州', mom: 99.9, yoy: 92.2, avg: 91.5 },
  { city: '武汉', mom: 100.1, yoy: 90.6, avg: 90.6 }, { city: '长沙', mom: 99.7, yoy: 91.8, avg: 91.7 },
  { city: '广州', mom: 100.2, yoy: 92.1, avg: 91.8 }, { city: '深圳', mom: 100.3, yoy: 93.5, avg: 93.2 },
  { city: '南宁', mom: 99.5, yoy: 93.3, avg: 93.4 }, { city: '海口', mom: 100.1, yoy: 93.9, avg: 93.7 },
  { city: '重庆', mom: 100.0, yoy: 94.3, avg: 94.1 }, { city: '成都', mom: 99.9, yoy: 93.9, avg: 94.4 },
  { city: '贵阳', mom: 99.5, yoy: 94.3, avg: 94.5 }, { city: '昆明', mom: 99.5, yoy: 92.9, avg: 92.7 },
  { city: '西安', mom: 100.4, yoy: 91.9, avg: 91.1 }, { city: '兰州', mom: 99.8, yoy: 94.4, avg: 94.3 },
  { city: '西宁', mom: 99.7, yoy: 98.0, avg: 98.2 }, { city: '银川', mom: 99.5, yoy: 93.4, avg: 93.4 },
  { city: '乌鲁木齐', mom: 99.9, yoy: 95.4, avg: 95.1 }, { city: '唐山', mom: 99.6, yoy: 91.8, avg: 91.5 },
  { city: '秦皇岛', mom: 99.4, yoy: 91.8, avg: 91.7 }, { city: '包头', mom: 99.8, yoy: 91.9, avg: 91.7 },
  { city: '丹东', mom: 99.9, yoy: 96.2, avg: 96.2 }, { city: '锦州', mom: 99.9, yoy: 96.6, avg: 96.0 },
  { city: '吉林', mom: 99.6, yoy: 95.7, avg: 95.5 }, { city: '牡丹江', mom: 99.7, yoy: 97.5, avg: 97.1 },
  { city: '无锡', mom: 100.0, yoy: 94.4, avg: 93.9 }, { city: '徐州', mom: 100.5, yoy: 92.3, avg: 90.7 },
  { city: '扬州', mom: 99.2, yoy: 92.4, avg: 92.9 }, { city: '温州', mom: 99.7, yoy: 93.4, avg: 93.4 },
  { city: '金华', mom: 99.7, yoy: 93.8, avg: 93.8 }, { city: '蚌埠', mom: 99.8, yoy: 94.9, avg: 94.9 },
  { city: '安庆', mom: 99.9, yoy: 94.4, avg: 93.8 }, { city: '泉州', mom: 99.9, yoy: 95.6, avg: 95.4 },
  { city: '九江', mom: 99.6, yoy: 92.2, avg: 92.8 }, { city: '赣州', mom: 99.8, yoy: 93.1, avg: 93.6 },
  { city: '烟台', mom: 99.9, yoy: 93.4, avg: 93.1 }, { city: '济宁', mom: 99.8, yoy: 93.3, avg: 93.1 },
  { city: '洛阳', mom: 99.5, yoy: 94.9, avg: 95.4 }, { city: '平顶山', mom: 99.2, yoy: 92.4, avg: 92.8 },
  { city: '宜昌', mom: 99.7, yoy: 95.3, avg: 95.5 }, { city: '襄阳', mom: 99.7, yoy: 92.7, avg: 92.8 },
  { city: '岳阳', mom: 99.4, yoy: 93.3, avg: 93.6 }, { city: '常德', mom: 99.6, yoy: 92.2, avg: 92.1 },
  { city: '韶关', mom: 99.3, yoy: 94.6, avg: 94.9 }, { city: '湛江', mom: 99.5, yoy: 94.3, avg: 94.6 },
  { city: '惠州', mom: 99.7, yoy: 93.8, avg: 93.2 }, { city: '桂林', mom: 99.4, yoy: 92.6, avg: 92.9 },
  { city: '北海', mom: 99.5, yoy: 92.8, avg: 92.9 }, { city: '三亚', mom: 99.3, yoy: 92.8, avg: 93.0 },
  { city: '泸州', mom: 99.4, yoy: 91.0, avg: 91.9 }, { city: '南充', mom: 99.5, yoy: 94.5, avg: 94.9 },
  { city: '遵义', mom: 99.6, yoy: 94.9, avg: 94.9 }, { city: '大理', mom: 99.5, yoy: 93.8, avg: 93.9 }
];

const districtPresetSource = {
  name: '中国房价行情平台公开行情页',
  date: '2026-05-22',
  note: '第三方公开行情，仅作辅助参考；非官方数据，不作为交易依据。'
};

const districtPresetMap = {
  南宁: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '南宁市整体', pricePerSqm: 10079, momChange: 4.60, avgTotalPrice: 121, saleRentYears: 37, listings: 2935 },
    { name: '青秀区', pricePerSqm: 13475, momChange: 2.49, avgTotalPrice: 173, saleRentYears: 43, listings: 1029 },
    { name: '良庆区', pricePerSqm: 9859, momChange: -0.27, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '西乡塘区', pricePerSqm: 8089, momChange: 1.11, avgTotalPrice: 80, saleRentYears: 31, listings: 614 },
    { name: '兴宁区', pricePerSqm: 7699, momChange: -1.00, avgTotalPrice: 93, saleRentYears: 30, listings: 324 },
    { name: '江南区', pricePerSqm: 7690, momChange: -5.05, avgTotalPrice: 83, saleRentYears: 30, listings: 391 },
    { name: '邕宁区', pricePerSqm: 7421, momChange: -7.39, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '横州市', pricePerSqm: 5573, momChange: 2.09, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '武鸣区', pricePerSqm: 4700, momChange: -3.25, avgTotalPrice: 51, saleRentYears: 26, listings: 30 },
    { name: '宾阳县', pricePerSqm: 3850, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '上林县', pricePerSqm: 3200, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '马山县', pricePerSqm: 2900, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '隆安县', pricePerSqm: 3100, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  北京: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '北京市整体', pricePerSqm: 54410, momChange: -5.16, avgTotalPrice: 614, saleRentYears: 46, listings: 8958 },
    { name: '西城区', pricePerSqm: 112176, momChange: -5.16, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '东城区', pricePerSqm: 90663, momChange: 0.73, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '海淀区', pricePerSqm: 84118, momChange: -1.03, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '朝阳区', pricePerSqm: 61299, momChange: -0.70, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '丰台区', pricePerSqm: 47139, momChange: -0.73, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '石景山区', pricePerSqm: 44618, momChange: 0.14, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '大兴区', pricePerSqm: 39605, momChange: 7.34, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '门头沟区', pricePerSqm: 35584, momChange: 13.23, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '通州区', pricePerSqm: 35391, momChange: 3.06, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '昌平区', pricePerSqm: 34707, momChange: -5.02, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '顺义区', pricePerSqm: 33603, momChange: -1.14, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '房山区', pricePerSqm: 23342, momChange: 2.44, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '怀柔区', pricePerSqm: 22418, momChange: -4.11, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '密云区', pricePerSqm: 18545, momChange: 2.34, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '平谷区', pricePerSqm: 17200, momChange: -2.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '延庆区', pricePerSqm: 16067, momChange: -9.21, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  上海: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '上海市整体', pricePerSqm: 61386, momChange: 0.56, avgTotalPrice: 690, saleRentYears: 56, listings: 11116 },
    { name: '黄浦区', pricePerSqm: 107597, momChange: 5.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '徐汇区', pricePerSqm: 83180, momChange: 1.29, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '静安区', pricePerSqm: 82967, momChange: -0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '长宁区', pricePerSqm: 70363, momChange: -3.08, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '虹口区', pricePerSqm: 66412, momChange: 10.44, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '浦东新区', pricePerSqm: 64065, momChange: 0.62, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '杨浦区', pricePerSqm: 62953, momChange: -0.73, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '普陀区', pricePerSqm: 60678, momChange: -1.69, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '闵行区', pricePerSqm: 54880, momChange: 2.84, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '青浦区', pricePerSqm: 42189, momChange: -1.13, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '宝山区', pricePerSqm: 41447, momChange: -1.83, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '嘉定区', pricePerSqm: 40667, momChange: 5.33, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '松江区', pricePerSqm: 39883, momChange: 0.79, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '奉贤区', pricePerSqm: 22161, momChange: -7.59, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '崇明区', pricePerSqm: 18682, momChange: -8.25, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '金山区', pricePerSqm: 14044, momChange: -12.40, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  广州: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '广州市整体', pricePerSqm: 38612, momChange: 6.04, avgTotalPrice: 464, saleRentYears: 60, listings: 4904 },
    { name: '天河区', pricePerSqm: 62053, momChange: 4.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '越秀区', pricePerSqm: 55882, momChange: 4.29, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '海珠区', pricePerSqm: 41259, momChange: 4.83, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '荔湾区', pricePerSqm: 35713, momChange: -1.67, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '白云区', pricePerSqm: 32002, momChange: -1.87, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '黄埔区', pricePerSqm: 31264, momChange: 9.78, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '番禺区', pricePerSqm: 29220, momChange: -1.19, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '南沙区', pricePerSqm: 18205, momChange: 0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '花都区', pricePerSqm: 15870, momChange: -0.95, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '增城区', pricePerSqm: 13287, momChange: 4.66, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '从化区', pricePerSqm: 9776, momChange: 5.59, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  深圳: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '深圳市整体', pricePerSqm: 70736, momChange: 3.55, avgTotalPrice: 928, saleRentYears: 76, listings: 4191 },
    { name: '南山区', pricePerSqm: 108191, momChange: -0.81, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '福田区', pricePerSqm: 96710, momChange: 10.47, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '宝安区', pricePerSqm: 66369, momChange: 9.71, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '龙华区', pricePerSqm: 59458, momChange: -2.43, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '罗湖区', pricePerSqm: 52939, momChange: -1.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '盐田区', pricePerSqm: 51840, momChange: -1.38, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '龙岗区', pricePerSqm: 41424, momChange: 2.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '光明区', pricePerSqm: 36946, momChange: 1.94, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '坪山区', pricePerSqm: 27633, momChange: 10.63, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  杭州: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '杭州市整体', pricePerSqm: 32936, momChange: 1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '上城区', pricePerSqm: 38000, momChange: 2.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '西湖区', pricePerSqm: 39000, momChange: 1.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '滨江区', pricePerSqm: 37500, momChange: 1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '拱墅区', pricePerSqm: 35000, momChange: 2.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '萧山区', pricePerSqm: 28000, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '余杭区', pricePerSqm: 24500, momChange: -1.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '钱塘区', pricePerSqm: 21500, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '临平区', pricePerSqm: 19000, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '富阳区', pricePerSqm: 19000, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '临安区', pricePerSqm: 11500, momChange: -0.90, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '桐庐县', pricePerSqm: 9800, momChange: -1.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '建德市', pricePerSqm: 8500, momChange: -0.70, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '淳安县', pricePerSqm: 7200, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  成都: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '成都市整体', pricePerSqm: 14536, momChange: 1.27, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '锦江区', pricePerSqm: 22050, momChange: 0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '武侯区', pricePerSqm: 21700, momChange: 0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '青羊区', pricePerSqm: 19850, momChange: 0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '成华区', pricePerSqm: 16050, momChange: 0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '双流区', pricePerSqm: 16100, momChange: 0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '金牛区', pricePerSqm: 13800, momChange: -0.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '龙泉驿区', pricePerSqm: 11950, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '温江区', pricePerSqm: 11200, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '新都区', pricePerSqm: 10000, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '郫都区', pricePerSqm: 10050, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '青白江区', pricePerSqm: 6800, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '新津区', pricePerSqm: 7500, momChange: -0.90, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '都江堰市', pricePerSqm: 8200, momChange: -0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '彭州市', pricePerSqm: 5800, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '邛崃市', pricePerSqm: 5500, momChange: -1.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '崇州市', pricePerSqm: 6200, momChange: -0.70, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '简阳市', pricePerSqm: 5200, momChange: -1.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '金堂县', pricePerSqm: 4800, momChange: -1.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '大邑县', pricePerSqm: 5000, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '蒲江县', pricePerSqm: 4500, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  武汉: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '武汉市整体', pricePerSqm: 11986, momChange: 0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '武昌区', pricePerSqm: 17350, momChange: 0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '江岸区', pricePerSqm: 16100, momChange: 0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '江汉区', pricePerSqm: 13550, momChange: 0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '洪山区', pricePerSqm: 12850, momChange: 0.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '硚口区', pricePerSqm: 11900, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '汉阳区', pricePerSqm: 11150, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '青山区', pricePerSqm: 11350, momChange: -0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '东西湖区', pricePerSqm: 10500, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '江夏区', pricePerSqm: 10650, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '黄陂区', pricePerSqm: 7800, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '新洲区', pricePerSqm: 6500, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '蔡甸区', pricePerSqm: 6500, momChange: -1.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '汉南区', pricePerSqm: 5800, momChange: -1.80, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  西安: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '西安市整体', pricePerSqm: 11688, momChange: 0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '雁塔区', pricePerSqm: 14200, momChange: 0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '长安区', pricePerSqm: 12900, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '灞桥区', pricePerSqm: 12500, momChange: -0.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '碑林区', pricePerSqm: 11350, momChange: 0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '未央区', pricePerSqm: 10900, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '莲湖区', pricePerSqm: 9750, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '新城区', pricePerSqm: 9150, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '高陵区', pricePerSqm: 7200, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '鄠邑区', pricePerSqm: 6800, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '临潼区', pricePerSqm: 6500, momChange: -0.90, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '阎良区', pricePerSqm: 5800, momChange: -1.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '蓝田县', pricePerSqm: 4500, momChange: -1.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '周至县', pricePerSqm: 4200, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  重庆: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '重庆市整体', pricePerSqm: 8199, momChange: 0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '渝中区', pricePerSqm: 14023, momChange: 2.37, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '渝北区', pricePerSqm: 12833, momChange: 0.84, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '江北区', pricePerSqm: 12267, momChange: -3.39, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '南岸区', pricePerSqm: 10703, momChange: -2.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '沙坪坝区', pricePerSqm: 10675, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '九龙坡区', pricePerSqm: 9236, momChange: 1.07, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '北碚区', pricePerSqm: 9037, momChange: 0.21, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '巴南区', pricePerSqm: 8257, momChange: 4.44, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '大渡口区', pricePerSqm: 8127, momChange: 0.88, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '璧山区', pricePerSqm: 6800, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '合川区', pricePerSqm: 5200, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '永川区', pricePerSqm: 5500, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '涪陵区', pricePerSqm: 5800, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '长寿区', pricePerSqm: 4800, momChange: -1.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '綦江区', pricePerSqm: 4200, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '万州区', pricePerSqm: 5000, momChange: -0.90, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '江津区', pricePerSqm: 5100, momChange: -0.70, avgTotalPrice: null, saleRentYears: null, listings: null }
  ],
  天津: [
    { name: '不使用预设', pricePerSqm: null, momChange: null, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '天津市整体', pricePerSqm: 16499, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '和平区', pricePerSqm: 48477, momChange: 0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '河西区', pricePerSqm: 27673, momChange: 0.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '南开区', pricePerSqm: 25993, momChange: -0.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '红桥区', pricePerSqm: 19627, momChange: -0.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '河东区', pricePerSqm: 17826, momChange: -0.40, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '河北区', pricePerSqm: 16327, momChange: -0.60, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '西青区', pricePerSqm: 15552, momChange: -0.80, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '东丽区', pricePerSqm: 13099, momChange: -1.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '北辰区', pricePerSqm: 12961, momChange: -0.90, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '武清区', pricePerSqm: 11923, momChange: -1.20, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '津南区', pricePerSqm: 11242, momChange: -1.50, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '静海区', pricePerSqm: 11259, momChange: -1.10, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '滨海新区', pricePerSqm: 11074, momChange: -0.70, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '蓟州区', pricePerSqm: 10424, momChange: -1.30, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '宝坻区', pricePerSqm: 6820, momChange: -2.00, avgTotalPrice: null, saleRentYears: null, listings: null },
    { name: '宁河区', pricePerSqm: 7500, momChange: -1.60, avgTotalPrice: null, saleRentYears: null, listings: null }
  ]
};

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

function numberValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function safeDivide(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator <= 0) return null;
  return numerator / denominator;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function estimateMacroMonths(data) {
  const monthlyPressure = Math.max(0, 100 - data.mom) * 10;
  const yearlyPressure = Math.max(0, 100 - data.yoy) * 1.2;
  const reboundCredit = Math.max(0, data.mom - 100) * 8;
  return clamp(8 + monthlyPressure + yearlyPressure - reboundCredit, 4, 30);
}

function classifyPIR(value) {
  if (value === null) return { label: '待计算', color: 'neutral', score: 0, note: '请输入有效的房屋总价和家庭年收入。' };
  if (value < 3) return { label: '过低偏离', color: 'yellow', score: 65, note: '价格显著低于收入支撑线，需要核验房龄、产权、位置或特殊风险。' };
  if (value <= 6) return { label: '属于安全区间', color: 'green', score: 95, note: '收入覆盖能力较好，购房压力相对可控。' };
  if (value <= 9) return { label: '正常区间', color: 'blue', score: 78, note: '价格处于多数家庭可讨论区间，需结合贷款压力继续判断。' };
  if (value <= 12) return { label: '偏贵 / 有泡沫', color: 'yellow', score: 48, note: '房价开始明显透支收入，需要谨慎比较替代房源。' };
  return { label: '严重高估', color: 'red', score: 18, note: '收入支撑偏弱，抗跌和现金流安全边际较低。' };
}

function classifyRPR(value) {
  if (value === null) return { label: '待计算', color: 'neutral', score: 0, note: '请输入有效的房屋总价和预计月租金。' };
  if (value < 200) return { label: '极高理财价值', color: 'green', score: 100, note: '租金回收周期短，租金收益对价格有较强支撑。' };
  if (value <= 300) return { label: '较强理财属性', color: 'green', score: 88, note: '租金表现不错，兼具居住和一定收益属性。' };
  if (value <= 400) return { label: '刚需可入', color: 'blue', score: 68, note: '更偏居住消费，投资回报一般。' };
  if (value <= 500) return { label: '偏高', color: 'yellow', score: 42, note: '租金对房价支撑不足，投资视角吸引力偏弱。' };
  return { label: '严重泡沫', color: 'red', score: 16, note: '租售比压力很大，价格与租金收益明显脱节。' };
}

function classifyListingRate(value) {
  if (value === null) return { label: '观察指标', color: 'neutral', score: 0 };
  if (value <= 3) return { label: '挂牌较低', color: 'green', score: 88 };
  if (value <= 8) return { label: '正常观察', color: 'blue', score: 70 };
  if (value <= 15) return { label: '挂牌偏高', color: 'yellow', score: 45 };
  return { label: '抛压较大', color: 'red', score: 20 };
}

function classifyCR(value) {
  if (value === null) return { label: '待计算', color: 'neutral', score: 0, note: '请输入有效的城市挂牌量和月均去化量。' };
  if (value < 6) return { label: '供不应求', color: 'green', score: 92, note: '库存消化速度快，市场流动性相对健康。' };
  if (value <= 24) return { label: '市场稳定状态', color: 'blue', score: 72, note: '供需处于可观察区间，成交速度取决于价格和房源质量。' };
  return { label: '严重过剩', color: 'red', score: 20, note: '库存消化周期过长，议价和下行压力通常更明显。' };
}

function getHealth(score) {
  if (!score) return { label: '等待输入', color: 'health-neutral' };
  if (score >= 82) return { label: '健康度较高', color: 'health-green' };
  if (score >= 62) return { label: '整体可观察', color: 'health-blue' };
  if (score >= 42) return { label: '存在明显压力', color: 'health-yellow' };
  return { label: '风险偏高', color: 'health-red' };
}

Page({
  data: {
    form: { ...defaults },
    cityIndex: 24,
    cityNames: cityMarketData.map((item) => item.city),
    citySearch: '',
    citySearchResults: [],
    quickCities: [
      { city: '南宁' },
      { city: '北京' },
      { city: '上海' },
      { city: '广州' },
      { city: '深圳' },
      { city: '杭州' },
      { city: '成都' },
      { city: '重庆' },
      { city: '武汉' },
      { city: '西安' },
      { city: '天津' }
    ],
    cityStats: cityMarketData[24],
    useAutoMacro: true,
    showMarketAdvanced: false,
    showCommunityAdvanced: false,
    hasDistrictPresets: true,
    districtPresetLabel: '第三方行情参考',
    districtIndex: 0,
    districtNames: districtPresetMap['南宁'].map((item) => item.name),
    districtInfo: `已加载南宁区县行情参考。来源：${districtPresetSource.name}，记录日期：${districtPresetSource.date}。${districtPresetSource.note}`,
    metrics: [],
    healthScore: 0,
    healthLabel: '等待输入',
    healthColor: 'health-neutral',
    summaryText: '',
    history: []
  },

  onLoad() {
    this.setData({
      history: wx.getStorageSync('valuationXrayHistory') || []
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
    const cityIndex = Number(event.detail.value);
    this.setCity(cityIndex);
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
    const city = cityMarketData[cityIndex].city;
    const districtList = districtPresetMap[city] || [];
    const hasDistrictPresets = districtList.length > 0;
    this.setData({
      cityIndex,
      cityStats: cityMarketData[cityIndex],
      hasDistrictPresets,
      districtPresetLabel: hasDistrictPresets ? '第三方行情参考' : '该城市暂未内置',
      districtNames: hasDistrictPresets ? districtList.map((item) => item.name) : ['不使用预设'],
      districtIndex: 0,
      districtInfo: hasDistrictPresets
        ? `已加载${city}区县行情参考。来源：${districtPresetSource.name}，记录日期：${districtPresetSource.date}。${districtPresetSource.note}`
        : '该城市暂未内置区县预设。可继续用城市大盘 + 手动房屋数据测算。'
    });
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

  applyDistrictPreset() {
    if (!this.data.hasDistrictPresets) {
      this.calculate();
      return;
    }

    const city = cityMarketData[this.data.cityIndex].city;
    const districtList = districtPresetMap[city] || [];
    const data = districtList[this.data.districtIndex];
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
    const form = this.data.form;
    const income = numberValue(form.income);
    const price = numberValue(form.price);
    const rent = numberValue(form.rent);
    const totalUnits = numberValue(form.totalUnits);
    const listingUnits = numberValue(form.listingUnits);
    const cityListings = numberValue(form.cityListings);
    const citySales = numberValue(form.citySales);

    const pirRaw = safeDivide(price, income);
    const rprRaw = safeDivide(price * 10000, rent);
    const lrRaw = safeDivide(listingUnits * 100, totalUnits);
    const crRaw = safeDivide(cityListings, citySales);

    const pir = classifyPIR(pirRaw);
    const rpr = classifyRPR(rprRaw);
    const lr = classifyListingRate(lrRaw);
    const cr = classifyCR(crRaw);
    const validScores = [pir, rpr, lr, cr].map((item) => item.score).filter((score) => score > 0);
    const healthScore = validScores.length ? Math.round(validScores.reduce((sum, score) => sum + score, 0) / validScores.length) : 0;
    const health = getHealth(healthScore);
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
    const history = [{
      date: new Date().toLocaleString('zh-CN', { hour12: false }),
      healthScore: this.data.healthScore,
      label: this.data.healthLabel,
      pir: values.pir,
      rpr: values.rpr,
      lr: values.lr,
      cr: values.cr
    }].concat(this.data.history).slice(0, 6);

    wx.setStorageSync('valuationXrayHistory', history);
    this.setData({ history });
    wx.showToast({ title: '已保存', icon: 'success' });
  },

  clearHistory() {
    wx.removeStorageSync('valuationXrayHistory');
    this.setData({ history: [] });
  },

  resetForm() {
    this.setData({
      form: { ...defaults },
      districtIndex: 0,
      cityIndex: 24,
      cityStats: cityMarketData[24],
      useAutoMacro: true,
      showMarketAdvanced: false,
      showCommunityAdvanced: false,
      hasDistrictPresets: true,
      districtPresetLabel: '第三方行情参考',
      districtNames: districtPresetMap['南宁'].map((item) => item.name),
      districtInfo: `已加载南宁区县行情参考。来源：${districtPresetSource.name}，记录日期：${districtPresetSource.date}。${districtPresetSource.note}`
    });
    this.applyMacroEstimate();
  },

  openPriceMap() {
    const city = cityMarketData[this.data.cityIndex].city;
    wx.navigateTo({
      url: `/pages/map/map?city=${encodeURIComponent(city)}`
    });
  },

  selectDistrictByName(cityName, districtName) {
    // 先切换到对应城市
    const cityIndex = cityMarketData.findIndex((item) => item.city === cityName);
    if (cityIndex >= 0 && cityIndex !== this.data.cityIndex) {
      this.setCity(cityIndex);
    }
    // 再选中对应区县
    const districtList = districtPresetMap[cityName] || [];
    const districtIndex = districtList.findIndex((item) => {
      const dShort = item.name.replace(/[市区县]$/, '');
      const tShort = districtName.replace(/[市区县]$/, '');
      return item.name === districtName || dShort === tShort || item.name.includes(tShort) || districtName.includes(dShort);
    });
    if (districtIndex >= 0) {
      this.setData({ districtIndex });
      this.applyDistrictPreset();
    }
  }
});

