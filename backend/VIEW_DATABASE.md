# HƯỚNG DẪN XEM USER ĐÃ ĐƯỢC LƯU VÀO DATABASE

## ✅ FLOW ĐÃ ĐƯỢC CẤU HÌNH:

Khi người dùng tạo tài khoản (nhấn "Tiếp" ở màn hình tạo mật khẩu):

1. **Frontend gửi request** → `/api/auth/register`
2. **Backend xử lý:**
   - Validate dữ liệu
   - Kiểm tra email/phone không trùng
   - Mã hóa password bằng BCrypt
   - **Lưu vào database MySQL qua `userRepository.save(user)`** ← ĐÂY LÀ NƠI LƯU VÀO DATABASE
   - Log thông tin user đã lưu
   - Trả về user data

3. **Database tự động cập nhật:**
   - Database `social_app` tự động tạo nếu chưa có (nhờ `createDatabaseIfNotExist=true`)
   - Table `users` tự động tạo nếu chưa có (nhờ `ddl-auto=update`)
   - User được insert vào table `users`

## 📊 CÁCH XEM USER TRONG DATABASE:

### Cách 1: Trong IntelliJ IDEA (Dễ nhất)

1. **Mở Database Tool Window:**
   - Nhấn `Alt + 1` hoặc View → Tool Windows → Database

2. **Kết nối với MySQL (nếu chưa có):**
   - Click `+` → `Data Source` → `MySQL`
   - Điền thông tin:
     ```
     Host: localhost
     Port: 3306
     Database: social_app
     User: root
     Password: 04062005
     ```
   - Click `Test Connection` → `OK`

3. **Xem table users:**
   - Mở rộng `social_app` database
   - Mở rộng `Tables`
   - Click chuột phải vào `users`
   - Chọn `Jump to Data` hoặc `View Data`
   - Bạn sẽ thấy tất cả users đã đăng ký

### Cách 2: Dùng SQL Console trong IntelliJ

1. **Mở SQL Console:**
   - Chuột phải vào database `social_app`
   - Chọn `New` → `Query Console`

2. **Chạy SQL để xem users:**
   ```sql
   USE social_app;
   
   -- Xem tất cả users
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
   ```

3. **Hoặc chạy file SQL:**
   - Mở file `backend/src/main/resources/database/view_users.sql`
   - Copy và paste vào SQL Console
   - Chạy (Ctrl + Enter)

### Cách 3: Dùng MySQL Command Line

```bash
mysql -u root -p
```

Nhập password: `04062005`

```sql
USE social_app;
SELECT * FROM users ORDER BY created_at DESC;
```

## 🔍 KIỂM TRA SAU KHI ĐĂNG KÝ:

### Bước 1: Đăng ký tài khoản mới

1. Điền đầy đủ thông tin qua các màn hình
2. Nhập mật khẩu và nhấn "Tiếp"
3. Kiểm tra thông báo thành công

### Bước 2: Kiểm tra Backend Logs

Trong IntelliJ Console, bạn sẽ thấy:
```
========================================
✅ USER ĐÃ ĐƯỢC LƯU VÀO DATABASE:
ID: 1
Username: user@example.com
Phone: user@example.com
Fullname: Nguyễn Văn A
Email: user@example.com
Created At: 2025-11-06T...
========================================
```

### Bước 3: Kiểm tra Database

1. Mở IntelliJ Database Tool
2. Refresh database (`F5`)
3. Xem table `users`
4. Tìm user vừa tạo

## 📋 CÁC TRƯỜNG ĐƯỢC LƯU:

| Trường | Giá trị | Ví dụ |
|--------|---------|-------|
| `id` | Auto increment | 1, 2, 3... |
| `username` | Email | `user@example.com` |
| `phone` | Email (dùng email làm phone) | `user@example.com` |
| `fullname` | "Họ Tên" | `Nguyễn Văn A` |
| `email` | Email đã nhập | `user@example.com` |
| `password` | BCrypt hash | `$2a$10$...` (không thể đọc) |
| `online` | false | `0` hoặc `false` |
| `created_at` | Timestamp | `2025-11-06 09:00:00` |
| `updated_at` | Timestamp | `2025-11-06 09:00:00` |

## ✅ ĐẢM BẢO HOẠT ĐỘNG:

### Backend đã có:
- ✅ `userRepository.save(user)` - Lưu user vào database
- ✅ `ddl-auto=update` - Tự động tạo/cập nhật bảng
- ✅ `createDatabaseIfNotExist=true` - Tự động tạo database
- ✅ Logging khi lưu user thành công

### Kiểm tra:
1. **Backend có đang chạy không?**
   - Console log có hiển thị "Started BackendApplication"

2. **Database có tồn tại không?**
   - IntelliJ Database Tool có thấy database `social_app`

3. **Table users có tồn tại không?**
   - IntelliJ Database Tool có thấy table `users`

4. **User có được lưu không?**
   - Xem Backend logs: "✅ USER ĐÃ ĐƯỢC LƯU VÀO DATABASE"
   - Xem Database: Query `SELECT * FROM users`

## 🐛 NẾU KHÔNG THẤY USER TRONG DATABASE:

1. **Kiểm tra Backend logs:**
   - Có lỗi khi lưu không?
   - Có log "✅ USER ĐÃ ĐƯỢC LƯU VÀO DATABASE" không?

2. **Kiểm tra Database connection:**
   - Backend có kết nối được MySQL không?
   - Password MySQL có đúng không? (hiện tại: `04062005`)

3. **Refresh database trong IntelliJ:**
   - Chuột phải vào database → `Refresh` (`F5`)

4. **Kiểm tra transaction:**
   - Có thể backend đã rollback do lỗi
   - Xem Backend logs để kiểm tra

## 📝 LƯU Ý:

- ✅ **Database tự động tạo**: `createDatabaseIfNotExist=true`
- ✅ **Table tự động tạo**: `ddl-auto=update`
- ✅ **User tự động lưu**: `userRepository.save(user)`
- ✅ **Logging đầy đủ**: Backend logs hiển thị khi lưu thành công

**Sau khi đăng ký, user sẽ được lưu vào database ngay lập tức và có thể xem được trong IntelliJ Database Tool! ✅**
