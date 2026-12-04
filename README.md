# BÀI 03: XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

**Sinh viên:** Huỳnh Thanh Tùng

## 1. Giới thiệu

Ứng dụng Node.js sử dụng Express để giám sát truy cập. Website có các trang `/`, `/news`, `/admin`, `/stats`; ghi nhật ký yêu cầu HTTP, đếm số lượng yêu cầu và kiểm soát truy cập trang quản trị bằng mã truy cập giả lập.

## 2. Công nghệ

- Node.js, Express
- EJS Template Engine
- express-session để lưu trạng thái đăng nhập
- Middleware ghi log, đếm request, kiểm soát quyền và xử lý lỗi

## 3. Cài đặt và chạy localhost

Mở Terminal tại thư mục Bt03 và chạy:

```bash
npm install
npm start
```

Truy cập: http://localhost:3000

## 4. Các chức năng và cách kiểm tra

- Trang chủ: `http://localhost:3000/` (HTTP 200).
- Tin tức: `http://localhost:3000/news` (HTTP 200).
- Quản trị: `http://localhost:3000/admin`. Khi chưa đăng nhập, server trả HTTP 403 và hiển thị trang từ chối truy cập.
- Đăng nhập quản trị: `http://localhost:3000/admin/login`. Mã demo: `123456`.
- Thống kê: `http://localhost:3000/stats`, hiển thị số lượng request server đã nhận.
- Trang không tồn tại: thử `http://localhost:3000/abc` để kiểm tra HTTP 404.
- HTTP 500: middleware xử lý lỗi chung được khai báo trong `app.js`.

Mỗi yêu cầu được ghi ra Terminal với thời gian, phương thức HTTP và đường dẫn. Bộ đếm request được lưu trong bộ nhớ và đặt lại khi server khởi động lại.

**Lưu ý bảo mật:** Mã `123456` chỉ dùng minh họa theo yêu cầu bài tập, không sử dụng cho hệ thống thật. Khi triển khai thật cần cấu hình `SESSION_SECRET` riêng và dùng HTTPS.

## 5. Triển khai trên hosting miễn phí

Có thể triển khai bằng Render:

1. Đẩy mã nguồn Bt03 lên GitHub.
2. Tạo Web Service mới trên Render và kết nối repository.
3. Build Command: `npm install`.
4. Start Command: `npm start`.
5. Sau khi triển khai thành công, mở URL Render cấp và kiểm tra các trang.
6. Xem mục Logs trên Render để quan sát nhật ký truy cập.

Thiết lập biến môi trường `SESSION_SECRET` trên Render bằng một chuỗi bí mật riêng. Lưu ý dịch vụ miễn phí có thể ngủ khi không sử dụng.

## 6. Ảnh minh chứng

### Ảnh 1: Trang chủ
![Trang chủ](images/trangchu.png)

### Ảnh 2: Trang tin tức
![Trang tin tức](images/tintuc.png)

### Ảnh 3: Trang quản trị
![Trang quản trị](images/quantri.png)

### Ảnh 4: Thống kê truy cập
![Thống kê](images/thongke.png)

### Ảnh 5: Terminal hiển thị log
![Terminal](images/terminal.png)

## 7. Link triển khai

- Localhost: http://localhost:3000
- Hosting: cập nhật URL sau khi triển khai thành công.