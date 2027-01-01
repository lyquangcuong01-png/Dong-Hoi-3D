#!/usr/bin/env node
// Kiểm tra schema v1/v2 của data/landmarks.json — không cần thư viện ngoài.
// v2 (Thắp sáng di sản): thêm mảng regions, region_id, collectible;
// v1 vẫn được chấp nhận để tương thích ngược.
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
if (data.schema_version !== 1 && data.schema_version !== 2)
  err('schema_version phải là 1 hoặc 2');
const regionIds = new Set();
if (data.schema_version === 2) {
  if (!Array.isArray(data.regions) || !data.regions.length)
    err('schema v2: regions phải là mảng không rỗng');
  else {
    const regionOrders = new Set();
    for (const r of data.regions) {
      const tag = r && r.id ? `region ${r.id}` : 'region (thiếu id)';
      if (!r || typeof r !== 'object') { err(`${tag}: không phải đối tượng`); continue; }
      if (typeof r.id !== 'string' || !/^[a-z0-9-]+$/.test(r.id)) err(`${tag}: id không hợp lệ`);
      if (regionIds.has(r.id)) err(`${tag}: id trùng`); regionIds.add(r.id);
      if (typeof r.name_vi !== 'string' || !r.name_vi) err(`${tag}: name_vi phải là chuỗi không trống`);
      if (typeof r.name_en !== 'string' || !r.name_en) warn(`${tag}: name_en trống`);
      if (!Number.isInteger(r.order) || r.order < 1) err(`${tag}: order phải là số nguyên dương`);
      if (regionOrders.has(r.order)) err(`${tag}: order ${r.order} trùng`); regionOrders.add(r.order);
    }
  }
} else if ('regions' in data) warn('schema v1 nhưng có regions (bỏ qua khi chạy v1)');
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
  if ('passport_stamp' in lm && typeof lm.passport_stamp !== 'boolean')
    err(`${tag}: passport_stamp phải là boolean`);
  if (data.schema_version === 2) {
    if (typeof lm.region_id !== 'string' || !regionIds.has(lm.region_id))
      err(`${tag}: region_id phải trỏ tới một region trong regions`);
    if (typeof lm.collectible !== 'boolean') err(`${tag}: collectible phải là boolean`);
    if ('passport_stamp' in lm && lm.collectible !== lm.passport_stamp)
      warn(`${tag}: collectible khác passport_stamp (bí danh tương thích)`);
  } else {
    if (typeof lm.passport_stamp !== 'boolean') err(`${tag}: passport_stamp phải là boolean`);
    if ('region_id' in lm || 'collectible' in lm)
      warn(`${tag}: schema v1 nhưng có region_id/collectible`);
  }
  if ('group_order' in lm && (!Number.isInteger(lm.group_order) || lm.group_order < 1))
    err(`${tag}: group_order phải là số nguyên dương`);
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
  console.log(`Đạt schema v${data.schema_version}: ${data.landmarks.length} địa danh` +
      (data.schema_version === 2 ? `, ${regionIds.size} vùng` : '') +
      `, order 1–10, ${warnings.length} cảnh báo.`);
}
finish();
