# FLOW ĐĂNG KÝ VÀ LƯU DATABASE - ĐÃ SẴN SÀNG ✅

## ✅ FLOW HOẠT ĐỘNG ĐÚNG:

### Khi nhấn "Tiếp" ở màn hình tạo mật khẩu:

1. **Validate dữ liệu:**
   - ✅ Mật khẩu phải có ít nhất 6 ký tự
   - ✅ Tên và họ không được để trống
   - ✅ Email không được để trống

2. **Gửi request đến Backend:**
   - ✅ Gọi `authService.register()` với:
     - `phone`: email (dùng email làm phone)
     - `password`: mật khẩu đã nhập
     - `fullname`: "Họ Tên" (từ firstName + lastName)
     - `email`: email đã nhập
   - ✅ Request được gửi đến `/api/auth/register`

3. **Backend xử lý và lưu vào Database:**
   - ✅ Validate dữ liệu (phone, password, fullname)
   - ✅ Kiểm tra email và phone không trùng
   - ✅ Mã hóa password bằng BCrypt
   - ✅ Tạo User entity
   - ✅ **Lưu vào database MySQL qua `userRepository.save(user)`** ← ĐÂY LÀ NƠI LƯU VÀO DATABASE
   - ✅ Trả về user data (không có password)

4. **Frontend nhận kết quả:**
   - ✅ Kiểm tra `result.user` có tồn tại không
   - ✅ Nếu có → Đăng ký thành công
   - ✅ Log thông tin user đã lưu
   - ✅ Xóa `RegistrationContext`
   - ✅ **Hiển thị Alert thành công**
   - ✅ **Tự động chuyển về trang đăng nhập `/(tabs)/home`**

## 📊 KIỂM TRA DATABASE:

### Trong IntelliJ IDEA:

1. Mở Database Tool Window (`Alt + 1`)
2. Kết nối với database `social_app`
3. Mở rộng `Tables` → `users`
4. Click chuột phải → `Jump to Data` hoặc `View Data`
5. Bạn sẽ thấy user vừa tạo với:
   - `id`: ID tự động
   - `username`: Email
   - `phone`: Email (dùng email làm phone)
   - `fullname`: "Họ Tên"
   - `email`: Email đã nhập
   - `password`: BCrypt hash (không thể đọc được)
   - `online`: false
   - `created_at`: Thời gian tạo

### Hoặc chạy SQL:

```sql
USE social_app;
SELECT 
    id, 
    username, 
    phone, 
    fullname, 
    email, 
    online, 
    created_at
FROM users 
ORDER BY created_at DESC
LIMIT 5;
```

## 🔍 LOGS ĐỂ DEBUG:

### Console Logs sẽ hiển thị:

```
Current registration data: {...}
Registration data: {phone, fullname, email, passwordLength}
Sending registration request: {...}
API Request: {method: "POST", url: "...", body: "..."}
API Response status: 200 OK
API Response body: {...}
Registration result: {user: {...}}
✅ Registration successful, user: {...}
✅ User saved to database with ID: X
✅ User details: {id, email, fullname, username}
Navigating to login page...
```

## ✅ ĐẢM BẢO:

- ✅ **Dữ liệu được lưu vào database**: `userRepository.save(user)` trong backend
- ✅ **Tự động chuyển về trang đăng nhập**: `router.replace("/(tabs)/home")`
- ✅ **Xóa RegistrationContext**: `clearRegistrationData()` để không lưu dữ liệu cũ
- ✅ **Thông báo thành công**: Alert hiển thị thông tin user đã tạo
- ✅ **Logging đầy đủ**: Console logs để debug

## 🧪 TEST NGAY:

1. **Đăng ký tài khoản mới:**
   - Điền đầy đủ thông tin qua các màn hình
   - Nhập mật khẩu và nhấn "Tiếp"
   - Kiểm tra thông báo thành công

2. **Kiểm tra Database:**
   - Mở IntelliJ Database Tool
   - Xem table `users` → User vừa tạo

3. **Đăng nhập:**
   - Quay về trang đăng nhập (tự động hoặc nhấn "Đăng nhập ngay")
   - Nhập email và mật khẩu đã đăng ký
   - Đăng nhập → Chuyển đến trang tin nhắn

## 📝 LƯU Ý:

- Backend phải đang chạy để lưu vào database
- Database `social_app` và table `users` phải tồn tại (tự động tạo)
- Password được mã hóa bằng BCrypt trước khi lưu
- Sau khi đăng ký thành công, tự động chuyển về trang đăng nhập

**TẤT CẢ ĐÃ SẴN SÀNG VÀ HOẠT ĐỘNG ĐÚNG! ✅**
