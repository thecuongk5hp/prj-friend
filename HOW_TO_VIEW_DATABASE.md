# Cách xem dữ liệu tài khoản đã đăng ký

## Thông tin Database:
- Database: `social_app`
- Host: `localhost:3306`
- Username: `root`
- Password: (trống)
- Table: `users`

## Cách 1: Sử dụng MySQL Command Line

1. Mở Command Prompt hoặc Terminal
2. Kết nối MySQL:
```bash
mysql -u root -p
```
(Nhấn Enter nếu không có password)

3. Chọn database:
```sql
USE social_app;
```

4. Xem tất cả users:
```sql
SELECT * FROM users;
```

5. Xem thông tin cụ thể (không hiển thị password):
```sql
SELECT id, username, phone, fullname, email, avatar, online, createdAt FROM users;
```

## Cách 2: Sử dụng MySQL Workbench hoặc phpMyAdmin

1. Mở MySQL Workbench hoặc phpMyAdmin
2. Kết nối với:
   - Host: localhost
   - Port: 3306
   - Username: root
   - Password: (để trống)

3. Chọn database `social_app`
4. Chọn table `users`
5. Click "Browse Data" để xem tất cả records

## Cách 3: Sử dụng Terminal/Command Line trực tiếp

```bash
mysql -u root -e "USE social_app; SELECT id, username, phone, fullname, email, online, createdAt FROM users;"
```

## Lưu ý:
- Password được mã hóa bằng BCrypt, không thể xem được password gốc
- Nếu muốn test đăng nhập, dùng email/phone và password đã đăng ký
