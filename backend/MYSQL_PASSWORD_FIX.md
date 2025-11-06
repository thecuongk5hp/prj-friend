# Hướng dẫn sửa lỗi MySQL Authentication

## Lỗi: Access denied for user 'root'@'localhost' (using password: NO)

Lỗi này xảy ra vì MySQL yêu cầu password nhưng trong `application.properties` password đang để trống.

## Giải pháp:

### Cách 1: Thêm password vào application.properties (Nếu MySQL có password)

1. Mở file `backend/src/main/resources/application.properties`
2. Tìm dòng:
   ```
   spring.datasource.password=
   ```
3. Thêm password của bạn:
   ```
   spring.datasource.password=your_password_here
   ```
   Ví dụ:
   ```
   spring.datasource.password=123456
   ```

### Cách 2: Thiết lập MySQL không cần password (Nếu muốn dùng không password)

#### Trên Windows:

1. Mở Command Prompt với quyền Administrator
2. Chạy MySQL:
```bash
mysql -u root -p
```
(Nhập password hiện tại nếu có)

3. Chạy lệnh SQL:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY '';
FLUSH PRIVILEGES;
```

#### Trên Linux/Mac:

1. Mở Terminal
2. Chạy MySQL:
```bash
sudo mysql -u root
```
hoặc
```bash
mysql -u root -p
```

3. Chạy lệnh SQL:
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY '';
FLUSH PRIVILEGES;
```

### Cách 3: Tạo user mới không có password

1. Kết nối MySQL với quyền root:
```bash
mysql -u root -p
```

2. Tạo user mới:
```sql
CREATE USER 'appuser'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON social_app.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
```

3. Cập nhật `application.properties`:
```properties
spring.datasource.username=appuser
spring.datasource.password=
```

## Kiểm tra kết nối MySQL:

### Test kết nối không password:
```bash
mysql -u root
```

### Test kết nối có password:
```bash
mysql -u root -p
```

## Sau khi sửa:

1. Khởi động lại backend Spring Boot
2. Kiểm tra console log để xem có kết nối được không

## Lưu ý bảo mật:

- Không nên dùng password trống trong môi trường production
- Nên sử dụng file `application-local.properties` hoặc biến môi trường để bảo vệ password
