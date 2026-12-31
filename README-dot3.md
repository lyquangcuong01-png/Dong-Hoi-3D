# Đồng Hới 3D — Bàn giao đợt 3 (địa danh + thẻ song ngữ + sổ thông hành)

Ngày bàn giao: 30/12/2026; cập nhật điểm neo 31/12/2026 (Quy duyệt cả hai
điểm neo bờ kè/Mỹ Cảnh như đề xuất). Phía thực hiện: Quang Cường (kỹ thuật/code đợt 3).
Trạng thái: bản kỹ thuật để Lotus kiểm tra/tích hợp; chưa đẩy lên nhánh main,
chưa tích hợp lên live (chờ Quy thử đợt 2 trên điện thoại thật đạt).

## Gốc và file thay đổi

- Commit gốc: `42d8a0a0` (gói repo đợt 2, SHA-256 gói
  `7fa9afe07a945e9e461842d5aa29ae37c9679ad5339f0d6ac1d1ad48a0074b42`).
- File sửa: `index.html`, `data/landmarks.json` (schema v1).
- File thêm: `tools/validate-landmarks.mjs`, `README-dot3.md` (file này).
- Không sửa: `data/geo-core.json`, `data/geo-batch2.json`, `README.md`,
  `AGENTS.md`, `docs/`, `.gitignore`.

Cách áp dụng: chép đè `index.html` và `data/landmarks.json`, thêm thư mục
`tools/` và `README-dot3.md` vào repo ở commit gốc, chạy kiểm tra schema
(mục dưới), mở trang qua máy chủ tĩnh hoặc GitHub Pages.
Cách hoàn tác: khôi phục `index.html` và `data/landmarks.json` của commit
`42d8a0a0`, xóa `tools/` và `README-dot3.md`. Sổ thông hành lưu ở
`localStorage` khóa `dong-hoi-3d:passport:v1` trên máy người dùng, không
ảnh hưởng dữ liệu repo.

## Đã làm

- Dựng địa danh low-poly procedural theo `model.type` trong
  `data/landmarks.json` (gate, citadel, bell_tower, statue, embankment,
  bridge, beach, market, dune, fishing_village, generic), dùng chung
  geometry/material, mỗi địa danh gộp thành 1 mesh vertexColors.
  Dựng đủ 10/10 điểm: bờ kè sông Nhật Lệ neo tại 17.466912, 106.627876
  (approx, ±100 m) và làng chài Mỹ Cảnh neo tại Sân cộng đồng Mỹ Cảnh
  17.475837, 106.632576 (approx, ±300 m), Quy duyệt 31/12/2026.
- Cầu Nhật Lệ: mặt cầu vòng cung nhẹ, trụ, lan can, đèn — dựng tối thiểu
  theo quyết định của Quy. Bờ kè: dải kè bậc thang, lan can, đèn, cây dọc
  bờ tây sông neo theo tượng Mẹ Suốt làm bối cảnh; mô hình địa danh số 5
  (đoạn 90 m tại điểm neo x≈305, z≈2000) chồng lên dải bối cảnh, chỉ một
  nhãn số 5, đóng dấu được như các điểm khác.
- Nhãn số 1–10 bằng sprite canvas, không texture ngoài.
- Chạm/bấm chọn địa danh theo khoảng cách màn hình khoảng 44 px, phân biệt
  kéo xoay (dịch chuyển > 8 px hoặc giữ > 600 ms thì không chọn).
- Thẻ song ngữ VI/EN đọc từ `landmarks.json`: tên, mô tả, trạng thái vị trí
  approx/độ chính xác, nguồn bấm mở được (chỉ URL http/https), nút
  “Bay tới đây” (bay mượt tới điểm), nút chuyển ngôn ngữ. Nội dung trống
  hiển thị “Đang cập nhật nội dung giới thiệu / Introduction coming soon”.
  Mọi chữ từ JSON hiển thị bằng `textContent`.
- Sổ thông hành: đóng dấu khi mở thẻ, lưu `localStorage` khóa
  `dong-hoi-3d:passport:v1` (chỉ id + thời điểm), tiến độ x/10, lưới 10 ô,
  bấm ô bay tới điểm, nút đặt lại sổ, dữ liệu hỏng thì khởi tạo lại.
- Giới hạn vùng di chuyển bay/đi bộ: x −1900…1900, z −1700…3100 (bao cả
  10 điểm dự kiến).
- Tải `landmarks.json` song song, không chặn cảnh đợt 2; lỗi dữ liệu địa
  danh chỉ hiện thông báo nhỏ, cảnh chính vẫn chạy. Lỗi CDN Three.js được
  tách bằng thông báo riêng sau 15 giây nếu module chính không khởi động.
- Debug: mở trang kèm `?debug=1` để xem FPS, draw call, tam giác toàn cảnh
  và riêng phần địa danh.
- Không thêm thư viện/texture/font; không bật đổ bóng ở cả 3 mức; mức Nhẹ
  giữ nguyên 380 nhà, 220 cây như đợt 2.

## Hệ tọa độ — lưu ý quan trọng

Cảnh đợt 2 dùng mét cục bộ `[x, z]`, x tăng về đông, **z tăng về nam**
(kiểm chứng: đường Quách Xuân Kỳ quanh tượng Mẹ Suốt lat 17.465459 nằm ở
z ≈ +2161 trong `geo-batch2.json`; tim sông chạy từ z lớn ở thượng nguồn
về cửa sông z ≈ 0). Hàm đổi trong code vì vậy là
`x = (lon − 106.625) × 111320 × cos(17.485°)`,
`z = (17.485 − lat) × 110574`, tâm lat 17.485, lon 106.625.
`model.rotation_deg` quay quanh trục Y theo quy ước này (dấu âm trong code
để góc dương hiểu là quay theo chiều kim đồng hồ nhìn từ trên xuống bản đồ).

## Ngân sách hiệu năng mức Nhẹ

- Địa danh + nhãn + bờ kè bối cảnh: 21 draw call (10 mesh địa danh + 1 mesh
  bờ kè bối cảnh + 10 sprite nhãn), khoảng 6.964 tam giác theo bộ đếm
  trong code
  (`?debug=1`), dưới ngân sách đã duyệt khoảng 60 draw call / 30.000 tam giác.
- Cách đo: biến đếm cộng dồn khi gộp geometry trong `Parts.build()` và số
  mesh/sprite địa danh thêm vào cảnh; đối chiếu trực tiếp bằng
  `renderer.info.render` trong chế độ debug.
- FPS và thời gian tải trên điện thoại thật: **chưa đo** (cần Quy/Lotus thử
  trên máy thật, so với đợt 2 cùng thiết bị/góc nhìn).

## Kiểm tra schema

```bash
node tools/validate-landmarks.mjs
```

Kiểm tra: đúng 10 địa danh, id không trùng, order đủ 1–10, tọa độ trong
khung lat 17.455–17.505 / lon 106.590–106.660 (hoặc null khi chưa chốt),
kiểu trường, `model.type` hợp lệ, URL nguồn chỉ http/https.
Kết quả hiện tại: đạt, 10 cảnh báo (10 điểm `sources` trống chờ đầu mối
nội dung; cả 10 điểm đã có tọa độ).

## Nhật ký test (30–31/12/2026)

Đã kiểm chứng thật:

- [x] `node tools/validate-landmarks.mjs` — đạt schema v1, 10 cảnh báo
  `sources` trống như trên (chạy lại 31/12/2026 sau khi điền 2 điểm neo).
- [x] Kiểm tra cú pháp module script trong `index.html` bằng `node --check` — đạt.
- [x] Harness Node với DOM/Three.js giả lập chạy chính module script của
  trang: cảnh geo tải xong; sổ mở được, lưới đủ 10 ô; mở thẻ Quảng Bình
  Quan đóng dấu 1/10 và lưu `localStorage`; chuyển EN hiện tên tiếng Anh và
  “coming soon”; ô bờ kè chưa tọa độ không đóng dấu, hiện thông báo;
  chạm chọn chợ Đồng Hới đóng dấu 2/10; kéo không đóng dấu nhầm;
  đặt lại sổ về 0/10.
- [x] Harness chạy lại 31/12/2026 với đủ 10 điểm (16/16 đạt): lưới 10 ô
  không còn ô chờ tọa độ; mở thẻ cả 10 điểm đóng dấu 10/10 gồm bờ kè và
  làng chài Mỹ Cảnh, lưu đủ 10 dấu trong `localStorage`; tải lại trang
  (chạy lại module với cùng bộ nhớ) vẫn 10/10; đặt lại sổ về 0/10; mở
  riêng 2 điểm neo mới cho 2/10 với thẻ hiện approx ±100 m / ±300 m;
  debug hiện landmark draws 21 / tris ~6.964, mức Nhẹ 380 nhà.
- [x] Đối chiếu tọa độ các điểm với khung dữ liệu đường và vùng hiển thị
  (bảng riêng gửi kèm trong trao đổi với Lotus); điểm neo bờ kè đổi ra
  x≈305, z≈2000 nằm đúng tim dải bờ kè bối cảnh, cách tượng Mẹ Suốt
  khoảng 179 m nên nhãn không chồng nhau.

Chưa kiểm chứng được trong môi trường làm việc này:

- [ ] Hình ảnh thật trên trình duyệt (Chromium headless bị chặn bởi chính
  sách WebGL của môi trường; chưa chụp được ảnh desktop/mobile).
- [ ] FPS/độ mượt và thời gian tải trên điện thoại thật ở mức Nhẹ.
- [ ] Cảm giác đi bộ quanh địa danh, chạm mở thẻ trên thiết bị cảm ứng thật.
- [ ] Đóng dấu 10/10 và giữ dấu sau khi tải lại trang trên trình duyệt
  thật (logic đã test bằng harness, chưa test trên trình duyệt thật).
- [ ] Thẻ có mô tả/nguồn thật (chờ bản dữ liệu chốt từ đầu mối nội dung);
  nghiệm thu cuối chờ phần này.

## Giới hạn đã biết

- Cả 10 địa danh đã có tọa độ và đóng dấu được 10/10; bờ kè và làng chài
  Mỹ Cảnh là điểm neo approx (±100 m / ±300 m) theo phê duyệt của Quy.
- Mô tả song ngữ và nguồn của cả 10 điểm đang trống, thẻ hiện trạng thái
  đang cập nhật; đây là bản trung gian duyệt hình/hiệu năng.
- Sau đính chính hệ tọa độ (z tăng về nam), cả 10 địa danh đều
  nằm trong hoặc sát vùng nhà/đường hiện có của đợt 2; không cần nới khung
  cảnh hay bổ sung nhà/đường khu nam cho đợt 3.
- Trang vẫn phụ thuộc CDN Three.js (jsDelivr) như đợt 2; mất mạng lần đầu
  tải sẽ hiện thông báo lỗi CDN.
