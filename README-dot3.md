# Đồng Hới 3D — Bàn giao đợt 3 (địa danh + thẻ song ngữ + Thắp sáng di sản)

Ngày bàn giao: 30/12/2026; cập nhật điểm neo 31/12/2026 (Quy duyệt cả hai
điểm neo bờ kè/Mỹ Cảnh như đề xuất); cập nhật “Thắp sáng di sản”
31/12/2026 (Quy chốt: “Chọn Thắp sáng di sản, giao Quang làm”, thay sổ
thông hành đóng dấu); cập nhật đồ họa v5 01/01/2027 (Quy dặn làm theo
kế hoạch, đặc biệt phần đồ họa — nghiệm thu đợt 3 trước đợt 4 chụp
ảnh/ngày-đêm); cập nhật định vị/chỉ đường 01/01/2027 (Quy nêu: “Hiện
chưa có phần định vị, chỉ đường”; Lotus giao phía Quang, ngoài đồ họa);
cập nhật du lịch v7 01/01/2027 (Quy nhấn mạnh: “Mục tiêu chính dự án là
Du lịch, nên phải có định vị, chỉ đường, ....”; Lotus giao gói đầu:
tìm kiếm + điểm gần tôi + chia sẻ điểm hẹn).
Phía thực hiện: Quang Cường (kỹ thuật/code đợt 3).
Trạng thái: gói v4 Thắp sáng di sản đã được Lotus đẩy lên live xem trước
theo yêu cầu của Quy; đồ họa v5 là bản tham khảo (phần code đồ họa đã
chuyển sang phía Thanh Phong/Phong, Lotus nhận từ Phong, ghép và nghiệm
thu); gói định vị/chỉ đường v6 và gói du lịch v7 này bàn giao qua Lotus
để ghép với phần đồ họa của Phong và nghiệm thu, chưa tự đẩy live, chưa
nghiệm thu cuối.

## Gốc và file thay đổi

- Commit gốc: `42d8a0a0` (gói repo đợt 2, SHA-256 gói
  `7fa9afe07a945e9e461842d5aa29ae37c9679ad5339f0d6ac1d1ad48a0074b42`).
- File sửa: `index.html`, `data/landmarks.json` (schema v2, tương thích ngược v1),
  `tools/validate-landmarks.mjs` (kiểm tra v1/v2).
- File thêm: `tools/validate-landmarks.mjs`, `README-dot3.md` (file này).
- Không sửa: `data/geo-core.json`, `data/geo-batch2.json`, `README.md`,
  `AGENTS.md`, `docs/`, `.gitignore`.

Cách áp dụng: chép đè `index.html` và `data/landmarks.json`, thêm thư mục
`tools/` và `README-dot3.md` vào repo ở commit gốc, chạy kiểm tra schema
(mục dưới), mở trang qua máy chủ tĩnh hoặc GitHub Pages.
Cách hoàn tác: khôi phục `index.html` và `data/landmarks.json` của commit
`42d8a0a0`, xóa `tools/` và `README-dot3.md`. Tiến độ thắp đèn lưu ở
`localStorage` khóa `dong-hoi-3d:passport:v1` trên máy người dùng (giữ
nguyên khóa cũ để di trú, xem mục dưới), không ảnh hưởng dữ liệu repo.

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
  nhãn số 5, thắp đèn được như các điểm khác.
- Nhãn số 1–10 bằng sprite canvas, không texture ngoài.
- Chạm/bấm chọn địa danh theo khoảng cách màn hình khoảng 44 px, phân biệt
  kéo xoay (dịch chuyển > 8 px hoặc giữ > 600 ms thì không chọn).
- Thẻ song ngữ VI/EN đọc từ `landmarks.json`: tên, mô tả, trạng thái vị trí
  approx/độ chính xác, nguồn bấm mở được (chỉ URL http/https), nút
  “Bay tới đây” (bay mượt tới điểm), nút chuyển ngôn ngữ. Nội dung trống
  hiển thị “Đang cập nhật nội dung giới thiệu / Introduction coming soon”.
  Mọi chữ từ JSON hiển thị bằng `textContent`.
- **Thắp sáng di sản** (thay sổ thông hành đóng dấu, Quy chốt 31/12/2026):
  mở thẻ địa danh thắp một ngọn đèn tại điểm đó trong cảnh 3D (thân đèn +
  đầu đèn InstancedMesh, quầng sáng một lớp Points gộp — tổng 3 draw call,
  gần như không tăng theo số địa danh khi mở rộng vùng). Bảng tiến độ
  nhóm theo vùng (tên vùng, x/y, lưới ô đèn, đặt lại từng vùng hoặc toàn
  bộ), bấm ô bay tới điểm và mở thẻ. Hoàn thành một vùng thì cảnh chuyển
  hoàng hôn/đêm (nền, sương, ánh sáng, mặt đất/biển đổi sắc, quầng đèn
  rõ hơn) kèm thông báo; nút “Hoàng hôn” bật/tắt thủ công, đặt lại tiến
  độ thì tắt, không khóa người dùng ở cảnh đêm. Tượng mẹ Suốt là điểm
  tưởng niệm: đèn sáng lặng, quầng nhỏ, thông báo tưởng niệm, không hiệu
  ứng ăn mừng tại điểm này.
- Schema v2 tương thích ngược: `data/landmarks.json` có mảng `regions`
  (`nhat-le-core` — Khu lõi Nhật Lệ / Nhat Le Core), mỗi điểm có
  `region_id` và `collectible` (giữ `passport_stamp` làm bí danh tương
  thích); hoàn thành vùng suy ra từ điểm đã thắp, không lưu riêng. Code
  vẫn chạy với dữ liệu v1 (thiếu `regions`/`region_id`/`collectible` thì
  dùng vùng lõi mặc định và `passport_stamp`). Không đổi `id` đã phát
  hành; không đụng `summary_*`/`sources`.
- Di trú tiến độ: giữ nguyên khóa `localStorage`
  `dong-hoi-3d:passport:v1`; dữ liệu cũ `{v:1, stamps:{id:thời điểm}}`
  chuyển thành `{v:2, lit:{id:thời điểm}}` ngay lần mở đầu, người dùng
  cũ 10/10 thấy vùng lõi sáng đủ và cảnh hoàng hôn, không mất tiến độ.
- Giới hạn vùng di chuyển bay/đi bộ: x −1900…1900, z −1700…3100 (bao cả
  10 điểm dự kiến).
- Tải `landmarks.json` song song, không chặn cảnh đợt 2; lỗi dữ liệu địa
  danh chỉ hiện thông báo nhỏ, cảnh chính vẫn chạy. Lỗi CDN Three.js được
  tách bằng thông báo riêng sau 15 giây nếu module chính không khởi động.
- Debug: mở trang kèm `?debug=1` để xem FPS, draw call, tam giác toàn cảnh
  và riêng phần địa danh.
- Không thêm thư viện/texture/font; không bật đổ bóng ở cả 3 mức; mức Nhẹ
  giữ nguyên 380 nhà, 220 cây như đợt 2.
- **Đồ họa v5 (01/01/2027)** — địa danh nhận diện không cần nhãn số:
  Quảng Bình Quan cổng gạch vòm cửa mái ngói hai tầng + cờ; Thành cổ
  tường thành lỗ châu mai, tháp góc, kỳ đài cắm cờ; tháp chuông Tam Tòa
  cao hơn, ô chuông bốn mặt, mặt đồng hồ, thánh giá vàng; tượng mẹ Suốt
  bệ bậc thang, mái chèo, bảng tưởng niệm; bờ kè bậc thang xuống nước,
  lan can hai tầng, ghế đá; cầu Nhật Lệ thêm trụ tháp + dây văng vàng;
  biển Nhật Lệ ô che nắng, chòi cứu hộ cắm cờ, lưới bóng chuyền; chợ
  Đồng Hới biển hiệu, mái hiên + sạp hàng nhiều màu; cồn cát Bảo Ninh
  sóng cát nhiều lớp, cỏ, hàng rào gỗ; làng chài Mỹ Cảnh thuyền cột
  buồm + lưới phơi. Vẫn low-poly, mỗi địa danh 1 mesh gộp.
- Nhãn/pin/đèn v5: nhãn tên địa danh (VI/EN theo ngôn ngữ thẻ) hiện ở
  mức phóng trung bình, mờ dần khi xa (đầy ở <850 m, ẩn >1750 m), chống
  chồng chữ ở cụm trung tâm theo ưu tiên (điểm đang mở > đã thắp > thứ
  tự); pin số luôn hiện, co giãn kẹp 20–66 m theo khoảng cách nên phóng
  xa không biến mất, pin đổi màu cam khi đã thắp/xanh khi chưa; đầu đèn
  chưa thắp xám tối nhỏ hơn, đã thắp vàng ấm lớn hơn + quầng sáng, phân
  biệt rõ cả ban ngày.
- **Định vị/chỉ đường (01/01/2027)** — nút “◎ Vị trí của tôi”: chỉ xin
  quyền Geolocation khi người dùng bấm, chấm xanh + vòng độ chính xác
  trên bản đồ, bay về vị trí hiện tại, theo dõi vị trí chỉ khi đang bật
  (bấm lại để tắt, dừng `watchPosition`); từ chối quyền/không có
  GPS/quá hạn hiện thông báo tiếng Việt (EN theo ngôn ngữ thẻ). Định vị
  trình duyệt chỉ chạy trên HTTPS (GitHub Pages đạt) hoặc localhost.
  Thẻ địa danh có nút “Chỉ đường”: bảng chỉ đường vẽ tuyến trong bản đồ
  từ OSRM công khai (`router.project-osrm.org`, profile `foot` đi bộ /
  `driving` xe máy), chỉ lấy hình học + khoảng cách, thời gian tự ước
  tính đi bộ ~5 km/giờ, xe máy ~25 km/giờ và ghi rõ “ước tính”; chuyển
  chế độ đi bộ/xe máy tính lại tuyến; nút “Mở Google Maps” luôn có để
  dẫn đường thật; nút xóa tuyến. OSRM lỗi/mất mạng/quá hạn 6 giây thì
  vẽ tuyến thẳng ghi rõ “khoảng cách chim bay, ước tính”, không bịa
  tuyến qua sông. Chưa có vị trí mà bấm Chỉ đường thì xin quyền ngay
  lúc đó; bị từ chối vẫn còn nút Google Maps không điểm đầu.
- **Riêng tư vị trí**: vị trí người dùng chỉ ở trong bộ nhớ trang, không
  lưu `localStorage`, không gửi đi đâu khi định vị thường. Chỉ khi
  người dùng bấm “Chỉ đường” tọa độ điểm đầu/cuối mới gửi tới OSRM để
  tính tuyến — giao diện ghi rõ điều này ngay tại thẻ địa danh và bảng
  chỉ đường. Không khóa API, không dữ liệu cá nhân vào repo.
- **Du lịch v7: tìm kiếm / gần tôi / chia sẻ điểm hẹn (01/01/2027)** —
  nút “🔍 Tìm kiếm”: ô tìm địa danh theo tên VI/EN **không dấu**
  (chuẩn hóa NFD, bỏ dấu tổ hợp, đ→d; gõ “me suot”, “quang binh” hay
  “market” đều ra), danh sách kết quả kèm khoảng cách nếu đã định vị,
  bấm kết quả bay tới + mở thẻ, mỗi dòng có nút “Chỉ đường” dùng lại
  khối định vị/chỉ đường v6. Nút “📍 Gần tôi”: danh sách địa danh sắp
  theo khoảng cách chim bay từ vị trí hiện tại (m/km), bấm bay tới/mở
  thẻ hoặc chỉ đường từng điểm; chưa định vị thì hiện hướng dẫn + nút
  bật “Vị trí của tôi”; khoảng cách cập nhật khi vị trí đổi (kiểm tra
  3 giây/lần khi bảng đang mở). Thẻ địa danh có nút “Chia sẻ điểm hẹn”:
  tạo link `#meet=<id>&lat=…&lon=…&name=…` chỉ chứa id/tọa độ/tên địa
  danh, **không chứa vị trí người dùng**; dùng Web Share API, dự phòng
  sao chép link vào clipboard kèm thông báo. Mở link điểm hẹn: bay tới
  điểm, hiện mốc hẹn (sprite pin đỏ + tên, 1 draw call) và mở thẻ; chỉ
  nhận id địa danh đã biết hoặc tọa độ trong khung dữ liệu đợt 2
  (lat 17.455–17.505, lon 106.590–106.660), tên cắt 80 ký tự và chỉ
  hiển thị bằng `textContent`/canvas. Không chia sẻ vị trí trực tiếp ở
  giai đoạn này. Giao diện VI/EN theo ngôn ngữ thẻ.
- **Ghi chú ghép v7 cho Lotus/Phong**: toàn bộ code du lịch nằm trong
  khối JS đánh dấu `// ===== [Du lịch: tìm kiếm/gần tôi/chia sẻ] =====`
  … `// ===== [/Du lịch: tìm kiếm/gần tôi/chia sẻ] =====` trong
  `index.html`, cộng CSS/nút/bảng HTML cùng nhãn, 3 dòng gọi
  `tourOnLandmarks()`/`tourRefreshLang()` và 1 dòng debug `tour draws`.
  Khối này dùng lại trạng thái vị trí/chỉ đường của khối
  `[Định vị/Chỉ đường]` (`navPos`, `navEnsureLocation`,
  `navOpenDirections`, `navHaversineM`, `navFmtDist`); không sửa code
  mô hình/nhãn địa danh (đồ họa của Phong), không sửa
  `data/landmarks.json`. Móc kiểm tra: `window.__dh3dTour`.
- **Ghi chú ghép cho Lotus/Phong**: toàn bộ code định vị/chỉ đường nằm
  trong khối JS đánh dấu `// ===== [Định vị/Chỉ đường] =====` …
  `// ===== [/Định vị/Chỉ đường] =====` trong `index.html`, cộng CSS/nút/
  bảng HTML cùng nhãn `[Định vị/Chỉ đường]`, 2 dòng gọi
  `navRefreshLang()` trong `openCard`/đổi ngôn ngữ thẻ, 1 dòng debug
  `nav draws`, và sửa câu credit dưới trang. Không sửa code mô hình/nhãn
  địa danh (đồ họa của Phong), không sửa `data/landmarks.json`.
  Móc kiểm tra: `window.__dh3dNav` (trạng thái, URL Google Maps, hàm
  ước tính) phục vụ harness/gỡ lỗi.
- Định hướng cảnh v5: la bàn chữ Bắc quay theo hướng máy quay, nút
  “⌂ Góc nhìn đầu” về đúng khung mở đầu, nhãn địa lý Đồng Hới / Sông
  Nhật Lệ / Bảo Ninh / Biển Nhật Lệ (mờ khi gần, rõ khi xa), hướng dẫn
  lần đầu mở tự động và mở lại bằng nút “?”, cần gạt có nhãn “Cần gạt di
  chuyển” và chỉ hiện ở chế độ Đi bộ.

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

- Địa danh + nhãn + bờ kè bối cảnh + đèn Thắp sáng di sản: v4 là 24 draw
  call / khoảng 7.284 tam giác; **v5 là 38 draw call** (24 của v4 + 10
  sprite nhãn tên + 4 sprite nhãn địa lý), khoảng **10.404 tam giác**
  theo bộ đếm trong code (mô hình địa danh chi tiết hơn), vẫn dưới ngân
  sách đã duyệt khoảng 60 draw call / 30.000 tam giác. Định vị/chỉ
  đường cộng tối đa **5 draw call** khi hiện đủ (chấm xanh + vòng độ
  chính xác + dải tuyến + 2 mốc đầu/cuối; ẩn khi chưa bật/chưa chỉ
  đường) và khoảng vài trăm tam giác tùy số điểm tuyến OSRM, tổng tối
  đa khoảng **43 draw call / ~10.900 tam giác**, vẫn dưới ngân sách.
  Du lịch v7 cộng tối đa **1 draw call** (sprite mốc điểm hẹn, chỉ khi
  mở link điểm hẹn; tìm kiếm/gần tôi/chia sẻ là giao diện HTML, không
  draw call 3D) → tổng tối đa khoảng **44 draw call / ~10.900 tam
  giác**, vẫn dưới ngân sách Nhẹ.
  Nhãn tên ẩn khi
  phóng xa nên draw call thực tế khi nhìn toàn cảnh thấp hơn. Thêm
  vùng/điểm mới không thêm draw call đèn (instanced).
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
kiểu trường, `model.type` hợp lệ, URL nguồn chỉ http/https; schema v2
kiểm thêm `regions` (id/order không trùng, tên song ngữ), `region_id`
trỏ đúng vùng, `collectible` boolean; schema v1 vẫn được chấp nhận.
Kết quả hiện tại: đạt schema v2 (1 vùng), 10 cảnh báo (10 điểm `sources`
trống chờ đầu mối nội dung; cả 10 điểm đã có tọa độ).

## Nhật ký test (30/12/2026–01/01/2027)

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

- [x] Thắp sáng di sản 31/12/2026: validator đạt schema v2 (1 vùng, 10
  cảnh báo `sources` trống), vẫn chấp nhận file v1 và bắt lỗi
  `region_id` trỏ sai vùng; `node --check` module đạt; harness Node
  (DOM/Three.js giả lập, dữ liệu thật của repo) 19/19 đạt — mở mới 0/10,
  lưới 10 ô theo vùng Khu lõi Nhật Lệ, mở thẻ thắp đèn 1/10 và lưu v2,
  tượng Mẹ Suốt hiện thông báo tưởng niệm, thắp đủ 10/10 thì vùng hoàn
  thành + hoàng hôn bật, đặt lại về 0/10 và tắt hoàng hôn; ca di trú cụ
  thể: lưu trữ cũ `{v:1, stamps: đủ 10 id}` mở trang thành 10/10, vùng
  “đã sáng”, hoàng hôn bật, lưu trữ ghi lại `{v:2, lit: đủ 10 id}`;
  dữ liệu v1 (không regions/region_id/collectible) vẫn thắp đèn được;
  debug hiện landmark draws 24, mức Nhẹ 380 nhà.

- [x] Đồ họa v5 01/01/2027: validator đạt schema v2 (1 vùng, 10 cảnh báo
  `sources` trống — dữ liệu không đổi so với v4); `node --check` module
  đạt; harness Node (DOM/Three.js giả lập, dữ liệu thật của repo)
  **25/25 đạt** — dựng đủ 10 địa danh + 4 nhãn địa lý; hướng dẫn lần đầu
  hiện, đóng thì lưu cờ, nút “?” mở lại; cần gạt ẩn ở Bay/hiện ở Đi bộ;
  la bàn kim Bắc đúng 0° khi quay mặt bắc và +90° khi quay mặt tây; nút
  góc nhìn đầu về đúng target/yaw/pitch/dist mở đầu; nhãn tên hiện 7/10
  ở phóng trung bình sau chống chồng chữ và ẩn hết khi phóng xa nhất
  trong khi pin số vẫn hiện với cỡ kẹp 20–66 m; mở thẻ thắp đèn đổi
  trạng thái pin, tiến độ 1/10 rồi 10/10 + hoàng hôn; ca di trú 10 dấu
  cũ thành 10/10 đèn, lưu trữ v2, pin đã thắp; debug landmark draws 38,
  tris ~10.404, mức Nhẹ 380 nhà. So sánh tĩnh trước–sau (không có ảnh
  chụp trong môi trường này): v4 địa danh là khối cơ bản + pin số, không
  nhãn tên/la bàn/hướng dẫn, cần gạt hiện cả ở Bay; v5 mỗi địa danh có
  hình dáng/màu đặc trưng riêng (mục Đã làm), nhãn tên + nhãn địa lý,
  la bàn, nút góc nhìn đầu, hướng dẫn, cần gạt chỉ ở Đi bộ, pin/đèn
  phân biệt đã/chưa thắp cả ban ngày.

- [x] Định vị/chỉ đường 01/01/2027: validator đạt schema v2 (dữ liệu
  không đổi, 10 cảnh báo `sources` trống); `node --check` module đạt;
  harness Node (DOM/Three.js giả lập, Geolocation + fetch OSRM giả lập,
  dữ liệu thật của repo) **17/17 đạt** — chưa bấm Chỉ đường thì không
  gọi OSRM kể cả sau khi định vị; cấp quyền thì chấm xanh + vòng độ
  chính xác hiện; bấm Chỉ đường mới gọi OSRM `foot` đúng tọa độ
  đầu/cuối, vẽ tuyến, 274 m đi bộ hiện ~3 phút ước tính (không dùng
  thời gian OSRM trả), hàm ước tính 1 km đi bộ 12 phút/xe máy 2,4 phút;
  URL Google Maps đúng origin/destination/travelmode; ghi chú riêng tư
  hiện trong bảng; chuyển xe máy gọi lại profile `driving`; xóa tuyến
  gỡ mesh; tắt định vị dừng `watchPosition` và ẩn chấm; OSRM lỗi thì
  tuyến thẳng ghi rõ “khoảng cách chim bay, ước tính” + thông báo; từ
  chối quyền hiện thông báo tiếng Việt, vẫn có Google Maps không điểm
  đầu và không gọi OSRM. Draw call định vị/chỉ đường tối đa 5 (tổng
  ~43), mức Nhẹ giữ 380 nhà. Trước khi code đã thử OSRM thật cặp tượng
  Mẹ Suốt → chợ Đồng Hới: tuyến theo đường Quách Xuân Kỳ/Hương Giang
  khoảng 274 m.

- [x] Du lịch v7 01/01/2027: validator đạt schema v2 (dữ liệu không
  đổi, SHA-256 `landmarks.json` khớp bản v6, 10 cảnh báo `sources`
  trống); `node --check` module đạt; harness Node (DOM/Three.js giả
  lập, Geolocation + clipboard giả lập, dữ liệu thật của repo)
  **20/20 đạt** — tìm không dấu “quang binh” → Quảng Bình Quan, “me
  suot” → tượng mẹ Suốt, “market” (EN) → chợ Đồng Hới, chuẩn hóa
  “Đồng Hới” → “dong hoi”, truy vấn trống hiện đủ 10 điểm; chưa định
  vị thì danh sách gần tôi trống kèm hướng dẫn bật vị trí; vị trí giả
  lập tại tượng mẹ Suốt thì gần tôi xếp tượng đầu tiên (~0 m), thứ tự
  tăng dần, chợ Đồng Hới ~158 m chim bay; link chia sẻ điểm hẹn chợ
  chứa `meet=cho-dong-hoi` và **không chứa tọa độ vị trí người dùng**,
  dự phòng clipboard ghi đúng link; mở link điểm hẹn bay tới chợ, hiện
  mốc hẹn (1 draw call) và mở thẻ; link điểm hẹn không hợp lệ/ngoài
  khung bị từ chối; bảng tìm kiếm lọc còn 1 dòng, bảng gần tôi đủ 10
  dòng; không gọi OSRM trong suốt quá trình tìm/gần/chia sẻ (OSRM vẫn
  chỉ gọi khi bấm Chỉ đường như v6).

Chưa kiểm chứng được trong môi trường làm việc này:

- [ ] Hình ảnh thật trên trình duyệt (môi trường này không có trình
  duyệt/WebGL; chưa chụp được ảnh/video trước–sau desktop/mobile cho v5 —
  cần Lotus/Quy chụp khi duyệt hình: toàn cảnh, cụm trung tâm có nhãn
  tên, một địa danh cận cảnh, đèn chưa/đã thắp ban ngày, hoàng hôn).
- [ ] FPS/độ mượt và thời gian tải trên điện thoại thật ở mức Nhẹ.
- [ ] Cảm giác đi bộ quanh địa danh, chạm mở thẻ trên thiết bị cảm ứng thật.
- [ ] Thắp đèn 10/10, hiệu ứng hoàng hôn và giữ tiến độ sau khi tải lại
  trang trên trình duyệt/điện thoại thật (logic đã test bằng harness,
  chưa test trên trình duyệt thật; chưa có ảnh/video đèn chưa thắp, đã
  thắp vài điểm, hoàn thành vùng — cần Lotus/Quy chụp khi duyệt hình).
- [ ] Thẻ có mô tả/nguồn thật (chờ bản dữ liệu chốt từ đầu mối nội dung);
  nghiệm thu cuối chờ phần này.

## Giới hạn đã biết

- Cả 10 địa danh đã có tọa độ và thắp đèn được 10/10 trong vùng Khu lõi
  Nhật Lệ; bờ kè và làng chài Mỹ Cảnh là điểm neo approx (±100 m /
  ±300 m) theo phê duyệt của Quy. Mở rộng vùng mới (Đồng Hới, Quảng Trị)
  cần thêm `regions`/`region_id` trong dữ liệu và dữ liệu địa lý tương
  ứng, không phải đổi tên/cơ chế.
- Mô tả song ngữ và nguồn của cả 10 điểm đang trống, thẻ hiện trạng thái
  đang cập nhật; đây là bản trung gian duyệt hình/hiệu năng.
- Sau đính chính hệ tọa độ (z tăng về nam), cả 10 địa danh đều
  nằm trong hoặc sát vùng nhà/đường hiện có của đợt 2; không cần nới khung
  cảnh hay bổ sung nhà/đường khu nam cho đợt 3.
- Trang vẫn phụ thuộc CDN Three.js (jsDelivr) như đợt 2; mất mạng lần đầu
  tải sẽ hiện thông báo lỗi CDN.
- Chỉ đường trong bản đồ dùng máy chủ OSRM demo công khai
  (`router.project-osrm.org`): dùng công bằng, không cam kết ổn định/tải
  lớn; lỗi/quá hạn đã có tuyến thẳng ước tính + Google Maps dự phòng.
  Lâu dài nên cân nhắc máy chủ tuyến riêng nếu lượng người dùng tăng.
- GPS thật, cảm giác dùng nút định vị/chỉ đường và FPS trên điện thoại
  thật chưa thử (cần HTTPS + máy thật); ảnh/video kiểm tra định vị/tuyến
  chưa chụp trong môi trường này.
- Gói tiếp theo theo thứ tự đã thống nhất với Lotus: **mạng yếu** bằng
  bộ nhớ đệm (Service Worker) — kiểm tra kỹ tránh kẹt bản cũ, thông báo
  rõ khi dùng bản đệm. **Tuyến tham quan gợi ý 1 giờ/nửa ngày** chờ Quy
  chốt thứ tự điểm/thời gian dừng. **Điểm dịch vụ** (ăn uống, bãi xe,
  nhà vệ sinh, trạm y tế…) chờ dữ liệu kiểm chứng (tên/tọa độ/loại/số
  điện thoại/giờ mở cửa có nguồn), không bịa số điện thoại/giờ. Chia sẻ
  vị trí trực tiếp không làm ở giai đoạn này (riêng tư/máy chủ).

## Cập nhật v8 (01/01/2027): dịch vụ OSM + điều hướng cảm ứng + giờ thật

Theo bổ sung của Quy qua Lotus: “Tiếp nữa là nhà nghỉ quán ăn chứ không
chỉ là các điểm du lịch”; nghiệm thu live: “Phần điều hướng bản đồ chưa
đạt, trên điện thoại chỉ xoay và zoom, chưa di chuyển được”; và hướng UI:
bỏ nút Hoàng hôn, cảnh theo giờ thật, menu cột icon bên trái ẩn/hiện.

### Lớp dịch vụ OSM (`data/services.json` mới)

- Trích xuất OpenStreetMap qua Overpass API (overpass.kumi.systems;
  máy chủ overpass-api.de quá hạn nên dùng máy chủ dự phòng) ngày
  01/01/2027, khung lat 17.455–17.505, lon 106.590–106.660, ghi nguồn
  “OpenStreetMap contributors, ODbL” và ngày lấy trong file.
- Tổng OSM trong khung: 240 điểm (Lotus kiểm trước đó 243; chênh lệch
  nhỏ do thời điểm trích/dữ liệu OSM thay đổi: khách sạn 48 so với 46,
  còn lại khớp). Bản đầu chỉ hiện **147 điểm có tên** sau khử trùng:
  Lưu trú 52 (khách sạn 35, nhà nghỉ 7, hostel 8, nhà khách 2), Ăn uống
  39 (nhà hàng 30, bar 7, đồ ăn nhanh 2), Cà phê 22, Mua sắm 13 (chợ 8,
  siêu thị 5), Tiện ích 21 (ngân hàng 9, xăng 5, bãi xe 3, bệnh viện 3,
  ATM 1; nhà thuốc/WC không có điểm có tên nên chưa hiện).
- Chỉ 18/147 điểm có số điện thoại trong OSM, 15 có giờ mở cửa, 6 có
  website; thẻ chỉ hiện trường có thật, nút Gọi chỉ khi có số, không bịa
  điện thoại/giờ/giá/đánh giá.
- Lọc theo nhóm Lưu trú/Ăn uống/Cà phê/Mua sắm/Tiện ích (mặc định bật
  Lưu trú + Ăn uống), pin nhỏ hơn pin địa danh, màu theo nhóm, mỗi nhóm
  1 InstancedMesh (tối đa 5 draw call). Tìm kiếm không dấu và Gần tôi
  gồm cả dịch vụ đang bật nhóm, có nhãn nhóm; thẻ dịch vụ có Chỉ đường
  (dùng lại OSRM/Google Maps v6), Bay tới đây, Gọi khi có số. Tải
  `services.json` song song, lỗi không sập cảnh. Khối code
  `[Dịch vụ OSM]` tách riêng để Lotus ghép đồ họa của Phong.

### Điều hướng cảm ứng (sửa chặn nghiệm thu)

- Chuẩn Google Maps: **một ngón kéo = di chuyển bản đồ**, chụm hai ngón
  = phóng, xoay hai ngón = xoay hướng, hai ngón kéo ngang kèm di chuyển.
  Máy tính: kéo chuột trái di chuyển, chuột phải/Shift+kéo xoay, lăn
  phóng. Đi bộ: kéo nhìn quanh, cần gạt di chuyển. Chạm ngắn mở thẻ
  địa danh/dịch vụ, kéo xa không mở thẻ. Hướng dẫn và dòng credit đã
  sửa khớp cử chỉ thật. Khối `[Điều hướng cảm ứng]`.

### Menu cột icon + cảnh theo giờ thật

- Bỏ nút Hoàng hôn. Cảnh theo giờ địa phương của máy: rạng sáng/ngày/
  chiều tối hoàng hôn/đêm, chuyển mượt, cập nhật mỗi phút. Chiều tối
  và đêm hiện nút 💡 bật/tắt đèn; hoàn thành vùng chỉ thắp sáng đèn của
  vùng, không ép hoàng hôn; tượng mẹ Suốt vẫn sáng lặng.
- Menu cột icon bên trái, nút ☰ ẩn/hiện, không che pin/thẻ/cần gạt.
  Khối `[Menu/Giờ thật]`.

### Ngân sách và test v8

- Cộng tối đa 5 draw call dịch vụ; tổng tối đa khoảng 49 draw call
  (v7 ~44 + 5) khi hiện đủ, dưới ngân sách ~60/30.000 tam giác; mức Nhẹ
  giữ 380 nhà, không thư viện nặng, riêng tư vị trí giữ nguyên.
- `node tools/validate-landmarks.mjs`: đạt schema v2, đúng 10 cảnh báo
  nguồn trống. Kiểm tra `services.json`: 147 điểm đều có tên, tọa độ
  trong khung, 18 số điện thoại đúng định dạng cơ bản.
- `node --check` module script: đạt.
- Harness Node (DOM/Three giả lập, Geolocation/fetch giả lập, dữ liệu
  thật) **28/28 PASS**: kéo một ngón di chuyển đích mà không xoay,
  chụm phóng, xoay hai ngón đổi hướng, kéo không mở thẻ, chạm mở thẻ;
  giờ giả lập sáng/trưa = ngày, 18h = hoàng hôn, 21h = đêm, nút đèn chỉ
  hiện chiều tối và bật/tắt được; menu ẩn/hiện và kéo vẫn di chuyển;
  dịch vụ nạp 147 điểm có tên, 5 draw call, tìm kiếm thấy điểm lưu trú,
  lọc nhóm bật/tắt, gần tôi sắp xếp gồm dịch vụ, nút Gọi chỉ khi có số,
  không gọi OSRM trước khi bấm Chỉ đường, chỉ đường từ thẻ dịch vụ gọi
  OSRM một lần và vẽ tuyến.
- Chưa thử cảm ứng/GPS/FPS trên điện thoại thật và chưa chụp ảnh/video
  trong môi trường này; cần nghiệm thu lại điều hướng trên máy thật sau
  khi đẩy xem trước. Gói tiếp theo: mạng yếu bằng bộ nhớ đệm; tuyến
  tham quan chờ Quy chốt; danh sách đã lưu/đỗ xe/nhiều điểm dừng theo
  lộ trình đã báo Lotus.

## Cập nhật v9 (01/01/2027): nhãn đường/khu vực + mạng yếu

Theo nhận xét nghiệm thu live qua Lotus: 10 địa danh là nhiệm vụ
“Thắp sáng di sản”, ngoài ra bản đồ cần dữ liệu nền/dịch vụ. Gói v9 bổ
sung tên đường/khu vực và bộ nhớ đệm mạng yếu; không sửa
`data/landmarks.json`/`data/services.json`, không đụng nút Chụp ảnh
của Phong (Lotus ghép riêng trên live).

### Nhãn tên đường/khu vực (`data/labels.json` mới)

- Trích xuất OpenStreetMap qua Overpass API (overpass-api.de) ngày
  01/01/2027, khung lat 17.455–17.505, lon 106.590–106.660, ghi nguồn
  “OpenStreetMap contributors, ODbL” và ngày lấy trong file.
- OSM có 650 đoạn đường có tên thuộc primary/secondary/tertiary/
  residential/unclassified; khử trùng còn **431 tên đường** (một nhãn
  đại diện mỗi tên: điểm giữa đoạn dài nhất/cấp cao nhất, kèm hướng
  đường và tổng chiều dài) và **12 tên khu vực** (P. Đồng Hới,
  P. Đồng Thuận, Đồng Hới, 9 tổ dân phố/khu vực Bắc Lý–Lộc Đại–Phú Xá).
  Không tự đặt tên nào.
- Hiện theo mức phóng: khu vực khi phóng xa (≥850 m), đường chính
  (34 tên) tới 2.700 m, đường vừa (38 tên) tới 1.550 m, đường nhỏ
  (359 tên) khi phóng gần (≤820 m). Chống chồng chữ với nhau và
  nhường nhãn địa danh; bể 10 sprite dùng lại, tối đa 10 draw call,
  chỉ vẽ tập đang hiện. File 83 KB, nén gzip khoảng 13 KB.
- Tìm kiếm không dấu tìm cả tên đường/khu vực (bấm bay tới, nút Chỉ
  đường dùng lại OSRM/Google Maps). Tải song song, lỗi không sập cảnh.
  Khối code `[Nhãn đường/khu vực]` tách riêng để ghép đồ họa.

### Rà soát dữ liệu nền ngoài 10 điểm (số đo 01/01/2027)

- Đường hiện có: 656 đoạn đã gộp trong `geo-batch2.json`, tổng dài
  khoảng 170 km; OSM hiện có 1.683 way thuộc 6 cấp đường chính và
  2.277 way highway mọi loại trong khung (số way không so trực tiếp
  với số đoạn đã gộp/cắt lõi của đợt 2).
- Nhà hiện có: 933 nhà (173 vị trí footprint thật OSM + 760 nhà mẫu
  dọc mép đường), mức Nhẹ hiện 380. OSM hiện có 406 way + 2 relation
  building trong khung; phần footprint thật trong lõi đã dùng 173.
- Độ phủ lưới 500 m trong khung di chuyển: 84 ô có đường, 59 ô có
  nhà — nhà thưa chủ yếu ở mặt nước/bờ Bảo Ninh và rìa khung, đúng
  địa hình; không bổ sung nhà/đường bịa. Bổ sung đợt này là lớp tên
  đường/khu vực + dịch vụ (v8); muốn dày nhà thật hơn cần trích lại
  footprint và cân ngân sách Nhẹ trước.

### Mạng yếu (`sw.js` mới + khối `[Mạng yếu]`)

- Service Worker đệm trang, `data/*.json` (kể cả `labels.json`) và
  thư viện Three.js CDN sau lần tải đầu có mạng; mất mạng vẫn mở
  được bản đồ và hiện thanh báo “Đang dùng bản đệm trên máy”.
- Tránh kẹt bản cũ: trang/dữ liệu ưu tiên mạng (có mạng là bản mới
  nhất), đệm chỉ dự phòng khi mạng lỗi; tên đệm theo phiên bản
  `dong-hoi-3d-v9-1`, kích hoạt xóa đệm cũ, có bản mới thì báo tải
  lại trang. Tăng phiên bản đệm mỗi gói phát hành (giữ khớp
  `DH3D_CACHE_VERSION` trong `index.html` và `CACHE_VERSION` trong
  `sw.js`) — ghi chú ghép cho Lotus.
- Chỉ đăng ký trên HTTPS/localhost; lỗi đăng ký/đệm CDN không làm
  hỏng bản đồ. OSRM/Google Maps không qua đệm, vẫn cần mạng, đã có
  tuyến thẳng ước tính dự phòng; vị trí người dùng không vào đệm.

### Ngân sách và test v9

- Cộng tối đa 10 draw call nhãn; tổng tối đa khoảng 59 draw call
  (v8 ~49 + 10) khi hiện đủ mọi lớp, vẫn dưới ngân sách ~60/30.000
  tam giác; mức Nhẹ giữ 380 nhà, riêng tư vị trí giữ nguyên.
- `node tools/validate-landmarks.mjs`: đạt schema v2, đúng 10 cảnh
  báo nguồn trống. Kiểm tra `labels.json`: 443 nhãn đều có tên, tọa
  độ trong khung, 431 tên đường không trùng.
- `node --check` module script và `sw.js`: đạt.
- Harness Node (DOM/Three giả lập, dữ liệu thật, Service Worker giả
  lập) **28/28 PASS**: nạp 443 nhãn (431 đường + 12 khu vực), tầng
  nhãn đúng theo phóng xa/trung/gần, chọn nhãn không quá 10 ở mọi
  khoảng cách thử, tìm không dấu “tran hung dao”/“quach xuan ky”
  thấy đường và địa danh vẫn tìm được, không gọi OSRM; đăng ký SW
  chỉ trên HTTPS/localhost, thanh báo bản đệm hiện/ẩn đúng; SW đệm
  sẵn trang + dữ liệu + labels, ưu tiên mạng khi có mạng, mất mạng
  trả bản đệm và báo cho trang, bỏ qua OSRM không đệm.
- Chưa thử trên điện thoại/trình duyệt thật trong môi trường này:
  cảm giác nhãn khi kéo/phóng thật, đệm mạng yếu sau khi tắt mạng
  trên máy thật, FPS mức Nhẹ và ảnh/video — cần nghiệm thu trên live
  sau khi Lotus ghép/đẩy. Gói tiếp theo theo lộ trình: danh sách đã
  lưu + chia sẻ danh sách, lưu vị trí đỗ xe, chỉ đường nhiều điểm
  dừng; tuyến tham quan gợi ý chờ Quy chốt thứ tự/thời gian dừng.

## Cập nhật v10 (01/01/2027): đã lưu + đỗ xe + nhiều điểm dừng + giọng nói

Theo lộ trình tính năng du lịch tham khảo Google Maps/Vietmap (chỉ học
cách tổ chức tính năng, dữ liệu vẫn OSM/nguồn mở, không sao chép dữ
liệu/bản đồ của Google/Vietmap). Không sửa `data/landmarks.json`,
`data/services.json`, `data/labels.json`; không đụng nút Chụp ảnh của
Phong (Lotus ghép riêng trên live). Code mới trong khối
`[Du lịch v10]` + HTML/CSS cùng nhãn, 1 dòng gọi `planRowButtons()`
trong `tourRow()`, 1 dòng `planRefreshLang()` khi đổi ngôn ngữ,
1 dòng debug; giao diện song ngữ VI/EN theo ngôn ngữ thẻ.

### Danh sách đã lưu + chia sẻ danh sách

- Nút 🔖 trong menu cột icon trái mở bảng "Đã lưu & hành trình".
  Lưu/bỏ lưu địa danh, dịch vụ, tên đường/khu vực bằng nút ☆/★ trên
  dòng tìm kiếm/gần tôi và nút Lưu trên thẻ địa danh/dịch vụ; tối đa
  50 điểm, lưu `localStorage` khóa `dong-hoi-3d:saved:v1` chỉ trên máy.
- Mỗi điểm đã lưu: Bay tới, Chỉ đường (dùng lại OSRM/Google Maps v6),
  ＋ thêm điểm dừng, × xóa. Pin vàng trên bản đồ.
- Chia sẻ danh sách bằng link `#list=…` (Web Share API, dự phòng sao
  chép clipboard): chỉ chứa loại/id/tên/tọa độ điểm đã lưu, KHÔNG chứa
  vị trí người dùng hay chỗ đỗ. Mở link hiện danh sách được chia sẻ
  (pin tím), bay tới điểm đầu, có nút lưu toàn bộ vào danh sách của
  mình; chỉ nhận tọa độ trong khung lat 17.455–17.505,
  lon 106.590–106.660, tên cắt 80 ký tự, hiển thị bằng textContent.

### Lưu vị trí đỗ xe

- "Lưu chỗ đỗ (GPS)" xin vị trí khi bấm và lưu tọa độ GPS;
  "Lưu tâm bản đồ" lưu tâm khung hình hiện tại và ghi rõ không phải
  GPS. Chỉ lưu `localStorage` khóa `dong-hoi-3d:parking:v1` trên máy,
  không gửi máy chủ, không vào link chia sẻ.
- Hiện pin xanh, nút "Chỉ đường về xe" dùng lại khối chỉ đường v6,
  nút xóa chỗ đỗ. Đây là ngoại lệ lưu vị trí duy nhất và chỉ khi
  người dùng chủ động bấm lưu; định vị thường vẫn không lưu/không gửi.

### Chỉ đường nhiều điểm dừng

- Thêm tối đa 5 điểm dừng (nút ＋ ở tìm kiếm/gần tôi/đã lưu/thẻ),
  chống trùng, xóa từng điểm hoặc xóa hết; pin cam theo thứ tự.
- Bấm "Chỉ đường qua các điểm" mới gọi OSRM công khai một tuyến qua
  các điểm theo thứ tự (đi bộ `foot`/xe máy `driving`): có GPS thì
  điểm đầu là vị trí người dùng, chưa có GPS thì thử xin vị trí lúc
  bấm, từ chối vẫn tính từ điểm dừng đầu. Bảng ghi rõ tọa độ gửi tới
  OSRM khi bấm. Tổng khoảng cách + thời gian ước tính (đi bộ
  ~5 km/giờ, xe máy ~25 km/giờ, ghi "ước tính").
- Nút Google Maps nhiều điểm (origin/destination/waypoints). OSRM
  lỗi/mất mạng/quá hạn 8 giây: tuyến thẳng qua các điểm, tổng khoảng
  cách chim bay từng chặng, ghi rõ "tuyến thẳng ước tính".

### Tìm kiếm giọng nói tiếng Việt

- Nút 🎤 cạnh ô tìm kiếm dùng `SpeechRecognition`/
  `webkitSpeechRecognition` của trình duyệt, `lang='vi-VN'`; nghe được
  thì điền vào ô tìm kiếm và tìm ngay (không dấu vẫn khớp).
- Trình duyệt không hỗ trợ/nghe lỗi: báo rõ và quay về gõ tay.
  Trang không lưu/gửi bản ghi; giao diện ghi chú trình duyệt/nhà cung
  cấp của nó có thể xử lý âm thanh.

### Ngân sách, ghép và test v10

- Pin đã lưu/chia sẻ/điểm dừng/chỗ đỗ gộp một lớp Points dùng lại:
  cộng tối đa 1 draw call; tuyến nhiều điểm dùng lại dải tuyến v6
  (1 draw call + 2 mốc như chỉ đường đơn). Mức Nhẹ giữ 380 nhà,
  không thư viện mới.
- Tăng phiên bản đệm mạng yếu lên `v10-1` ở cả `DH3D_CACHE_VERSION`
  (index.html) và `CACHE_VERSION` (sw.js) — ghi chú ghép cho Lotus:
  giữ hai giá trị khớp nhau mỗi gói.
- `node tools/validate-landmarks.mjs`: đạt schema v2, đúng 10 cảnh
  báo nguồn trống; SHA-256 `landmarks.json`/`services.json`/
  `labels.json` không đổi so với v9.
- `node --check` module script và `sw.js`: đạt.
- Harness Node (DOM/Three/Geolocation/fetch giả lập, dữ liệu thật)
  **28/28 PASS**: lưu địa danh + dịch vụ + đường và lưu trữ trên máy,
  bỏ lưu, link chia sẻ đi/về đúng 3 điểm và không chứa tọa độ
  GPS/chỗ đỗ, mở link hiện danh sách chia sẻ, link ngoài khung bị từ
  chối; đỗ xe tâm bản đồ ghi rõ nguồn, chỉ đường về xe, xóa, lưu GPS;
  5 điểm dừng + chống trùng/chặn điểm thứ 6, URL OSRM đúng thứ tự
  GPS → 5 điểm, tổng khoảng cách/thời gian, link Google Maps có
  waypoints, OSRM lỗi ra tuyến thẳng ước tính, xe máy dùng profile
  driving; giọng nói không hỗ trợ quay về gõ tay, giả lập nhận dạng
  vi-VN điền đúng ô tìm kiếm; pin gộp tối đa 1 draw call.
- Chưa thử trên điện thoại/trình duyệt thật trong môi trường này:
  cảm giác bảng 🔖 trên màn hình hẹp, giọng nói tiếng Việt thật
  (phụ thuộc trình duyệt), GPS đỗ xe và FPS mức Nhẹ — cần nghiệm thu
  trên live sau khi Lotus ghép/đẩy. Tuyến tham quan gợi ý vẫn chờ Quy
  chốt thứ tự điểm/thời gian dừng.


## Cập nhật v10-2 (01/01/2027): tìm kiếm trên khối tiêu đề + UI gọn

Theo chỉ đạo của Quy ("Chuyển nút tìm kiếm lên khối Đồng Hới 3D",
"nhanh, tiện lợi, nhưng đơn giản"; Lotus đã sửa trực tiếp trên live
commit `5add6ff0`) và báo cáo giao diện điện thoại của Lotus (menu
trái to che bản đồ/nhãn sông, icon thiếu nhãn, pin trung tâm chồng
nhau). Bản làm việc đồng bộ để các gói sau không hồi quy; không sửa
dữ liệu địa danh/dịch vụ/nhãn, không đụng nút Chụp ảnh của Phong,
giữ kéo một ngón di chuyển, định vị/chỉ đường và nội dung địa danh.

- **Tìm kiếm**: nút 🔍 tròn 44px màu nổi nằm trong khối tiêu đề
  Đồng Hới 3D, một chạm mở bảng tìm kiếm (giữ nguyên tìm không dấu
  + giọng nói 🎤), đã bỏ khỏi cột menu trái.
- **Menu trái gọn**: nút 48×44px (vùng chạm vẫn ~44px), icon + nhãn
  ngắn (Bay/Đi bộ/Nhẹ/Thắp đèn/Đèn/Vị trí/Gần tôi/Dịch vụ/Đã lưu/
  Về đầu/Giúp), số đèn/đã lưu thành huy hiệu góc nút, nền bán trong
  suốt, la bàn 40px, cột cuộn được khi màn thấp. Màn hẹp ≤560px mặc
  định thu gọn (chỉ còn khối tiêu đề + nút ☰ Menu), bấm để hiện;
  `aria-expanded` cập nhật theo trạng thái.
- **Chống chồng pin/nhãn** (ưu tiên: địa danh đang mở > đã thắp >
  thứ tự; địa danh > dịch vụ/đường): pin số chồng nhau trên màn
  hình thì pin ưu tiên thấp thu nhỏ còn 62% (không biến mất, vùng
  chạm 44px giữ nguyên); nhãn tên địa danh chống chồng chặt hơn,
  màn hẹp tối đa 4 nhãn tên (màn rộng 7); nhãn địa lý Sông Nhật
  Lệ/Biển Nhật Lệ/Bảo Ninh/Đồng Hới nhường nhãn địa danh và nhau;
  pin dịch vụ co theo mức phóng (xa nhỏ + mờ hơn, gần to lại);
  nhãn đường nhường cả pin số địa danh, màn hẹp tối đa 6 nhãn
  đường (màn rộng 10). Code trong khối `[UI gọn]`/ghi chú cùng nhãn
  để Lotus ghép với đồ họa của Phong.
- Tăng phiên bản đệm mạng yếu lên `v10-2` ở cả `DH3D_CACHE_VERSION`
  (index.html) và `CACHE_VERSION` (sw.js).
- Test v10-2: `node tools/validate-landmarks.mjs` đạt schema v2
  (đúng 10 cảnh báo nguồn trống); `node --check` module script và
  `sw.js` đạt; harness UI 32/32 PASS (nút tìm kiếm trong khối tiêu
  đề, không còn trong menu trái, 44px, một chạm mở tìm kiếm, giữ
  giọng nói; nhãn menu đủ; nút 48×44px bán trong suốt cuộn được;
  màn 390px mặc định thu gọn, màn rộng hiện; giới hạn nhãn tên/
  đường màn hẹp 4/6 so với màn rộng 7/10; pin chồng thu nhỏ không
  ẩn; nhãn địa lý/đường nhường địa danh; pin dịch vụ co theo zoom;
  phiên bản đệm khớp `v10-2`). Chưa thử cảm giác thật trên điện
  thoại trong môi trường này — cần nghiệm thu trên live sau khi
  Lotus ghép/đẩy, nhất là cụm pin trung tâm và menu khi mở.


## Cập nhật v10-3 (01/01/2027): khối tiêu đề tìm kiếm + phương tiện

Theo chỉ đạo bổ sung của Quy cho khối tiêu đề Đồng Hới 3D (Lotus đã
sửa trực tiếp trong bản ghép đang chờ đẩy live; bản làm việc đồng bộ
để các gói sau giữ nguyên, không hồi quy):

- **Khối tiêu đề**: bỏ dòng chữ nhỏ dưới tên "Đồng Hới 3D", thay bằng
  ô nhập "Tìm kiếm", ô chọn phương tiện Đi bộ/Xe máy/Ô tô và nút 🔍
  tròn 44px. Gõ ở ô trên cùng đồng bộ hai chiều với ô trong bảng tìm
  kiếm, mở kết quả ngay mà không cướp tiêu điểm; Enter hoặc 🔍 mở
  bảng; tìm không dấu VI/EN như cũ, giọng nói 🎤 trong bảng vẫn giữ
  và điền cả hai ô. Tìm kiếm không nằm ở cột menu trái; menu gọn,
  kéo một ngón, lớp dịch vụ và nội dung địa danh giữ nguyên.
- **Phương tiện đồng bộ hai chiều** giữa khối tiêu đề, bảng chỉ đường
  đơn và chỉ đường nhiều điểm dừng (thêm nút Ô tô ở cả hai bảng);
  lựa chọn lưu `localStorage` trên máy
  (`dong-hoi-3d:transport:v1`), mở lại trang giữ nguyên.
- **Ô tô**: OSRM profile `driving` (như xe máy), Google Maps
  `travelmode=driving`; đi bộ dùng profile `foot` /
  `travelmode=walking`. Thời gian tự ước tính và ghi rõ "ước tính":
  đi bộ ~5 km/giờ, xe máy ~25 km/giờ, ô tô ~38 km/giờ. Riêng tư giữ
  nguyên: tọa độ chỉ gửi OSRM khi bấm Chỉ đường.
- Tăng phiên bản đệm mạng yếu lên `v10-3` ở cả `DH3D_CACHE_VERSION`
  (index.html) và `CACHE_VERSION` (sw.js) — giữ khớp khi ghép.
- Test v10-3: `node tools/validate-landmarks.mjs` đạt schema v2
  (đúng 10 cảnh báo nguồn trống); `node --check` module script và
  `sw.js` đạt; harness Node (DOM/Three/Geolocation/fetch giả lập, dữ
  liệu thật) **27/27 PASS**: không còn dòng chữ nhỏ, ô nhập
  "Tìm kiếm" + 3 phương tiện trong khối tiêu đề, tìm kiếm không ở
  menu trái; gõ "me suot"/Enter "quang binh" ở ô trên cùng tìm đúng
  địa danh không dấu, mở bảng kết quả, không cướp tiêu điểm; khôi
  phục ô tô đã lưu vào cả ba nơi; đổi phương tiện ở khối tiêu đề /
  bảng chỉ đường / nhiều điểm dừng đồng bộ hai chiều và lưu lại;
  ô tô profile driving + tốc độ ước tính 38 km/giờ, Google Maps
  driving (đi bộ: foot/walking, 5 km/giờ; xe máy 25 km/giờ); chỉ
  đường đơn và nhiều điểm dừng bằng ô tô gọi OSRM driving, thông tin
  tuyến ghi "Ô tô … (ước tính)". Chưa thử cảm giác khối tiêu đề trên
  điện thoại thật trong môi trường này — cần nghiệm thu trên live
  sau khi Lotus ghép/đẩy, nhất là bề ngang ô nhập + ô chọn phương
  tiện trên màn hẹp.

## Cập nhật v10-4 (01/01/2027): sửa P1 audit + tách module mở rộng

Theo audit 01/01/2027 (đóng băng tính năng mới, sửa lõi trước) và yêu
cầu code dễ mở rộng, không vá tính năng vào `index.html` nguyên khối.
Không sửa dữ liệu địa danh/dịch vụ/nhãn, không đụng đồ họa/panel
redesign của Phong, giữ khối tiêu đề tìm kiếm + phương tiện, menu gọn,
kéo một ngón, riêng tư vị trí.

- **Tìm đường gộp trùng**: kết quả đường/khu vực trùng tên gộp thành
  một dòng đại diện (khớp đúng tên > gần tâm nhìn > đoạn dài), ghi
  "gộp N đoạn"; "Đường Trần Hưng Đạo"/"Trần Hưng Đạo" là một, ngõ giữ
  riêng. Ưu tiên rõ: địa danh > dịch vụ > đường/khu vực.
- **Nút Dịch vụ mở danh sách dịch vụ**: tab Dịch vụ riêng trong bảng
  (Tìm kiếm / Gần tôi / Dịch vụ), hiện ngay điểm có tên theo nhóm đang
  bật + chip lọc, không ép bật GPS; có GPS thì kèm khoảng cách và sắp
  gần trước. Gần tôi vẫn là tab riêng.
- **Bàn phím**: đang gõ trong input/select/textarea/contentEditable
  thì WASD/mũi tên không lái bản đồ; mất focus/ẩn tab xóa phím kẹt.
- **Auto-quality theo FPS**: đo FPS thật cửa sổ 2 giây (bỏ 3 giây đầu
  tải); FPS <24 bền 3 cửa sổ thì giảm dần mức (DPR/nhà/cây/nhãn),
  dưới Nhẹ có mức tự giảm 240 nhà/DPR 0,75/4 nhãn; FPS >50 bền 5 cửa
  sổ tăng lại tối đa tới mức người dùng chọn tay, không vượt trần.
  Nút chất lượng hiện mức hiện tại, dấu ↓ khi đang tự giảm.
- **Tách module từng bước** (`js/`, xem `docs/ARCHITECTURE.md`):
  `config` (cấu hình trung tâm), `search-core`, `routing-core` (tuyến
  đơn + nhiều điểm dùng chung), `quality`, `controls-core`,
  `panel-manager` (panel chính loại trừ nhau; thẻ chi tiết mở kèm),
  `model-registry` (validator + cảnh cùng dùng, type lạ về generic),
  `storage`. Thêm địa danh/vùng/dịch vụ chủ yếu bằng dữ liệu; thêm
  panel = đăng ký với panel manager; thêm model = một dòng registry +
  một nhánh dựng hình. Phần còn trong `index.html` và thứ tự tách
  tiếp ghi trong `docs/ARCHITECTURE.md`.
- **Test/CI trong gói**: `tests/p1.test.mjs` (logic thuần + dữ liệu
  thật), `package.json`, `.github/workflows/ci.yml` chạy validator +
  test. Chạy tay: `node tools/validate-landmarks.mjs` và
  `node --test "tests/*.test.mjs"` (hoặc `npm test`).
- Tăng phiên bản đệm lên `v10-4` (`js/config.mjs` + `sw.js` khớp
  nhau, test kiểm tra); `sw.js` precache thêm `js/*.mjs` để mạng yếu
  vẫn mở được.
- Test v10-4: validator đạt schema v2 (đúng 10 cảnh báo nguồn trống);
  `node --check` module script trích từ index.html, `sw.js`, `js/*.mjs`
  đạt; test gói **10/10 PASS** (gộp Trần Hưng Đạo 3→2 dòng trên dữ
  liệu thật, ưu tiên địa danh>dịch vụ>đường, danh sách dịch vụ theo
  nhóm không GPS, chặn WASD khi gõ, auto-quality giảm/tăng không vượt
  trần chọn tay, panel manager, model registry khớp dữ liệu, routing
  core, phiên bản đệm/precache khớp). SHA-256 `data/*.json` không đổi
  so với v12. Chưa đo FPS/cảm ứng điện thoại thật trong môi trường
  này — auto-quality và tab Dịch vụ cần nghiệm thu trên live sau khi
  Lotus ghép/đẩy.
