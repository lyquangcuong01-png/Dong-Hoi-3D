// Cấu hình trung tâm Đồng Hới 3D — sửa hằng số tại đây, không rải rác.
// Thêm vùng/địa danh/dịch vụ chủ yếu bằng dữ liệu trong data/; module
// này chỉ giữ tham số vận hành dùng chung.
export const CACHE_VERSION = 'v10-4'; // khớp CACHE_VERSION trong sw.js
export const CENTER = { lat: 17.485, lon: 106.625 };
export const BOUNDS = { minX: -1900, maxX: 1900, minZ: -1700, maxZ: 3100 };
export const CORE_BBOX = { minLat: 17.455, maxLat: 17.505, minLon: 106.590, maxLon: 106.660 };
export const QUALITY = [
  { name: 'Nhẹ', dpr: 1, trees: 220, houses: 380, labels: 10, shadow: false },
  { name: 'Cân bằng', dpr: 1.5, trees: 650, houses: 700, labels: 10, shadow: false },
  { name: 'Cao', dpr: 2, trees: 1400, houses: 100000, labels: 10, shadow: false },
];
// Mức tự giảm dưới Nhẹ khi FPS thấp kéo dài (auto-quality).
export const AUTO_LOW = { name: 'Nhẹ', dpr: 0.75, trees: 120, houses: 240, labels: 4, shadow: false };
export const STORAGE_KEYS = {
  passport: 'dong-hoi-3d:passport:v1',
  transport: 'dong-hoi-3d:transport:v1',
  saved: 'dong-hoi-3d:saved:v1',
  parking: 'dong-hoi-3d:parking:v1',
  help: 'dong-hoi-3d:help:v1',
};
export const DEFAULT_REGION = { id: 'nhat-le-core', name_vi: 'Khu lõi Nhật Lệ', name_en: 'Nhat Le Core', order: 1 };
