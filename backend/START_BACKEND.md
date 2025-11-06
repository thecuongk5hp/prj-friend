# HƯỚNG DẪN KHỞI ĐỘNG BACKEND

## CÁCH 1: Khởi động bằng Gradle (Khuyến nghị)

### Trên Windows:
```bash
cd backend
gradlew.bat bootRun
```

### Trên Mac/Linux:
```bash
cd backend
./gradlew bootRun
```

## CÁCH 2: Khởi động bằng IDE (IntelliJ IDEA / Eclipse)

1. Mở project backend trong IDE
2. Tìm file: `BackendApplication.java`
3. Click chuột phải → Run 'BackendApplication'
4. Hoặc nhấn Shift + F10

## KIỂM TRA BACKEND ĐÃ CHẠY:

### 1. Kiểm tra Console Log:
Khi backend chạy thành công, bạn sẽ thấy:
```
Started BackendApplication in X.XXX seconds
```

### 2. Kiểm tra bằng Browser:
Mở browser và truy cập:
```
http://localhost:8080/api/auth/register
```

Nếu thấy error JSON về "Method not allowed" = Backend đang chạy ✅

### 3. Kiểm tra Port:
Backend chạy trên port 8080 (theo application.properties)

## CÁC LỖI THƯỜNG GẶP VÀ CÁCH SỬA:

### Lỗi 1: Port 8080 đã được sử dụng

**Lỗi:**
```
Port 8080 is already in use
```

**Giải pháp:**
1. Tìm process đang dùng port 8080:
   ```bash
   # Windows
   netstat -ano | findstr :8080
   
   # Mac/Linux
   lsof -i :8080
   ```

2. Kill process đó hoặc đổi port trong `application.properties`:
   ```properties
   server.port=8081
   ```

### Lỗi 2: MySQL không kết nối được

**Lỗi:**
```
Access denied for user 'root'@'localhost'
```

**Giải pháp:**
1. Kiểm tra MySQL có đang chạy không
2. Kiểm tra password trong `application.properties`:
   ```properties
   spring.datasource.password=your_password_here
   ```

### Lỗi 3: Database không tồn tại

**Lỗi:**
```
Unknown database 'social_app'
```

**Giải pháp:**
Backend sẽ tự động tạo database vì có `createDatabaseIfNotExist=true`
Nếu không tự động tạo, chạy:
```bash
mysql -u root -p
CREATE DATABASE social_app;
```

### Lỗi 4: Java không tìm thấy

**Lỗi:**
```
'java' is not recognized as an internal or external command
```

**Giải pháp:**
1. Cài đặt Java JDK 17 hoặc cao hơn
2. Thiết lập JAVA_HOME environment variable
3. Thêm Java vào PATH

### Lỗi 5: Gradle không tìm thấy

**Lỗi:**
```
'gradlew' is not recognized
```

**Giải pháp:**
1. Đảm bảo bạn đang ở thư mục backend
2. Windows: Dùng `gradlew.bat` thay vì `gradlew`
3. Mac/Linux: Đảm bảo file có quyền thực thi: `chmod +x gradlew`

## KIỂM TRA YÊU CẦU HỆ THỐNG:

### 1. Java JDK 17+
```bash
java -version
```
Phải hiển thị version 17 hoặc cao hơn

### 2. MySQL đang chạy
```bash
# Windows
net start MySQL

# Mac/Linux
sudo service mysql start
# hoặc
brew services start mysql
```

### 3. MySQL có thể kết nối được
```bash
mysql -u root -p
```

## KHỞI ĐỘNG BACKEND SAU KHI SỬA LỖI:

1. Đảm bảo MySQL đang chạy
2. Kiểm tra `application.properties` có đúng không
3. Chạy backend:
   ```bash
   cd backend
   gradlew.bat bootRun
   ```
4. Đợi đến khi thấy "Started BackendApplication"
5. Test kết nối:
   ```
   http://localhost:8080/api/auth/register
   ```

## LƯU Ý:

- Backend cần chạy trước khi test app
- Backend chạy trên port 8080 (mặc định)
- Tài khoản test sẽ được tạo tự động khi backend khởi động lần đầu
- Console logs sẽ hiển thị thông tin về database và tài khoản test
