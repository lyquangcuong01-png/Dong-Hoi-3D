// Lõi tìm kiếm dùng chung (địa danh/dịch vụ/đường) — hàm thuần, test được.
// Ưu tiên hiển thị rõ ràng: địa danh > dịch vụ > đường/khu vực; trong
// cùng nhóm: khớp đúng tên > bắt đầu bằng > chứa, rồi gần tâm nhìn hơn.
export function normText(str) {
  return String(str || '').toLowerCase().replace(/đ/g, 'd')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}
// "Đường Trần Hưng Đạo" và "Trần Hưng Đạo" là cùng một đường;
// "Ngõ 398 Trần Hưng Đạo" giữ riêng (ngõ khác đường chính).
export function streetKey(name) {
  return normText(name).replace(/^(duong|pho)\s+/, '');
}
function categoryRank(item) {
  if (item.group) return 1;          // dịch vụ
  if (item.lblKind) return 2;        // đường/khu vực
  return 0;                          // địa danh
}
function matchRank(item, q) {
  if (!q) return 0;
  const names = [normText(item.name_vi), normText(item.name_en)];
  if (names.some(n => n === q || streetKey(n) === q)) return 0;
  if (names.some(n => n.startsWith(q) || streetKey(n).startsWith(q))) return 1;
  return 2;
}
function distToCenter(item, center) {
  if (!center) return 0;
  if (typeof item.x === 'number' && typeof center.x === 'number')
    return Math.hypot(item.x - center.x, item.z - center.z);
  if (typeof item.lat === 'number' && typeof center.lat === 'number')
    return Math.hypot((item.lat - center.lat) * 110574,
      (item.lon - center.lon) * 106000);
  return 0;
}
// Gộp kết quả đường/khu vực trùng tên thành một dòng đại diện:
// đoạn khớp đúng tên nhất, gần tâm nhìn nhất, dài nhất. Dòng đại diện
// mang mergedSegments = số đoạn đã gộp để giao diện ghi chú nếu cần.
export function dedupeSearchResults(items, { query = '', center = null, limit = 60 } = {}) {
  const q = normText(query);
  const groups = new Map();
  const out = [];
  for (const item of items) {
    if (!item.lblKind) { out.push(item); continue; }
    const key = item.lblKind + ':' + streetKey(item.name_vi);
    const prev = groups.get(key);
    if (!prev) { groups.set(key, { item, count: 1 }); continue; }
    prev.count++;
    const better =
      matchRank(item, q) < matchRank(prev.item, q) ||
      (matchRank(item, q) === matchRank(prev.item, q) &&
        (distToCenter(item, center) < distToCenter(prev.item, center) - 1 ||
          (Math.abs(distToCenter(item, center) - distToCenter(prev.item, center)) <= 1 &&
            (item.length_m || 0) > (prev.item.length_m || 0))));
    if (better) prev.item = item;
  }
  for (const { item, count } of groups.values())
    out.push(count > 1 ? { ...item, mergedSegments: count } : item);
  out.sort((a, b) =>
    categoryRank(a) - categoryRank(b) ||
    matchRank(a, q) - matchRank(b, q) ||
    (categoryRank(a) === 0 ? (a.order || 0) - (b.order || 0) : 0) ||
    distToCenter(a, center) - distToCenter(b, center) ||
    String(a.name_vi || '').localeCompare(String(b.name_vi || ''), 'vi'));
  return out.slice(0, limit);
}
// Danh sách dịch vụ cho tab Dịch vụ: điểm có tên thuộc nhóm đang bật,
// lọc theo truy vấn không dấu; sắp theo nhóm rồi tên (gần tôi sắp riêng
// ở giao diện khi đã có GPS, không ép bật định vị).
export function serviceListItems(services, onGroups, query = '', limit = 80) {
  const q = normText(query);
  const groupOrder = ['lodging', 'food', 'cafe', 'shopping', 'utility'];
  return (services || [])
    .filter(sv => sv && sv.name && onGroups && onGroups[sv.group])
    .filter(sv => !q || normText(sv.name).includes(q))
    .sort((a, b) =>
      groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group) ||
      String(a.name).localeCompare(String(b.name), 'vi'))
    .slice(0, limit);
}
