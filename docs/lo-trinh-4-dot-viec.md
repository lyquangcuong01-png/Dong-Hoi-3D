# Đồng Hới 3D — gói khởi động tiết kiệm token

Soạn 29/12/2026, đi kèm đề cương khu lõi ven sông Nhật Lệ. Gói này không
quyết thay Quy khu lõi, mục đích hay tên dự án; nó chỉ chuẩn bị sẵn cách
chia việc để khi Quy chốt là bắt tay làm ngay, không tốn token bàn lại từ đầu.

## Nguyên tắc chia việc (theo đúng lo ngại tốn token của Quy)

- Việc viết code nặng giao cho công cụ ngoài qua GitHub (Antigravity cho
  đợt code lớn theo repo, Gemini cho script rời, Claude cho rà soát/sửa nhỏ).
- Lotus không đọc toàn bộ code mỗi lần: chỉ đọc README ngắn của đợt việc,
  nhật ký chạy thử và một ảnh chụp tổng hợp; chỉ mở đúng đoạn code khi có lỗi.
- Mỗi đợt việc là một nhiệm vụ đóng gói: đầu vào rõ, đầu ra kiểm chứng được,
  tiêu chí đạt ghi sẵn. Không giao việc kiểu "làm cho đẹp hơn" không tiêu chí.
- Nội dung sổ tay tách khỏi code trong `landmarks.json` (song ngữ, ghi nguồn),
  thêm bài mới không sửa code.

## Bốn đợt việc đầu tiên (làm theo thứ tự, xong đợt nào kiểm chứng đợt đó)

1. **Khung cảnh trống chạy được** — trang web 3D mở trên điện thoại, mặt đất
   phẳng + sông Nhật Lệ vẽ theo dữ liệu mở, bay/đi bộ được, 3 mức chất lượng.
   Đạt khi: điện thoại đời mới chạy mượt mức Nhẹ, tải đầu dưới ~10 giây.
2. **Đường và nhà mẫu** — đường ven sông từ OpenStreetMap, nhà dân đặt đúng
   vị trí nhưng mặt tiền theo mẫu vùng (InstancedMesh, chia chunk, LOD).
   Đạt khi: đi xe máy dọc bờ kè không giật, ghi nguồn OSM/ODbL trong trang.
3. **Mười địa danh khu lõi** — dựng đơn giản 10 điểm trong đề cương, chạm vào
   mở thẻ song ngữ từ `landmarks.json`, đóng dấu sổ thông hành.
   Đạt khi: đủ 10 thẻ, chữ Việt đúng dấu, mỗi thẻ có nguồn.
4. **Chụp ảnh trong bản đồ + ngày/đêm cơ bản.**
   Đạt khi: chụp và tải được ảnh, chuyển ngày/đêm không lỗi.

## Mẫu giao việc cho công cụ ngoài (copy nguyên khối, điền chỗ trống)

```text
Nhiệm vụ: <tên đợt việc>
Đầu vào: repo <link>, file dữ liệu <...>, phạm vi khu lõi 2×2 km ven sông Nhật Lệ.
Đầu ra bắt buộc: code chạy được + README ngắn (cách chạy, đã kiểm chứng gì)
+ 1 ảnh chụp màn hình tổng hợp.
Tiêu chí đạt: <chép từ danh sách trên>.
Không làm: không mở rộng ngoài khu lõi, không thêm tính năng ngoài nhiệm vụ,
không chép mặt tiền nhà thật, ghi nguồn mọi dữ liệu mở đã dùng.
```

## Việc chỉ Quy quyết (đã ghi trong đề cương)

Khu lõi giai đoạn 1, mục đích chính (du lịch / dạy học / Facebook / làm chơi),
và tên dự án. Chốt xong ba điều này là gửi đợt việc 1 đi được ngay.
