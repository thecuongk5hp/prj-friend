-- Script kiểm tra database và bảng trong IntelliJ
-- Chạy script này trong SQL Console của IntelliJ

-- 1. Kiểm tra database có tồn tại không
SHOW DATABASES LIKE 'social_app';

-- 2. Chọn database
USE social_app;

-- 3. Kiểm tra các bảng có tồn tại không
SHOW TABLES;

-- 4. Nếu có bảng users, xem cấu trúc
DESCRIBE users;

-- 5. Kiểm tra dữ liệu trong bảng users
SELECT * FROM users LIMIT 10;

-- 6. Đếm số lượng bảng
SELECT COUNT(*) AS total_tables 
FROM information_schema.tables 
WHERE table_schema = 'social_app';

-- 7. Xem tất cả các bảng và cột
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE,
    IS_NULLABLE,
    COLUMN_KEY
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = 'social_app'
ORDER BY TABLE_NAME, ORDINAL_POSITION;
