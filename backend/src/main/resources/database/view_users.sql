-- Script kiểm tra user đã được lưu vào database
-- Chạy script này trong SQL Console của IntelliJ sau khi đăng ký

USE social_app;

-- 1. Xem tất cả users
SELECT 
    id,
    username,
    phone,
    fullname,
    email,
    online,
    created_at,
    updated_at
FROM users 
ORDER BY created_at DESC;

-- 2. Xem user mới nhất
SELECT * FROM users 
ORDER BY created_at DESC 
LIMIT 1;

-- 3. Đếm tổng số users
SELECT COUNT(*) AS total_users FROM users;

-- 4. Xem user theo email cụ thể (thay EMAIL_HERE bằng email bạn đã đăng ký)
-- SELECT * FROM users WHERE email = 'EMAIL_HERE';

-- 5. Xem cấu trúc bảng users
DESCRIBE users;
