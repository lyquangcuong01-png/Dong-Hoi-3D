# Luật làm việc chung — Đồng Hới 3D

Mọi công cụ code (Claude, Gemini, Antigravity, Lotus) đọc file này trước khi sửa.

## Phạm vi hiện tại

Giai đoạn 1: khu lõi ven sông Nhật Lệ (~2×2 km), phường Đồng Hới, Quảng Trị.
Mục đích chính du lịch, phụ nội dung Facebook. Tên "Đồng Hới 3D" là tên tạm.

## Quy tắc kỹ thuật

- Ưu tiên điện thoại: chunk + LOD + InstancedMesh cho nhà/cây/thuyền/người.
- 3 mức chất lượng Nhẹ/Cân bằng/Cao; điện thoại mặc định Nhẹ.
- Khuôn tái sử dụng: thêm nhà/cây/thuyền bằng cấu hình, không viết code riêng
  cho từng vật. Thêm địa danh bằng dữ liệu trong `data/`, không sửa code.
- Dữ liệu địa lý từ nguồn mở, ghi nguồn trong trang và trong file dữ liệu.
- Không đưa khóa API, mật khẩu, dữ liệu cá nhân vào repo.
- File nặng (video render, ảnh gốc lớn) không đẩy vào repo.

## Quy tắc nội dung

- Tiếng Việt đúng dấu; song ngữ Việt/Anh cho thẻ địa danh.
- Mỗi bài nội dung ghi nguồn. Chưa chắc thì ghi "chưa kiểm chứng".
- Nhà dân theo mẫu vùng, không sao chép mặt tiền nhà thật.
- Chỉ dựng chi tiết nơi công cộng; tránh khu vực nhạy cảm.

## Bàn giao

- Mỗi lần đẩy code kèm tóm tắt ngắn: sửa gì, kiểm tra bằng cách nào,
  còn lỗi gì đã biết.
- Lotus kéo code về chạy, kiểm tra hình trên khổ điện thoại, ghi lỗi thành
  issue. Sửa lớn qua issue, sửa nhỏ Lotus tự vá và báo lại.
