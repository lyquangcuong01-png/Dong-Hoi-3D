# Đề cương dự án: Thế giới mở phường Đồng Hới 3D

Ngày lập: 29/12/2026
Trạng thái: Quy đã duyệt khu lõi ven sông Nhật Lệ ngày 29/12/2026.
Mục đích chính: du lịch. Mục đích phụ: nội dung Facebook.
Tên dự án: tạm dùng "Đồng Hới 3D", Quy sẽ đổi sau.

## 1. Ý tưởng

Dựng phường Đồng Hới, tỉnh Quảng Trị thành một thế giới mở 3D chạy trực tiếp
trên trình duyệt điện thoại và máy tính, không cần cài đặt — theo cảm hứng từ
Dự án Cửu Long 3D (duancuulong.com) nhưng ở quy mô một phường thay vì một tỉnh.

Phường Đồng Hới hiện nay rộng 41,35 km², dân số 84.196 người, thành lập
1/7/2025 từ 6 phường cũ (Đức Ninh Đông, Đồng Hải, Đồng Phú, Phú Hải,
Hải Thành, Nam Lý) và 2 xã cũ (Bảo Ninh, Đức Ninh). Đông giáp Biển Đông,
bắc giáp phường Đồng Thuận, nam giáp xã Quảng Ninh và Ninh Châu,
tây giáp phường Đồng Sơn.

## 2. Nguyên tắc làm để đỡ tốn token và ra sản phẩm sớm

- Không dựng toàn phường ngay. Bắt đầu bằng một khu lõi nhỏ, chứng minh
  công nghệ và độ mượt, rồi mở rộng theo ô bản đồ (chunk).
- Dữ liệu địa lý lấy từ nguồn mở: OpenStreetMap + Overture Maps (đường, sông,
  vị trí nhà, địa danh), Copernicus DEM GLO-30 (độ cao), Sentinel-2 (màu nền),
  GeoNames (tên địa danh). Ghi nguồn đầy đủ; dữ liệu OSM theo giấy phép ODbL.
- Nhà dân đặt đúng vị trí nhưng dựng theo mẫu nhà vùng ven biển Bắc Trung Bộ,
  không sao chép mặt tiền từng căn (tránh rủi ro đời sống cá nhân).
- Một khuôn tái sử dụng cho nhà, cây, thuyền, người, xe: nhân bản hàng loạt
  (InstancedMesh), chia chunk, LOD theo khoảng cách, 3–5 mức chất lượng hình.
- Nội dung sổ tay tách khỏi code: file dữ liệu song ngữ Việt/Anh, mỗi bài ghi
  nguồn, thêm bài mới không phải sửa code.
- Chia việc: Claude/Gemini/Antigravity viết code qua repo GitHub chung,
  Lotus kéo về chạy, kiểm tra hình, báo lỗi và tích hợp.

## 3. Giai đoạn 1 — Bản thử khu lõi (MVP)

Phạm vi đề xuất: dải ven sông Nhật Lệ và biển Nhật Lệ, khoảng 2 × 2 km,
gồm các điểm biểu tượng:

1. Quảng Bình Quan
2. Thành cổ Đồng Hới
3. Tháp chuông nhà thờ Tam Tòa
4. Tượng mẹ Suốt
5. Bờ kè sông Nhật Lệ
6. Cầu Nhật Lệ
7. Biển Nhật Lệ (bãi tắm trung tâm)
8. Chợ Đồng Hới
9. Cồn cát Bảo Ninh (nhìn qua sông)
10. Làng chài Mỹ Cảnh (bờ nam, nếu phạm vi cho phép)

Tính năng MVP:
- Bay trên bản đồ, xuống đi bộ, chạy xe máy dọc bờ kè.
- Chạm vào địa danh mở thẻ thông tin song ngữ có ghi nguồn.
- Sổ thông hành đóng dấu 10 điểm trên.
- Chụp ảnh trong bản đồ.
- 3 mức chất lượng: Nhẹ / Cân bằng / Cao.
- Ngày/đêm và mưa nắng cơ bản.

Tiêu chí đạt: điện thoại đời mới chạy mượt ở mức Nhẹ/Cân bằng,
tải trang đầu dưới khoảng 10 giây mạng thường, chữ tiếng Việt đúng dấu.

## 4. Giai đoạn 2 — Mở rộng toàn phường

- Phủ kín 41,35 km² theo chunk: Hải Thành, Đồng Phú, Đồng Hải, Phú Hải,
  Nam Lý, Đức Ninh Đông, Bảo Ninh, Đức Ninh.
- Thêm ghe thuyền cửa sông Nhật Lệ, câu cá, chợ, trường học, chùa/nhà thờ.
- Sổ tay đời sống Đồng Hới: lịch sử Lũy Thầy, mẹ Suốt, món ăn (cháo canh,
  bánh bèo, cua gạch, mực ống), nghề biển, lễ hội đua thuyền 2/9.
- Nhân vật và sinh hoạt: người đi chợ, thuyền về bến, tắm biển sáng sớm.

## 5. Giai đoạn 3 — Xa hơn (chưa hứa ngày)

- Mở sang phường Đồng Thuận, Đồng Sơn và đồi cát Quang Phú.
- Nhiều người đi chung, giao hàng/nhận cuốc xe, mua đồ trong tiệm.
- Lớp "Ngày xưa": Đồng Hới thời Lũy Thầy 1630–1631 và thành cổ 1811–1824.

## 6. Rủi ro và cách tránh

- Hiệu năng điện thoại: chunk + LOD + instancing ngay từ đầu, đo FPS thật.
- Sai địa danh/phong tục: mỗi bài sổ tay ghi nguồn; mời người Đồng Hới sửa.
- Đời sống cá nhân: nhà đúng vị trí, mặt tiền theo mẫu vùng.
- Khu vực nhạy cảm: chỉ dựng chi tiết nơi công cộng.
- Giấy phép dữ liệu: ghi nguồn OSM/Overture/DEM/Sentinel-2 ngay trong trang.

## 7. Quyết định của Quy (29/12/2026)

1. Khu lõi giai đoạn 1: ven sông Nhật Lệ như đề xuất — ĐÃ DUYỆT.
2. Mục đích chính: du lịch. Mục đích phụ: nội dung Facebook.
3. Tên dự án: tạm dùng "Đồng Hới 3D", Quy sẽ đổi sau.

Hệ quả cho thiết kế:
- Ưu tiên khách du lịch lần đầu tới Đồng Hới: vào là hiểu ngay đi đâu,
  xem gì, ăn gì; song ngữ Việt/Anh ngay từ bản thử.
- Mỗi địa danh có thẻ thông tin ngắn, ảnh chụp trong bản đồ chia sẻ được,
  sổ thông hành đóng dấu để khách muốn đi đủ vòng.
- Nội dung Facebook lấy từ chính bản đồ: clip bay dọc bờ kè, ảnh chụp
  trong game, bài giới thiệu từng địa danh, tiến độ dựng từng khu.
4. Cách làm: LAI — Lotus dựng bản thử khu lõi để Quy duyệt hình ảnh và
   độ mượt; sau khi duyệt phong cách, lập repo GitHub giữ bản chính,
   Claude/Gemini/Antigravity code phần nặng, Lotus kiểm tra và tích hợp.
   Bản công cộng cho khách du lịch chạy từ repo với tên miền riêng.

## 8. Tính kinh tế (phân tích 29/12/2026)

Thị trường: Đồng Hới đón khoảng 2,25 triệu lượt khách năm 2025; Quảng Trị
đón 9,6 triệu lượt, doanh thu khoảng 11.040 tỷ đồng. Dòng khách có thật,
vấn đề là dự án chạm được bao nhiêu phần trăm dòng khách đó.

Thứ tự nguồn thu khả thi:
1. Doanh nghiệp địa phương trả phí hiện diện nổi bật trên bản đồ
   (khách sạn, nhà hàng, quán cà phê, tour, thuyền, đặc sản): thẻ thông tin,
   ảnh, menu, nút gọi/chỉ đường/đặt chỗ, vị trí ưu tiên. Đây là nguồn thu
   chính kỳ vọng vì người trả tiền là người hưởng lợi trực tiếp.
2. Hoa hồng giới thiệu: đặt phòng, tour Phong Nha, thuyền, xe, vé; mã QR/
   voucher giảm giá tại quán đối tác để đo được chuyển đổi.
3. Tài trợ sự kiện/lễ hội và gói cho cơ quan du lịch địa phương: nhúng bản đồ
   vào trang của họ, báo cáo lượt xem/lượt bấm theo mùa.
4. Bán sản phẩm của chính mình trong bản đồ (Thu Hoài'Lab, đặc sản OCOP).
5. Gói khách du lịch trả phí nhỏ: thuyết minh audio, bản đồ offline,
   nhiệm vụ khám phá; chỉ là nguồn phụ vì tỉ lệ chuyển đổi thấp.
6. Nội dung Facebook: chủ yếu kéo khách và bán tài trợ/bài giới thiệu;
   không dựa vào tiền quảng cáo của Meta vì chương trình trả tiền nội dung
   ở Việt Nam hiện theo thư mời và danh sách nước chưa ổn định.

Kịch bản minh họa (chưa phải dự báo):
- Nhỏ: 20 cơ sở × 300.000 đ/tháng = 6 triệu đ/tháng.
- Vừa: 50 cơ sở × 500.000 đ/tháng = 25 triệu đ/tháng, cộng hoa hồng đặt chỗ.
- Khách trả phí: 10.000 người dùng/tháng, 1% mua gói 39.000 đ = 3,9 triệu đ/tháng.

Chi phí tiền mặt thấp (tên miền, hosting tĩnh, dữ liệu mở); chi phí thật là
thời gian/token phát triển, cập nhật nội dung và đi bán cho doanh nghiệp.
Điểm hòa vốn tiền mặt dễ đạt; có lãi đáng kể hay không phụ thuộc phân phối
(QR ở khách sạn/quán, Facebook, SEO) và tỉ lệ cơ sở chịu trả phí sau dùng thử.

Chỉ số kiểm chứng 30 ngày sau khi mở bản lõi: lượt vào, thời gian ở lại,
lượt bấm gọi/chỉ đường, số cơ sở dùng thử, tỉ lệ chuyển sang trả phí.
