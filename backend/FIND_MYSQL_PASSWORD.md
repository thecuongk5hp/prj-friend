# HƯỚNG DẪN TÌM PASSWORD MYSQL ĐÚNG

## Lỗi hiện tại:
```
Access denied for user 'root'@'localhost' (using password: YES)
```

Password trong `application.properties` không đúng với password MySQL thực tế.

## CÁCH TÌM PASSWORD ĐÚNG:

### Cách 1: Kiểm tra trong IntelliJ Database Tool

1. Mở IntelliJ IDEA
2. Mở Database Tool Window (`Alt + 1`)
3. Xem các MySQL connections đã lưu:
   - Nếu có connection MySQL đã lưu, click vào đó
   - Xem password đã được lưu (có thể ẩn, click vào để hiển thị)
   - Đây chính là password đúng của bạn
4. Hoặc tạo connection mới:
   - Click `+` → `Data Source` → `MySQL`
   - Điền:
     ```
     Host: localhost
     Port: 3306
     User: root
     Password: [Nhập password MySQL của bạn]
     ```
   - Click `Test Connection`
   - Nếu thành công → Đây là password đúng

### Cách 2: Thử các password phổ biến

Thử từng password sau trong `application.properties`:

1. **Không có password** (để trống):
   ```properties
   spring.datasource.password=
   ```

2. **Password phổ biến**:
   ```properties
   spring.datasource.password=root
   ```
   hoặc
   ```properties
   spring.datasource.password=123456
   ```

3. **Password bạn đã đặt khi cài MySQL**

### Cách 3: Test từ Command Line

1. Mở Command Prompt
2. Thử kết nối:
   ```bash
   mysql -u root -p
   ```
3. Nhập password khi được hỏi
4. Nếu kết nối được → Đây là password đúng

### Cách 4: Reset MySQL Password (nếu không nhớ)

**Trên Windows:**

1. Dừng MySQL service:
   ```bash
   net stop MySQL80
   ```

2. Tạo file `reset.sql`:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY '';
   FLUSH PRIVILEGES;
   ```

3. Khởi động MySQL trong safe mode:
   ```bash
   mysqld --init-file=C:\path\to\reset.sql --console
   ```

4. Sau khi reset thành công, khởi động lại MySQL service:
   ```bash
   net start MySQL80
   ```

5. Cập nhật `application.properties`:
   ```properties
   spring.datasource.password=
   ```

## SAU KHI TÌM ĐƯỢC PASSWORD ĐÚNG:

1. Mở file: `backend/src/main/resources/application.properties`

2. Tìm dòng:
   ```properties
   spring.datasource.password=nat_khau
   ```

3. Thay bằng password đúng của bạn:
   ```properties
   spring.datasource.password=your_correct_password_here
   ```
   Hoặc nếu không có password:
   ```properties
   spring.datasource.password=
   ```

4. Lưu file

5. Khởi động lại backend trong IntelliJ

## KIỂM TRA PASSWORD ĐÚNG:

Sau khi cập nhật password, backend sẽ chạy thành công và bạn sẽ thấy:
```
Started BackendApplication in X.XXX seconds
```

Và các bảng sẽ được tự động tạo:
```
Hibernate: create table users ...
```

## LƯU Ý:

- Password trong `application.properties` phải khớp chính xác với password MySQL
- Không có khoảng trắng ở đầu/cuối password
- Password có phân biệt chữ hoa/thường
- Nếu password có ký tự đặc biệt, có thể cần escape

## GỢI Ý NHANH:

Nếu bạn không nhớ password và muốn test nhanh, có thể:

1. Tạm thời reset password MySQL về trống (không có password)
2. Cập nhật `application.properties` với password trống
3. Sau khi test xong, có thể đặt lại password sau

Bạn muốn tôi giúp reset password MySQL về trống để test không?
