# Đồng Hới 3D (tên tạm)

Thế giới mở 3D chạy trên trình duyệt cho phường Đồng Hới, tỉnh Quảng Trị.
Mục đích chính: du lịch. Mục đích phụ: nội dung Facebook.

## Trạng thái

- Bản thử khu lõi ven sông Nhật Lệ đã dựng và được duyệt phong cách (29/12/2026).
- Repo này giữ bản chính: code, dữ liệu địa danh, khuôn nhà/thuyền/cây.
- Giai đoạn 1: khu lõi khoảng 2×2 km ven sông Nhật Lệ, 10 địa danh biểu tượng.
- Giai đoạn 2: phủ kín phường Đồng Hới 41,35 km² theo ô bản đồ (chunk).

## Nguyên tắc

- Điện thoại đời mới chạy mượt ở mức Nhẹ/Cân bằng; máy mạnh hình đẹp hơn.
- Dữ liệu mở: OpenStreetMap, Overture Maps, Copernicus DEM GLO-30,
  Sentinel-2, GeoNames. Ghi nguồn đầy đủ trong trang; dữ liệu OSM theo ODbL.
- Nhà dân đúng vị trí, mặt tiền theo mẫu vùng ven biển Bắc Trung Bộ,
  không sao chép từng căn nhà thật.
- Nội dung sổ tay/địa danh là dữ liệu song ngữ Việt/Anh trong `data/`,
  mỗi bài ghi nguồn; thêm nội dung không sửa code.
- Chữ tiếng Việt đúng dấu. Bản đồ minh họa, không dùng cho định vị/điều hướng.

Xem `docs/de-cuong.md` để biết phạm vi, tính kinh tế và lộ trình.
Xem `AGENTS.md` để biết luật làm việc chung cho mọi công cụ code.

## Đợt 1 (29/12/2026)

`index.html` + `data/geo-core.json`: khung cảnh trống chạy được trên trình
duyệt — mặt đất, biển, sông Nhật Lệ và bờ biển vẽ theo dữ liệu OpenStreetMap
(ODbL, ghi nguồn trong trang), chế độ Bay/Đi bộ, kéo xoay/chụm phóng,
WASD/mũi tên và cần gạt cảm ứng, 3 mức chất lượng Nhẹ/Cân bằng/Cao
(điện thoại mặc định Nhẹ). Chạy thử: mở `index.html` qua máy chủ tĩnh
(hoặc GitHub Pages) vì trang tải `data/geo-core.json`.

## Đợt 2 (30/12/2026)

Đường và nhà mẫu khu lõi: `data/geo-batch2.json` lấy từ OpenStreetMap
(ODbL, ghi nguồn trong trang và trong file dữ liệu, truy xuất 30/12/2026
qua Overpass) — 656 đoạn đường (primary/secondary/tertiary/residential/
unclassified/living_street) vẽ thành dải phẳng theo đúng hình học thật,
cầu qua sông được nâng dần; 933 nhà mẫu dạng hộp + mái chóp InstancedMesh,
trong đó 173 căn đặt tại vị trí footprint thật OSM có sẵn (mặt tiền theo
mẫu vùng, không sao chép nhà thật), 760 căn còn lại là nhà mẫu đặt dọc mép
đường thật trên đất liền (OSM chưa có đủ footprint khu này). Số nhà hiển
thị theo chất lượng: Nhẹ 380, Cân bằng 700, Cao toàn bộ. Đợt 1 được Quy
xác nhận đạt trên điện thoại thật ngày 30/12/2026 trước khi làm đợt 2.
Chưa làm: 10 địa danh (đợt 3), chụp ảnh trong bản đồ (đợt 4).
