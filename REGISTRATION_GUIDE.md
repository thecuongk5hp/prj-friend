# HƯỚNG DẪN KIỂM TRA ĐĂNG KÝ VÀ LƯU DATABASE

## ✅ FLOW ĐĂNG KÝ ĐÃ ĐƯỢC CẤU HÌNH:

### 1. Người dùng điền thông tin:
   - Tên và họ → Lưu vào RegistrationContext
   - Ngày sinh → Lưu vào RegistrationContext
   - Giới tính → Lưu vào RegistrationContext
   - Email → Lưu vào RegistrationContext
   - Mật khẩu → Lưu vào RegistrationContext và gửi lên backend

### 2. Khi nhấn "Tiếp" ở màn hình tạo mật khẩu:
   - ✅ Validate dữ liệu (tên, email, mật khẩu)
   - ✅ Gửi request đến `/api/auth/register` với:
     - phone: email (vì backend yêu cầu phone)
     - password: mật khẩu đã nhập
     - fullname: "Họ Tên"
     - email: email đã nhập
   - ✅ Backend lưu vào database MySQL
   - ✅ Hiển thị thông báo thành công
   - ✅ Xóa RegistrationContext
   - ✅ Chuyển về trang đăng nhập

## 📊 KIỂM TRA DATABASE:

### Cách 1: Trong IntelliJ IDEA

1. Mở Database Tool Window (`Alt + 1`)
2. Kết nối với database `social_app`
3. Mở rộng `Tables` → `users`
4. Click chuột phải → `Jump to Data` hoặc `View Data`
5. Bạn sẽ thấy tất cả tài khoản đã đăng ký

### Cách 2: Dùng SQL Console

Mở SQL Console trong IntelliJ và chạy:

```sql
-- Xem tất cả users
USE social_app;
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

-- Xem user mới nhất
SELECT * FROM users 
ORDER BY created_at DESC 
LIMIT 1;

-- Đếm số lượng users
SELECT COUNT(*) AS total_users FROM users;
```

## 🔍 CÁC TRƯỜNG ĐƯỢC LƯU:

| Trường | Giá trị | Ghi chú |
|--------|---------|---------|
| `id` | Auto increment | ID tự động |
| `username` | Email | Email của người dùng |
| `phone` | Email | Dùng email làm phone (backend yêu cầu) |
| `fullname` | "Họ Tên" | Từ firstName + lastName |
| `email` | Email đã nhập | Email đăng ký |
| `password` | BCrypt hash | Mật khẩu đã mã hóa |
| `online` | false | Trạng thái khi đăng ký |
| `created_at` | Timestamp | Thời gian tạo |
| `updated_at` | Timestamp | Thời gian cập nhật |

## ✅ VALIDATION:

### Frontend:
- ✅ Tên và họ không được để trống
- ✅ Email phải đúng format
- ✅ Mật khẩu phải có ít nhất 6 ký tự

### Backend:
- ✅ Phone không được để trống
- ✅ Password phải có ít nhất 6 ký tự
- ✅ Fullname không được để trống
- ✅ Email và Phone phải unique (không trùng)

## 🧪 TEST ĐĂNG KÝ:

### Bước 1: Đăng ký tài khoản mới

1. Mở app trên thiết bị
2. Đi đến trang đăng ký
3. Điền đầy đủ thông tin:
   - Họ: "Nguyễn"
   - Tên: "Văn A"
   - Ngày sinh: Chọn ngày
   - Giới tính: Chọn giới tính
   - Email: "test@example.com"
   - Mật khẩu: "123456"
4. Nhấn "Tiếp"

### Bước 2: Kiểm tra Console Log

Xem console logs:
- "Registration data:" - Dữ liệu trước khi gửi
- "Sending registration request:" - Request đang gửi
- "Registration result:" - Kết quả từ server
- "Registration successful, user:" - User đã được tạo
- "User saved to database with ID:" - ID trong database

### Bước 3: Kiểm tra Database

1. Mở IntelliJ Database Tool
2. Xem table `users`
3. Tìm user vừa tạo với email "test@example.com"
4. Kiểm tra các trường đã được lưu đúng chưa

### Bước 4: Test đăng nhập

1. Quay về trang đăng nhập
2. Nhập:
   - Email: "test@example.com"
   - Password: "123456"
3. Nhấn đăng nhập
4. Kiểm tra có đăng nhập thành công không

## 🐛 DEBUG NẾU CÓ VẤN ĐỀ:

### Nếu không lưu được vào database:

1. **Kiểm tra Backend có chạy không:**
   - Console log có hiển thị "Started BackendApplication"?
   - Có thể truy cập `http://localhost:8080/api/auth/register`?

2. **Kiểm tra Database connection:**
   - Backend có kết nối được MySQL không?
   - Database `social_app` có tồn tại không?
   - Table `users` có được tạo không?

3. **Kiểm tra Console logs:**
   - Frontend: Xem "API Request" và "API Response"
   - Backend: Xem logs trong IntelliJ console

4. **Kiểm tra Network:**
   - Có lỗi "Network request failed" không?
   - API URL có đúng không? (http://192.168.1.250:8080/api)

### Lỗi thường gặp:

- **"Email đã được sử dụng"**: Email đã tồn tại trong database
- **"Số điện thoại đã được sử dụng"**: Phone (email) đã tồn tại
- **"Mật khẩu phải có ít nhất 6 ký tự"**: Password quá ngắn
- **Network request failed**: Backend không chạy hoặc URL sai

## 📝 LƯU Ý:

- ✅ **Password được mã hóa**: Password được mã hóa bằng BCrypt trước khi lưu
- ✅ **Email là unique**: Không thể đăng ký trùng email
- ✅ **Tự động tạo username**: Username = email
- ✅ **Phone = Email**: Vì backend yêu cầu phone nên dùng email làm phone
- ✅ **Đăng nhập bằng email**: Có thể đăng nhập bằng email hoặc phone (đều là email)

## 🎯 KẾT QUẢ MONG ĐỢI:

Sau khi đăng ký thành công:
1. ✅ User được lưu vào database MySQL
2. ✅ Hiển thị thông báo thành công với thông tin user
3. ✅ Chuyển về trang đăng nhập
4. ✅ Có thể đăng nhập ngay với tài khoản vừa tạo
5. ✅ Đăng nhập thành công → Chuyển đến trang tin nhắn
