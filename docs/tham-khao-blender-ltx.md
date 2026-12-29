# Tham khảo: Blender blockout → LTX Layout to Render

Nguồn Quy gửi 29/12/2026:
https://github.com/amirmushichge/blender-ltx-layout-to-render
(repo công khai, giấy phép MIT cho code; mô hình LTX có giấy phép riêng)

## Cách hoạt động

1. Dựng cảnh khối xám đơn giản trong Blender, đúng tỉ lệ thật, đặt chuyển
   động camera (24 fps, số khung 8n+1; 121 khung = 5 giây).
2. Render video xám + khung hình đầu.
3. Vẽ lại khung đầu thành ảnh phong cách hoàn chỉnh, giữ nguyên bố cục/cạnh.
4. LTX-2.5 Layout to Render (qua Comfy Cloud) biến cả video xám thành
   cảnh hoàn chỉnh theo ảnh phong cách, giữ camera và hình khối.
   Đầu ra 2048×1152.

## Cần có

- Blender 4.2+, ffmpeg, Python 3.9+.
- Khóa Comfy Cloud (chạy LTX, khoảng 2–5 phút cho shot 5 giây, có phí).
- Khóa Gemini (Nano Banana) hoặc mô hình sửa ảnh khác cho ảnh phong cách.

## Dùng vào Đồng Hới 3D thế nào

- KHÔNG thay bản đồ tương tác: khách vẫn đi lại trong bản 3D trên trình duyệt.
- Dùng cho nội dung Facebook: clip bay dọc bờ kè sông Nhật Lệ, qua cầu,
  tới tượng mẹ Suốt/biển Nhật Lệ với phong cách đẹp trước khi dựng chi tiết.
- Dùng để thử nhanh nhiều phong cách hình ảnh cho cùng một góc máy,
  chọn phong cách rồi mới đầu tư dựng mô hình/texture thật.
- Tránh chữ/logo trong ảnh phong cách (dễ trôi, nhòe khi chuyển động);
  lấp nền trời trong blockout để tránh vệt ngang.

## Trạng thái kiểm tra tại Lotus (29/12/2026)

- ffmpeg và Python 3.12 có sẵn; Blender chưa cài; chưa có khóa
  Comfy Cloud/Gemini trong môi trường làm việc.
- Chưa chạy thử; cần Quy duyệt chi phí Comfy Cloud trước khi thử shot đầu.
