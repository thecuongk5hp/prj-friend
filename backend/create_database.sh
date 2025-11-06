#!/bin/bash
# Script tạo database cho Backend Social App (Linux/Mac)
# Chạy script này để tạo database MySQL

echo "===================================="
echo "Tạo Database cho Social App"
echo "===================================="
echo ""

# Kiểm tra MySQL có được cài đặt không
if ! command -v mysql &> /dev/null; then
    echo "[ERROR] MySQL không được tìm thấy trong PATH"
    echo "Vui lòng cài đặt MySQL hoặc thêm MySQL vào PATH"
    exit 1
fi

echo "Đang tạo database social_app..."
echo ""

# Tạo database
mysql -u root -e "CREATE DATABASE IF NOT EXISTS social_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

if [ $? -eq 0 ]; then
    echo "[SUCCESS] Database social_app đã được tạo thành công!"
    echo ""
    echo "Các bảng sẽ được tự động tạo khi bạn chạy Spring Boot backend."
    echo ""
    echo "Để kiểm tra database:"
    echo "  mysql -u root -e 'USE social_app; SHOW TABLES;'"
else
    echo "[ERROR] Không thể tạo database!"
    echo "Vui lòng kiểm tra:"
    echo "  1. MySQL server đang chạy"
    echo "  2. Username và password đúng"
    echo "  3. Bạn có quyền tạo database"
    exit 1
fi
