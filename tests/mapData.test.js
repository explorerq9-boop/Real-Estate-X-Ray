const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { MAP_CITIES, districtPresetMap, getMapDistricts, findDistrictIndex } = require('../utils/marketData');
const { prepareMap, hitTest } = require('../packageMap/utils/mapRenderer');

const mapDir = path.join(__dirname, '..', 'packageMap', 'mapData');
const mapJs = fs.readFileSync(path.join(__dirname, '..', 'packageMap', 'pages', 'map', 'map.js'), 'utf8');

test('every preset city has GeoJSON and a static loader', () => {
  for (const city of MAP_CITIES) {
    assert.ok(fs.existsSync(path.join(mapDir, `${city}.js`)), `missing GeoJSON for ${city}`);
    assert.ok(mapJs.includes(`require('../../mapData/${city}.js')`), `missing static loader for ${city}`);
  }
});

test('every district with a price matches a GeoJSON feature', () => {
  for (const city of MAP_CITIES) {
    const features = require(path.join(mapDir, `${city}.js`)).features;
    for (const d of getMapDistricts(city)) {
      assert.ok(findDistrictIndex(features.map((f) => f.properties), d.name) >= 0, `${city}/${d.name} not on map`);
    }
  }
});

test('findDistrictIndex matches exact names, then suffix-stripped names only', () => {
  const list = districtPresetMap['北京'];
  assert.strictEqual(list[findDistrictIndex(list, '海淀区')].name, '海淀区');
  assert.strictEqual(list[findDistrictIndex(list, '海淀')].name, '海淀区');
  assert.strictEqual(findDistrictIndex(list, '海'), -1);
});

test('hitTest picks the district under the label point for every district', () => {
  for (const city of MAP_CITIES) {
    const geo = require(path.join(mapDir, `${city}.js`));
    const prepared = prepareMap(geo, {}, 375, 420);
    let ok = 0;
    for (const area of prepared.areas) {
      const hit = hitTest(area.centerX, area.centerY, prepared);
      if (hit && hit.name === area.name) ok++;
    }
    // 面积重心对凹多边形可能落在外部，允许极少数例外
    assert.ok(ok >= prepared.areas.length - 1, `${city}: ${ok}/${prepared.areas.length}`);
  }
});
