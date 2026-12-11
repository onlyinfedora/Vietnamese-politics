# Triết học và đời sống

Trang tự học về triết học và chính trị. Các bài đọc nối những câu hỏi về lập luận, tri thức và đạo đức với đời sống; các chuyên đề tìm hiểu hệ thống chính trị, Hiến pháp và kinh tế Việt Nam. Trang chủ hiển thị một danh ngôn mỗi ngày. Nội dung trên web không thay thế chương trình đào tạo chính thức.

Kho bài giảng gồm 30 bài trong năm chặng, có câu hỏi ôn tập, phần đọc chuyên sâu và ghi chú riêng. Sơ đồ rộng có thể cuộn ngang bằng chuột, cảm ứng hoặc phím mũi tên khi đặt tiêu điểm vào khung sơ đồ.

Mục **Bài đọc** có tám bài mở rộng về lập luận, tri thức, đạo đức, Plato, nguyên lý đầu tiên, trí tuệ nhân tạo và chính sách công. Có thể mở từ trang chủ, thanh điều hướng hoặc ô tìm kiếm.

## Chạy trang

```bash
python3 -m http.server 8080
```

Mở `http://localhost:8080`. Đăng nhập cần kết nối mạng và trang phải chạy qua máy chủ nội bộ hoặc HTTPS, không mở bằng `file://`. Nếu đưa trang lên một tên miền khác, thêm tên miền đó vào mục Authorized domains của Firebase Authentication.

## Tài khoản và ghi chú

Dự án dùng Firebase Authentication của `chinhtri-triethoc` với phương thức Email/Password. Ghi chú trong từng bài học được lưu trên trình duyệt và đồng bộ riêng theo tài khoản khi đã đăng nhập. Khi không kết nối, thay đổi được giữ trên trình duyệt và gửi lại khi có kết nối.

Hồ sơ hiển thị, tiến độ, kết quả luyện tập, nhật ký và lập luận chỉ lưu trên trình duyệt. Dữ liệu của khách và của từng tài khoản được lưu tách biệt; ghi chú cũ của khách không tự chuyển sang tài khoản.

## Quy tắc bảo vệ ghi chú

Trong Firebase Console của dự án `chinhtri-triethoc`, mở **Realtime Database**, chọn cơ sở dữ liệu ở khu vực Singapore, vào **Rules**, dán nội dung `database.rules.json` rồi chọn **Publish**. Quy tắc chỉ cho phép tài khoản đã đăng nhập đọc và sửa ghi chú của chính mình.

Việc thay toàn bộ Rules sẽ làm các đường dẫn cũ khác không còn truy cập được theo quy tắc này. Nếu cơ sở dữ liệu còn phục vụ ứng dụng khác, hãy sao lưu và kết hợp các quy tắc cần thiết thay vì ghi đè.
