# HƯỚNG DẪN XEM DATABASE TRONG INTELLIJ IDEA

## TẠI SAO BẢNG KHÔNG HIỆN?

Có thể do:
1. **Database chưa được tạo** - Database `social_app` chưa tồn tại
2. **Backend chưa chạy** - Hibernate chưa tạo các bảng
3. **Chưa kết nối database trong IntelliJ** - Chưa cấu hình Database tool
4. **Lỗi kết nối MySQL** - Không kết nối được MySQL

## CÁCH 1: Kiểm tra Database trong IntelliJ IDEA

### Bước 1: Mở Database Tool Window

1. Trong IntelliJ IDEA, nhấn: `Alt + 1` (hoặc View → Tool Windows → Database)
2. Hoặc click vào biểu tượng Database ở thanh bên phải

### Bước 2: Thêm Data Source (MySQL)

1. Click vào `+` → `Data Source` → `MySQL`
2. Điền thông tin:
   ```
   Host: localhost
   Port: 3306
   Database: social_app
   User: root
   Password: root123
   ```
3. Click `Test Connection` để kiểm tra
4. Nếu thành công, click `OK`

### Bước 3: Xem các bảng

1. Mở rộng `social_app` database
2. Mở rộng `Tables`
3. Bạn sẽ thấy các bảng:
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

## CÁCH 2: Tạo Database thủ công (nếu chưa có)

### Từ IntelliJ Database Tool:

1. Kết nối với MySQL server (không chọn database cụ thể)
2. Click chuột phải vào MySQL server → `New` → `Schema`
3. Đặt tên: `social_app`
4. Character set: `utf8mb4`
5. Collation: `utf8mb4_unicode_ci`
6. Click `OK`

### Hoặc từ SQL Console:

1. Mở SQL Console trong IntelliJ (chuột phải vào MySQL connection)
2. Chạy lệnh:
   ```sql
   CREATE DATABASE IF NOT EXISTS social_app 
   CHARACTER SET utf8mb4 
   COLLATE utf8mb4_unicode_ci;
   ```

## CÁCH 3: Chạy Backend để tự động tạo bảng

### Bước 1: Chạy Backend trong IntelliJ

1. Mở file: `BackendApplication.java`
2. Click chuột phải → `Run 'BackendApplication'`
3. Hoặc nhấn `Shift + F10`

### Bước 2: Kiểm tra Console Log

Khi backend chạy thành công, bạn sẽ thấy:
```
Hibernate: create table users ...
Hibernate: create table messages ...
...
```

### Bước 3: Kiểm tra trong Database Tool

1. Refresh database trong IntelliJ (F5)
2. Mở rộng `Tables`
3. Các bảng sẽ xuất hiện

## CÁCH 4: Kiểm tra Database bằng SQL

1. Mở SQL Console trong IntelliJ
2. Chạy lệnh:
   ```sql
   USE social_app;
   SHOW TABLES;
   ```

Nếu thấy danh sách bảng = Database và bảng đã được tạo ✅

## KIỂM TRA CẤU HÌNH

### 1. Kiểm tra application.properties

Đảm bảo có:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/social_app?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root123
spring.jpa.hibernate.ddl-auto=update
```

### 2. Kiểm tra MySQL đang chạy

Từ IntelliJ Database Tool:
- Thử kết nối với MySQL server
- Nếu không kết nối được = MySQL chưa chạy

### 3. Kiểm tra Backend đã chạy chưa

- Console log có hiển thị "Started BackendApplication"?
- Có thấy log về Hibernate tạo bảng?

## LƯU Ý:

- **`ddl-auto=update`**: Hibernate sẽ tự động tạo/cập nhật bảng
- **`createDatabaseIfNotExist=true`**: MySQL sẽ tự động tạo database nếu chưa có
- **Backend phải chạy** để Hibernate tạo bảng
- **Refresh database** trong IntelliJ sau khi backend chạy (F5)

## DEBUG NẾU VẪN KHÔNG THẤY BẢNG:

1. Kiểm tra Console log khi backend chạy
2. Tìm các dòng "Hibernate: create table"
3. Kiểm tra có lỗi kết nối database không
4. Thử chạy trực tiếp SQL:
   ```sql
   CREATE TABLE users (
       id BIGINT AUTO_INCREMENT PRIMARY KEY,
       username VARCHAR(50) NOT NULL UNIQUE,
       password VARCHAR(255) NOT NULL,
       fullname VARCHAR(100) NOT NULL,
       phone VARCHAR(20) NOT NULL UNIQUE,
       email VARCHAR(100),
       avatar VARCHAR(500),
       bio VARCHAR(500),
       online BOOLEAN NOT NULL DEFAULT FALSE,
       created_at DATETIME NOT NULL,
       updated_at DATETIME NOT NULL
   );
   ```
