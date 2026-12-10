/**
 * metrics.js — 房产体检的纯计算逻辑（不依赖 wx API，可在 Node 中单测）
 */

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

/**
 * 根据表单计算四项指标与综合健康分
 * @param {Object} form 表单原始值（字符串或数字）
 */
function computeMetrics(form) {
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
  const healthScore = validScores.length
    ? Math.round(validScores.reduce((sum, score) => sum + score, 0) / validScores.length)
    : 0;

  return { pirRaw, rprRaw, lrRaw, crRaw, pir, rpr, lr, cr, healthScore, health: getHealth(healthScore) };
}

module.exports = {
  numberValue,
  safeDivide,
  clamp,
  estimateMacroMonths,
  classifyPIR,
  classifyRPR,
  classifyListingRate,
  classifyCR,
  getHealth,
  computeMetrics
};
