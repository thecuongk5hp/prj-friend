# HƯỚNG DẪN SỬA LỖI MYSQL PASSWORD

## Lỗi hiện tại:
"Access denied for user 'root'@'localhost' (using password: NO)"

## GIẢI PHÁP:

### BƯỚC 1: Kiểm tra MySQL password của bạn

Mở Command Prompt và thử kết nối MySQL:

**Nếu MySQL KHÔNG CÓ password:**
```bash
mysql -u root
```

**Nếu MySQL CÓ password:**
```bash
mysql -u root -p
```
(Sau đó nhập password của bạn)

### BƯỚC 2: Chọn một trong các cách sau:

---

## CÁCH 1: Thêm password vào application.properties (KHUYẾN NGHỊ)

1. Mở file: `backend/src/main/resources/application.properties`

2. Tìm dòng:
   ```
   spring.datasource.password=
   ```

3. Thay bằng password của bạn, ví dụ:
   ```
   spring.datasource.password=123456
   ```
   hoặc
   ```
   spring.datasource.password=your_password_here
   ```

4. Lưu file và khởi động lại backend

---

## CÁCH 2: Thiết lập MySQL không cần password (chỉ dùng cho development)

1. Mở Command Prompt hoặc MySQL Workbench

2. Kết nối MySQL (nhập password nếu có):
   ```bash
   mysql -u root -p
   ```

3. Chạy các lệnh SQL sau:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY '';
   FLUSH PRIVILEGES;
   ```

4. Kiểm tra lại:
   ```bash
   mysql -u root
   ```
   (Nếu kết nối được mà không cần password = thành công)

5. Giữ nguyên `application.properties` với `spring.datasource.password=`

---

## CÁCH 3: Tạo user mới không có password

1. Kết nối MySQL:
   ```bash
   mysql -u root -p
   ```

2. Chạy các lệnh SQL:
   ```sql
   CREATE USER 'appuser'@'localhost' IDENTIFIED BY '';
   GRANT ALL PRIVILEGES ON social_app.* TO 'appuser'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. Cập nhật `application.properties`:
   ```
   spring.datasource.username=appuser
   spring.datasource.password=
   ```

---

## KIỂM TRA SAU KHI SỬA:

1. Khởi động lại backend Spring Boot
2. Kiểm tra console log - không còn lỗi "Access denied"
3. Nếu thành công, bạn sẽ thấy:
   ```
   HikariPool-1 - Start completed
   ```

---

## LƯU Ý:

- **Development**: Có thể dùng password trống
- **Production**: LUÔN dùng password mạnh
- Password trong `application.properties` sẽ được mã hóa khi commit code (nên dùng biến môi trường hoặc file riêng)

---

## NẾU VẪN LỖI:

Gửi lại error log và cho biết:
1. Bạn đã thử cách nào?
2. MySQL của bạn có password không?
3. Bạn có thể kết nối MySQL bằng command line không?
