# Kiến trúc Đồng Hới 3D — mở rộng không vá chắp

Nguyên tắc: **thêm địa danh/vùng/dịch vụ chủ yếu bằng dữ liệu**;
thêm panel/model không đụng chỗ không liên quan; tách module từng
bước nhỏ, giữ hành vi và hiệu năng điện thoại, không viết lại một lần.

## Module đã tách (ES modules trong `js/`)

| Module | Trách nhiệm |
|---|---|
| `js/config.mjs` | Cấu hình trung tâm: phiên bản đệm, tâm/khung, mức chất lượng, khóa lưu trữ, vùng mặc định |
| `js/search-core.mjs` | Lõi tìm kiếm dùng chung: bỏ dấu, gộp đoạn đường trùng tên, ưu tiên địa danh > dịch vụ > đường, danh sách dịch vụ |
| `js/routing-core.mjs` | Lõi chỉ đường dùng chung tuyến đơn + nhiều điểm: profile OSRM, link Google Maps, tốc độ ước tính |
| `js/quality.mjs` | Auto-quality theo FPS (máy trạng thái thuần), trần chọn tay |
| `js/controls-core.mjs` | Chặn phím lái bản đồ khi đang gõ, reset phím |
| `js/panel-manager.mjs` | Đăng ký/mở/đóng panel; panel chính loại trừ nhau, thẻ chi tiết mở kèm |
| `js/model-registry.mjs` | Sổ đăng ký `model.type`; validator + cảnh cùng dùng |
| `js/storage.mjs` | Đọc/ghi localStorage an toàn, chỉ trên máy |

`index.html` còn: HTML/CSS, dựng cảnh Three.js, mô hình địa danh
(`buildModel` — phần đồ họa), nhãn/pin, ghép giao diện với module.
Mọi module `js/*.mjs` phải có trong precache của `sw.js` và tăng
`CACHE_VERSION` (config + sw.js khớp nhau, test kiểm tra).

## Thêm nội dung bằng dữ liệu

- **Địa danh/vùng mới**: thêm bản ghi vào `data/landmarks.json`
  (schema v2: `regions[]`, `region_id`, `collectible`, `model.type`
  thuộc `js/model-registry.mjs`), chạy
  `node tools/validate-landmarks.mjs`. Không đổi `id` đã phát hành.
  Dữ liệu v1 vẫn chạy (vùng mặc định + di trú tiến độ thắp đèn).
- **Dịch vụ/nhãn đường**: trích xuất OSM thành `data/services.json` /
  `data/labels.json`, ghi nguồn + ngày lấy trong file; chỉ điểm có
  tên, không bịa điện thoại/giờ/giá.
- **Model mới**: một dòng trong `js/model-registry.mjs` + một nhánh
  dựng hình trong `buildModel`; type lạ tự về `generic`.
- **Panel mới**: HTML panel + `panels.register('id', element)` +
  `panels.open('id')`; không sửa panel khác.

## Kiểm chứng

```sh
node tools/validate-landmarks.mjs   # schema dữ liệu địa danh
npm test                            # node --test "tests/*.test.mjs"
```

CI (`.github/workflows/ci.yml`) chạy cả hai khi push/PR.
Test đơn vị phủ logic thuần + dữ liệu thật; cảm ứng/GPS/FPS điện
thoại thật vẫn phải nghiệm thu trên live, test không thay thế.

## Còn lại trong index.html (tách tiếp từng bước)

Dựng cảnh/nhà/cây/sông, mô hình + đèn địa danh, nhãn sprite, gesture
cảm ứng, thẻ địa danh/dịch vụ, bảng đã lưu/đỗ xe, giọng nói, giờ
thật/ambience, đăng ký Service Worker. Thứ tự tách đề xuất khi sửa
tới đâu tách tới đó: `scene` → `landmarks` → `labels` → `controls`
(gesture) → `ui-panels` (nội dung từng bảng) → `offline`. Mỗi bước
giữ nguyên hành vi, thêm test cho phần vừa tách, đo lại draw call.
