# TÀI KHOẢN TEST ĐÃ ĐƯỢC TẠO TỰ ĐỘNG

## Thông tin đăng nhập test:

```
Email/Username: test@gmail.com
Phone:         0123456789
Password:      123456
Fullname:      Test User
```

## Cách đăng nhập:

### Trên ứng dụng React Native:
1. Mở trang đăng nhập
2. Nhập một trong các thông tin sau:
   - **Email/Phone**: `test@gmail.com` hoặc `0123456789`
   - **Password**: `123456`
3. Nhấn đăng nhập

## Tài khoản được tạo tự động:

Khi backend Spring Boot khởi động lần đầu, component `DataInitializer` sẽ tự động tạo tài khoản test nếu chưa tồn tại.

## Tạo tài khoản test thủ công (nếu cần):

### Cách 1: Chạy SQL script
```bash
mysql -u root -p < backend/src/main/resources/database/create_test_user.sql
```

### Cách 2: Sử dụng MySQL Command Line
```bash
mysql -u root -p
```

Sau đó chạy:
```sql
USE social_app;
INSERT INTO users (username, phone, password, fullname, email, online, created_at, updated_at)
VALUES (
    'test@gmail.com',
    '0123456789',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'Test User',
    'test@gmail.com',
    false,
    NOW(),
    NOW()
);
```

## Kiểm tra tài khoản đã được tạo:

```sql
USE social_app;
SELECT id, username, phone, fullname, email, online, created_at 
FROM users 
WHERE email = 'test@gmail.com' OR phone = '0123456789';
```

## Lưu ý:

- Password được mã hóa bằng BCrypt
- Tài khoản test chỉ được tạo tự động một lần khi backend khởi động
- Nếu muốn reset, xóa tài khoản trong database và khởi động lại backend
