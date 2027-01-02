// Sổ đăng ký loại mô hình địa danh: dữ liệu landmarks.json khai báo
// model.type thuộc danh sách này. Thêm mô hình mới = thêm một dòng ở
// đây + một nhánh dựng hình trong buildModel (phần đồ họa), validator
// tự kiểm tra type hợp lệ. Type lạ/thiếu -> 'generic', không sập cảnh.
export const MODEL_TYPES = [
  'gate', 'citadel', 'bell_tower', 'statue', 'embankment', 'bridge',
  'beach', 'market', 'dune', 'fishing_village', 'generic',
];
export function resolveModelType(type) {
  return MODEL_TYPES.includes(type) ? type : 'generic';
}
