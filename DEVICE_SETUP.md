# CẤU HÌNH CHO THIẾT BỊ THẬT

## ✅ Đã cập nhật IP trong file api.ts

IP Address của máy tính bạn: **192.168.1.250**

File `prj-react-nation/services/api.ts` đã được cập nhật với IP này.

## 📋 Kiểm tra lại:

1. **Mở file**: `prj-react-nation/services/api.ts`
2. **Tìm dòng**: `const IP_ADDRESS = "192.168.1.250";`
3. **Đảm bảo IP đúng** với IP của máy tính bạn

## 🔧 Các bước tiếp theo:

### Bước 1: Đảm bảo Backend đang chạy
```bash
cd backend
./gradlew bootRun
```

Backend sẽ chạy trên: `http://192.168.1.250:8080`

### Bước 2: Kiểm tra máy tính và thiết bị cùng WiFi
- Máy tính và thiết bị phải cùng một mạng WiFi
- Kiểm tra IP của máy tính có đúng không:
  ```bash
  ipconfig
  ```
  Tìm "IPv4 Address" - phải giống với IP_ADDRESS trong api.ts

### Bước 3: Kiểm tra Firewall
- Windows Firewall có thể chặn port 8080
- Cho phép Java/Spring Boot qua firewall
- Hoặc tắt firewall tạm thời để test

### Bước 4: Khởi động lại app
- Reload app trên thiết bị thật
- Kiểm tra console logs để xem URL API

## 🧪 Test kết nối:

### Test từ browser (trên máy tính):
```
http://192.168.1.250:8080/api/auth/register
```

Nếu thấy error JSON = Backend đang chạy ✅

### Test từ thiết bị thật:
1. Mở app trên thiết bị
2. Thử đăng nhập với tài khoản test:
   - Email: `test@gmail.com`
   - Password: `123456`
3. Kiểm tra console logs trong Metro bundler

## 🔍 Debug nếu vẫn lỗi:

Mở Developer Console và kiểm tra:
- "API Request:" - URL có đúng không?
- "API request error:" - Lỗi gì?
- "Current IP_ADDRESS:" - IP có đúng không?

## 📝 Lưu ý:

- IP có thể thay đổi khi reconnect WiFi
- Nếu IP thay đổi, cần cập nhật lại trong api.ts
- Hoặc chạy lại script `get_ip_address.bat` để lấy IP mới
