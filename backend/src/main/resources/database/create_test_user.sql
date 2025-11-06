-- Script tạo tài khoản test cho ứng dụng Social App
-- Chạy script này để tạo tài khoản test với thông tin đăng nhập:
-- Email/Username: test@gmail.com
-- Phone: 0123456789
-- Password: 123456

USE social_app;

-- Xóa tài khoản test cũ nếu có (tùy chọn)
-- DELETE FROM users WHERE email = 'test@gmail.com' OR phone = '0123456789';

-- Tạo tài khoản test
-- Lưu ý: Password đã được mã hóa bằng BCrypt
-- Password gốc: 123456
-- BCrypt hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy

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
)
ON DUPLICATE KEY UPDATE
    username = 'test@gmail.com',
    password = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    fullname = 'Test User';

-- Kiểm tra tài khoản đã được tạo
SELECT id, username, phone, fullname, email, online, created_at 
FROM users 
WHERE email = 'test@gmail.com' OR phone = '0123456789';

SELECT 'Tài khoản test đã được tạo thành công!' AS message;
