#!/usr/bin/env node
// Kiểm tra schema v1 của data/landmarks.json — không cần thư viện ngoài.
// Cách chạy: node tools/validate-landmarks.mjs [đường-dẫn-file]
import { readFileSync } from 'node:fs';

const path = process.argv[2] || new URL('../data/landmarks.json', import.meta.url).pathname;
const errors = [], warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

let data;
try { data = JSON.parse(readFileSync(path, 'utf8')); }
catch (e) { console.error('Không đọc/parse được JSON:', e.message); process.exit(1); }

if (data.project !== 'dong-hoi-3d') err('project phải là "dong-hoi-3d"');
if (data.schema_version !== 1) err('schema_version phải là 1');
if (!Array.isArray(data.landmarks)) { err('landmarks phải là mảng'); finish(); }
if (data.landmarks.length !== 10) err(`landmarks phải có đúng 10 điểm, hiện có ${data.landmarks.length}`);

const TYPES = new Set(['gate','citadel','bell_tower','statue','embankment','bridge',
  'beach','market','dune','fishing_village','generic']);
const STATUS = new Set(['verified','approx','unverified']);
const FRAME = { latMin: 17.455, latMax: 17.505, lonMin: 106.590, lonMax: 106.660 };
const ids = new Set(), orders = new Set();

for (const lm of data.landmarks) {
  const tag = lm && lm.id ? lm.id : '(thiếu id)';
  if (!lm || typeof lm !== 'object') { err(`${tag}: không phải đối tượng`); continue; }
  if (typeof lm.id !== 'string' || !/^[a-z0-9-]+$/.test(lm.id)) err(`${tag}: id không hợp lệ`);
  if (ids.has(lm.id)) err(`${tag}: id trùng`); ids.add(lm.id);
  if (!Number.isInteger(lm.order) || lm.order < 1 || lm.order > 10) err(`${tag}: order phải là số nguyên 1–10`);
  if (orders.has(lm.order)) err(`${tag}: order ${lm.order} trùng`); orders.add(lm.order);
  for (const f of ['name_vi','name_en','summary_vi','summary_en','position_note'])
    if (typeof lm[f] !== 'string') err(`${tag}: ${f} phải là chuỗi`);
  if (!lm.name_vi) err(`${tag}: name_vi trống`);
  if (!lm.name_en) warn(`${tag}: name_en trống`);
  const hasLat = typeof lm.lat === 'number', hasLon = typeof lm.lon === 'number';
  if (hasLat !== hasLon) err(`${tag}: lat/lon phải cùng có số hoặc cùng null`);
  if (!hasLat && lm.lat !== null) err(`${tag}: lat phải là số hoặc null`);
  if (!hasLon && lm.lon !== null) err(`${tag}: lon phải là số hoặc null`);
  if (hasLat && (lm.lat < FRAME.latMin || lm.lat > FRAME.latMax))
    err(`${tag}: lat ${lm.lat} ngoài khung ${FRAME.latMin}–${FRAME.latMax}`);
  if (hasLon && (lm.lon < FRAME.lonMin || lm.lon > FRAME.lonMax))
    err(`${tag}: lon ${lm.lon} ngoài khung ${FRAME.lonMin}–${FRAME.lonMax}`);
  if (!STATUS.has(lm.position_status)) err(`${tag}: position_status không hợp lệ`);
  if (hasLat && lm.position_status === 'unverified')
    warn(`${tag}: có tọa độ nhưng position_status=unverified`);
  if (!hasLat) warn(`${tag}: chưa có tọa độ (lat/lon null)`);
  if ('position_accuracy_m' in lm &&
      (typeof lm.position_accuracy_m !== 'number' || lm.position_accuracy_m <= 0))
    err(`${tag}: position_accuracy_m phải là số dương`);
  if (typeof lm.passport_stamp !== 'boolean') err(`${tag}: passport_stamp phải là boolean`);
  if (!Array.isArray(lm.sources)) err(`${tag}: sources phải là mảng (rỗng [] khi chưa có)`);
  else {
    if (!lm.sources.length) warn(`${tag}: sources trống, thẻ sẽ hiện trạng thái đang cập nhật`);
    for (const s of lm.sources) {
      if (!s || typeof s.title !== 'string' || typeof s.url !== 'string')
        { err(`${tag}: mỗi nguồn cần title và url dạng chuỗi`); continue; }
      let u; try { u = new URL(s.url); } catch { err(`${tag}: url nguồn không hợp lệ: ${s.url}`); continue; }
      if (u.protocol !== 'http:' && u.protocol !== 'https:')
        err(`${tag}: url nguồn chỉ nhận http/https: ${s.url}`);
      if ('accessed' in s && !/^\d{4}-\d{2}-\d{2}$/.test(s.accessed))
        err(`${tag}: accessed phải dạng YYYY-MM-DD`);
    }
  }
  if (!lm.model || !TYPES.has(lm.model.type)) err(`${tag}: model.type không thuộc danh sách cho phép`);
  else {
    if (typeof lm.model.rotation_deg !== 'number') err(`${tag}: model.rotation_deg phải là số`);
    if (typeof lm.model.scale !== 'number' || lm.model.scale <= 0) err(`${tag}: model.scale phải là số dương`);
  }
  if (!lm.display || typeof lm.display.label_height_m !== 'number' || lm.display.label_height_m <= 0)
    err(`${tag}: display.label_height_m phải là số dương`);
  if (!lm.display || typeof lm.display.hit_radius_m !== 'number' || lm.display.hit_radius_m <= 0)
    err(`${tag}: display.hit_radius_m phải là số dương`);
}
for (let i = 1; i <= 10; i++) if (!orders.has(i)) err(`Thiếu order ${i}`);

function finish() {
  for (const w of warnings) console.log('CẢNH BÁO:', w);
  if (errors.length) {
    for (const e of errors) console.error('LỖI:', e);
    console.error(`\nKhông đạt: ${errors.length} lỗi, ${warnings.length} cảnh báo.`);
    process.exit(1);
  }
  console.log(`Đạt schema v1: 10 địa danh, order 1–10, ${warnings.length} cảnh báo.`);
}
finish();
