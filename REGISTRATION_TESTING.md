# HƯỚNG DẪN KIỂM TRA ĐĂNG KÝ VÀ ĐĂNG NHẬP

## FLOW ĐĂNG KÝ VÀ ĐĂNG NHẬP ĐÃ ĐƯỢC CẤU HÌNH:

### 1. Đăng ký tài khoản:
1. Người dùng điền thông tin qua các màn hình:
   - Tên và họ
   - Ngày sinh
   - Giới tính
   - Email
   - Mật khẩu

2. Khi nhấn "Tiếp" ở màn hình tạo mật khẩu:
   - Dữ liệu được gửi đến backend API `/api/auth/register`
   - Backend kiểm tra và lưu vào database MySQL
   - Nếu thành công, người dùng được chuyển về trang đăng nhập

### 2. Đăng nhập:
1. Người dùng nhập email và mật khẩu đã đăng ký
2. Backend kiểm tra và xác thực
3. Nếu thành công, chuyển đến trang tin nhắn

## KIỂM TRA DATABASE:

### Xem tài khoản đã đăng ký trong IntelliJ:

1. Mở Database Tool Window (`Alt + 1`)
2. Kết nối với database `social_app`
3. Mở table `users`
4. Click chuột phải → `Jump to Data` hoặc `View Data`
5. Bạn sẽ thấy tất cả tài khoản đã đăng ký

### Hoặc dùng SQL:

```sql
USE social_app;
SELECT id, username, phone, fullname, email, online, created_at 
FROM users 
ORDER BY created_at DESC;
```

## CÁC TRƯỜNG ĐƯỢC LƯU TRONG DATABASE:

- `id`: ID tự động tăng
- `username`: Email của người dùng (hoặc phone nếu không có email)
- `phone`: Email được dùng làm phone (vì backend yêu cầu phone)
- `fullname`: Họ và tên đầy đủ
- `email`: Email đã nhập
- `password`: Mật khẩu đã mã hóa bằng BCrypt
- `online`: Trạng thái online (false khi đăng ký)
- `created_at`: Thời gian tạo tài khoản
- `updated_at`: Thời gian cập nhật cuối

## VALIDATION:

### Frontend:
- Tên và họ không được để trống
- Email phải đúng format
- Mật khẩu phải có ít nhất 6 ký tự

### Backend:
- Phone không được để trống
- Password phải có ít nhất 6 ký tự
- Fullname không được để trống
- Email và Phone phải unique (không trùng)

## LƯU Ý:

- **Phone được tạo từ email**: Vì backend yêu cầu phone nhưng frontend chỉ có email, nên email được dùng làm phone
- **Đăng nhập bằng email**: Người dùng có thể đăng nhập bằng email hoặc phone (đều là email)
- **Password được mã hóa**: Password được mã hóa bằng BCrypt trước khi lưu vào database
- **Tự động tạo username**: Username sẽ là email nếu có, hoặc phone nếu không có email

## TEST:

### Test đăng ký:
1. Điền đầy đủ thông tin từ màn hình đăng ký
2. Tạo mật khẩu
3. Kiểm tra console log để xem API response
4. Kiểm tra database để xem user đã được lưu

### Test đăng nhập:
1. Dùng email và password đã đăng ký
2. Kiểm tra có đăng nhập được không
3. Kiểm tra có chuyển đến trang tin nhắn không

## DEBUG:

Nếu có vấn đề, kiểm tra:
1. **Console logs**: Xem API request/response
2. **Backend logs**: Xem có lỗi từ server không
3. **Database**: Kiểm tra user có được lưu không
4. **Network**: Kiểm tra kết nối đến backend
