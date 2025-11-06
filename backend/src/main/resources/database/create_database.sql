-- Script tạo database cho ứng dụng Social App
-- Chạy script này để tạo database nếu chưa tồn tại

-- Tạo database
CREATE DATABASE IF NOT EXISTS social_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Sử dụng database
USE social_app;

-- Lưu ý: Các bảng sẽ được tự động tạo bởi Spring Boot JPA khi ứng dụng khởi động
-- với cấu hình: spring.jpa.hibernate.ddl-auto=update
-- 
-- Các bảng sẽ được tạo tự động:
-- - users
-- - messages
-- - posts
-- - comments
-- - friend_requests
-- - friend_relationships
-- - notifications
-- - blocked_users
-- - post_reactions
-- - message_reactions

-- Kiểm tra database đã được tạo
SELECT 'Database social_app đã được tạo thành công!' AS message;
