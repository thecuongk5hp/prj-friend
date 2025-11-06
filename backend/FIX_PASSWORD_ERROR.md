# LỖI "Access denied for user 'root'@'localhost' (using password: YES)"

## Lỗi:
```
Access denied for user 'root'@'localhost' (using password: YES)
```

## Nguyên nhân:
Password MySQL trong `application.properties` không đúng hoặc không khớp với password thực tế của MySQL.

## GIẢI PHÁP:

### Bước 1: Kiểm tra password MySQL của bạn

Trong IntelliJ IDEA:

1. Mở Database Tool Window (`Alt + 1`)
2. Thử kết nối với MySQL server:
   - Host: `localhost`
   - Port: `3306`
   - User: `root`
   - Password: Nhập password MySQL của bạn
3. Click `Test Connection`
4. Nếu thành công → Đây là password đúng của bạn

Hoặc từ Command Line:
```bash
mysql -u root -p
```
Nhập password khi được hỏi. Nếu kết nối được → Đây là password đúng.

### Bước 2: Cập nhật password trong application.properties

1. Mở file: `backend/src/main/resources/application.properties`

2. Tìm dòng:
   ```properties
   spring.datasource.password=nat_khau
   ```

3. Thay bằng password MySQL đúng của bạn:
   ```properties
   spring.datasource.password=your_correct_password_here
   ```

4. Lưu file

### Bước 3: Khởi động lại Backend

1. Dừng backend hiện tại (nếu đang chạy)
2. Chạy lại `BackendApplication` trong IntelliJ
3. Backend sẽ kết nối được với MySQL

## CÁCH TÌM PASSWORD MYSQL:

### Nếu bạn không nhớ password:

1. **Kiểm tra trong IntelliJ Database Tool:**
   - Xem các connection đã lưu
   - Password có thể đã được lưu trong IntelliJ

2. **Reset password MySQL (nếu cần):**
   - Dừng MySQL service
   - Khởi động MySQL trong safe mode
   - Reset password mới

3. **Kiểm tra file cấu hình MySQL:**
   - Windows: `C:\ProgramData\MySQL\MySQL Server X.X\my.ini`
   - Mac/Linux: `/etc/mysql/my.cnf`

## LƯU Ý:

- Password trong `application.properties` phải khớp chính xác với password MySQL
- Không có khoảng trắng ở đầu/cuối password
- Password có phân biệt chữ hoa/thường
- Nếu password có ký tự đặc biệt, có thể cần escape

## SAU KHI SỬA:

Khi backend chạy thành công, bạn sẽ thấy:
```
Started BackendApplication in X.XXX seconds
```

Và các bảng sẽ được tự động tạo bởi Hibernate.
