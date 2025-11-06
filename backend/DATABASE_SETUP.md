# Hướng dẫn tạo Database cho Backend

## Cách 1: Database tự động tạo khi chạy Backend (Khuyến nghị)

Spring Boot sẽ tự động tạo database `social_app` khi ứng dụng khởi động vì trong `application.properties` có:
```
createDatabaseIfNotExist=true
```

Chỉ cần:
1. Đảm bảo MySQL đang chạy
2. Chạy backend Spring Boot
3. Database sẽ được tạo tự động

## Cách 2: Tạo database thủ công bằng MySQL Command Line

1. Mở Command Prompt hoặc Terminal
2. Kết nối MySQL:
```bash
mysql -u root -p
```
(Nhấn Enter nếu không có password)

3. Chạy lệnh tạo database:
```sql
CREATE DATABASE IF NOT EXISTS social_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4. Kiểm tra database đã được tạo:
```sql
SHOW DATABASES;
```

## Cách 3: Sử dụng script SQL

Chạy file `src/main/resources/database/create_database.sql`:
```bash
mysql -u root < src/main/resources/database/create_database.sql
```

## Cách 4: Sử dụng MySQL Workbench

1. Mở MySQL Workbench
2. Kết nối với MySQL server
3. Chạy query:
```sql
CREATE DATABASE IF NOT EXISTS social_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## Sau khi tạo database:

1. Chạy backend Spring Boot:
```bash
cd backend
./gradlew bootRun
```

2. Spring Boot sẽ tự động tạo các bảng từ các Entity classes:
   - users
   - messages
   - posts
   - comments
   - friend_requests
   - friend_relationships
   - notifications
   - blocked_users
   - post_reactions
   - message_reactions

## Kiểm tra database đã được tạo:

```sql
USE social_app;
SHOW TABLES;
```

## Thông tin Database:

- **Database name**: `social_app`
- **Host**: `localhost`
- **Port**: `3306`
- **Username**: `root`
- **Password**: (trống)
- **Character Set**: `utf8mb4`
- **Collation**: `utf8mb4_unicode_ci`
