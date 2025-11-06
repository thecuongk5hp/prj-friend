# TÓM TẮT FLOW ĐĂNG KÝ VÀ ĐĂNG NHẬP

## ✅ FLOW ĐĂNG KÝ:

### 1. Người dùng điền thông tin:
   - **Tên và họ** → Lưu vào `RegistrationContext`
   - **Ngày sinh** → Lưu vào `RegistrationContext`
   - **Giới tính** → Lưu vào `RegistrationContext`
   - **Email** → Lưu vào `RegistrationContext`
   - **Mật khẩu** → Lưu vào `RegistrationContext` và gửi lên backend

### 2. Khi nhấn "Tiếp" ở màn hình tạo mật khẩu:
   - ✅ Validate dữ liệu (tên, email, mật khẩu tối thiểu 6 ký tự)
   - ✅ Gửi request đến `/api/auth/register` với:
     - `phone`: email (vì backend yêu cầu phone)
     - `password`: mật khẩu đã nhập
     - `fullname`: "Họ Tên"
     - `email`: email đã nhập
   - ✅ Backend lưu vào database MySQL (table `users`)
   - ✅ Hiển thị thông báo thành công với thông tin user
   - ✅ Xóa `RegistrationContext`
   - ✅ Chuyển về trang đăng nhập (`/(tabs)/home`)

### 3. Dữ liệu được lưu vào database:
   ```
   - id: Auto increment
   - username: Email
   - phone: Email (dùng email làm phone)
   - fullname: "Họ Tên"
   - email: Email đã nhập
   - password: BCrypt hash
   - online: false
   - created_at: Timestamp
   ```

## ✅ FLOW ĐĂNG NHẬP:

### 1. Người dùng nhập thông tin:
   - **Email hoặc Phone**: Email đã đăng ký
   - **Mật khẩu**: Mật khẩu đã đăng ký

### 2. Khi nhấn "Đăng nhập":
   - ✅ Validate dữ liệu (email và password không được để trống)
   - ✅ Gửi request đến `/api/auth/login` với:
     - `phoneOrEmail`: email đã nhập
     - `password`: mật khẩu đã nhập
   - ✅ Backend tìm user theo email/phone/username
   - ✅ Backend kiểm tra password (BCrypt)
   - ✅ Backend cập nhật `online = true`
   - ✅ Backend trả về user data (không có password)

### 3. Sau khi đăng nhập thành công:
   - ✅ Lưu user vào `AsyncStorage` (qua `AuthContext.login()`)
   - ✅ Cập nhật `AuthContext` state (`isAuthenticated = true`)
   - ✅ Tự động chuyển đến trang tin nhắn (`/(tabs)/messages`)

### 4. Navigation tự động:
   - Backend trả về user → `login(user)` được gọi
   - `AuthContext` cập nhật `isAuthenticated = true`
   - `_layout.tsx` detect `isAuthenticated = true` → chuyển đến `/(tabs)/messages`

## 🧪 TEST FLOW:

### Test Đăng ký:
1. Đi đến trang đăng ký
2. Điền đầy đủ thông tin
3. Tạo mật khẩu và nhấn "Tiếp"
4. Kiểm tra:
   - Thông báo thành công hiển thị
   - Chuyển về trang đăng nhập
   - User được lưu vào database (kiểm tra trong IntelliJ Database Tool)

### Test Đăng nhập:
1. Nhập email và mật khẩu đã đăng ký
2. Nhấn "Đăng nhập"
3. Kiểm tra:
   - Không có thông báo lỗi
   - Tự động chuyển đến trang tin nhắn (`/(tabs)/messages`)
   - User được lưu vào AsyncStorage

### Test Database:
```sql
USE social_app;
SELECT id, username, phone, fullname, email, online, created_at 
FROM users 
ORDER BY created_at DESC;
```

## 📝 LƯU Ý:

- ✅ **Password được mã hóa**: BCrypt trước khi lưu vào database
- ✅ **Email là unique**: Không thể đăng ký trùng email
- ✅ **Phone = Email**: Vì backend yêu cầu phone nên dùng email làm phone
- ✅ **Đăng nhập bằng email**: Có thể đăng nhập bằng email hoặc phone (đều là email)
- ✅ **Auto navigation**: Sau khi đăng nhập thành công, tự động chuyển đến trang tin nhắn
- ✅ **Persistent login**: User được lưu vào AsyncStorage, tự động đăng nhập khi mở app lại

## 🔍 DEBUG:

Nếu có vấn đề, kiểm tra:
1. **Backend logs**: Xem có lỗi khi đăng ký/đăng nhập không
2. **Frontend console**: Xem API request/response
3. **Database**: Kiểm tra user có được lưu không
4. **AsyncStorage**: Kiểm tra user có được lưu sau khi đăng nhập không
5. **Navigation**: Kiểm tra `isAuthenticated` có đúng không

## ✅ TẤT CẢ ĐÃ SẴN SÀNG:

- ✅ Đăng ký tài khoản → Lưu vào database
- ✅ Đăng nhập với tài khoản vừa tạo → Chuyển đến trang tin nhắn
- ✅ Tự động điều hướng sau khi đăng nhập
- ✅ Persistent login (lưu vào AsyncStorage)
- ✅ Validation đầy đủ
- ✅ Error handling tốt
