// Test P1 + module mở rộng. Chạy: npm test (node --test tests/)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normText, streetKey, dedupeSearchResults, serviceListItems }
  from '../js/search-core.mjs';
import { createAutoQuality, setManualQuality, evaluateAutoQuality,
  effectiveQuality } from '../js/quality.mjs';
import { isTypingTarget, resetKeys } from '../js/controls-core.mjs';
import { createPanelManager } from '../js/panel-manager.mjs';
import { MODEL_TYPES, resolveModelType } from '../js/model-registry.mjs';
import { osrmUrl, gmapsUrl, estimateMinutes, transportOf }
  from '../js/routing-core.mjs';
import { CACHE_VERSION, QUALITY, AUTO_LOW } from '../js/config.mjs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const labels = JSON.parse(read('data/labels.json')).labels;
const services = JSON.parse(read('data/services.json')).services;
const landmarks = JSON.parse(read('data/landmarks.json')).landmarks;
const indexHtml = read('index.html');
const sw = read('sw.js');

test('tìm không dấu + khóa đường gộp tiền tố Đường/Phố, giữ Ngõ riêng', () => {
  assert.equal(normText('Trần Hưng Đạo'), 'tran hung dao');
  assert.equal(streetKey('Đường Trần Hưng Đạo'), streetKey('Trần Hưng Đạo'));
  assert.notEqual(streetKey('Ngõ 398 Trần Hưng Đạo'), streetKey('Trần Hưng Đạo'));
});

test('tìm Trần Hưng Đạo trên dữ liệu thật: gộp đoạn trùng, còn đường chính + ngõ', () => {
  const items = labels.map(l => ({
    id: l.id, name_vi: l.name, name_en: l.name_en || l.name,
    lat: l.lat, lon: l.lon, length_m: l.length_m || 0, lblKind: l.kind,
  })).filter(l => normText(l.name_vi).includes('tran hung dao'));
  assert.equal(items.length, 3); // dữ liệu gốc: 2 đoạn chính + 1 ngõ
  const out = dedupeSearchResults(items, { query: 'tran hung dao' });
  assert.equal(out.length, 2);
  const main = out.find(o => streetKey(o.name_vi) === 'tran hung dao');
  assert.equal(main.mergedSegments, 2);
});

test('ưu tiên kết quả: địa danh > dịch vụ > đường', () => {
  const items = [
    { id: 'street', name_vi: 'Đường Chợ', lblKind: 'street', lat: 17.46, lon: 106.62 },
    { id: 'svc', name_vi: 'Chợ đêm', group: 'shopping', lat: 17.46, lon: 106.62 },
    { id: 'lm', name_vi: 'Chợ Đồng Hới', order: 8, lat: 17.464, lon: 106.627 },
  ];
  assert.deepEqual(dedupeSearchResults(items, { query: 'cho' }).map(i => i.id),
    ['lm', 'svc', 'street']);
});

test('tab Dịch vụ: danh sách theo nhóm đang bật, không cần GPS', () => {
  const on = { lodging: true, food: true, cafe: false, shopping: false, utility: false };
  const list = serviceListItems(services, on, '');
  assert.ok(list.length > 50);
  assert.ok(list.every(s => on[s.group] && s.name));
  const hotels = serviceListItems(services,
    { lodging: true, food: false, cafe: false, shopping: false, utility: false }, '');
  assert.ok(hotels.every(s => s.group === 'lodging'));
  assert.match(indexHtml, /svcBtn'\)\.onclick=\(\)=>tourOpen\('svc'\)/);
  assert.doesNotMatch(indexHtml, /svcBtn'\)\.onclick=\(\)=>tourOpen\('near'\)/);
});

test('bàn phím: đang gõ thì WASD/mũi tên không lái bản đồ', () => {
  for (const tagName of ['INPUT', 'SELECT', 'TEXTAREA'])
    assert.equal(isTypingTarget({ tagName }), true);
  assert.equal(isTypingTarget({ tagName: 'DIV', isContentEditable: true }), true);
  assert.equal(isTypingTarget({ tagName: 'CANVAS' }), false);
  assert.equal(isTypingTarget(null), false);
  assert.deepEqual(resetKeys({ w: true, arrowup: true }), { w: false, arrowup: false });
  assert.match(indexHtml, /if\(isTypingTarget\(e\.target\)\)return;/);
});

test('auto-quality: giảm khi FPS thấp bền, tăng lại tới trần chọn tay', () => {
  let s = createAutoQuality(1); // Cân bằng
  for (let i = 0; i < 2; i++) s = evaluateAutoQuality(s, 18).state;
  assert.equal(s.qi, 1); // chưa đủ bền
  s = evaluateAutoQuality(s, 18).state;
  assert.equal(s.qi, 0); assert.equal(s.autoReduced, true);
  for (let i = 0; i < 3; i++) s = evaluateAutoQuality(s, 15).state;
  assert.equal(s.qi, -1); // dưới Nhẹ
  assert.equal(effectiveQuality(s, QUALITY, AUTO_LOW).houses, 240);
  for (let i = 0; i < 10; i++) s = evaluateAutoQuality(s, 60).state;
  assert.equal(s.qi, 1); // không vượt trần Cân bằng người dùng chọn
  assert.equal(s.autoReduced, false);
  s = setManualQuality(s, 0);
  for (let i = 0; i < 10; i++) s = evaluateAutoQuality(s, 60).state;
  assert.equal(s.qi, 0); // trần Nhẹ giữ nguyên
});

test('panel manager: mở panel chính đóng panel chính khác, thẻ chi tiết mở kèm', () => {
  const el = () => ({ style: { display: 'none' } });
  const pm = createPanelManager();
  const tour = el(), plan = el(), card = el();
  pm.register('tour', tour); pm.register('plan', plan);
  pm.register('card', card, { main: false });
  pm.open('tour'); pm.open('card');
  assert.equal(tour.style.display, 'block');
  assert.equal(card.style.display, 'block');
  pm.open('plan');
  assert.equal(tour.style.display, 'none');
  assert.equal(plan.style.display, 'block');
  assert.equal(card.style.display, 'block');
});

test('model registry: type trong dữ liệu đều đăng ký, type lạ về generic', () => {
  for (const lm of landmarks)
    assert.ok(MODEL_TYPES.includes(lm.model.type), lm.id);
  assert.equal(resolveModelType('khong-ton-tai'), 'generic');
  assert.equal(resolveModelType(undefined), 'generic');
});

test('routing core dùng chung: OSRM/Google Maps/tốc độ ước tính', () => {
  const pts = [{ lat: 17.465, lon: 106.627 }, { lat: 17.47, lon: 106.62 },
    { lat: 17.464, lon: 106.627 }];
  assert.match(osrmUrl(pts, 'walk'), /route\/v1\/foot\//);
  assert.match(osrmUrl(pts, 'car'), /route\/v1\/driving\//);
  assert.match(gmapsUrl(pts, 'motorbike'), /waypoints=/);
  assert.match(gmapsUrl(pts, 'walk'), /travelmode=walking/);
  assert.equal(transportOf('car').speedKmh, 38);
  assert.ok(Math.abs(estimateMinutes(5000, 'walk') - 60) < 0.01);
});

test('phiên bản đệm khớp config/sw và module được precache', () => {
  assert.match(sw, new RegExp("CACHE_VERSION = '" + CACHE_VERSION + "'"));
  for (const m of ['config', 'search-core', 'quality', 'controls-core',
    'panel-manager', 'model-registry', 'storage', 'routing-core'])
    assert.ok(sw.includes('js/' + m + '.mjs'), m);
});
