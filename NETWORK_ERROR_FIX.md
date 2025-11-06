# HƯỚNG DẪN SỬA LỖI "Network Request Failed"

## Nguyên nhân có thể:

1. **Backend không chạy** - Backend Spring Boot chưa được khởi động
2. **URL API không đúng** - URL không khớp với môi trường (emulator/device thật)
3. **CORS issue** - Backend chưa cấu hình CORS đúng
4. **Firewall/Network** - Firewall chặn kết nối

## GIẢI PHÁP:

### BƯỚC 1: Kiểm tra Backend có đang chạy không

1. Mở Command Prompt/Terminal
2. Chạy backend:
```bash
cd backend
./gradlew bootRun
```

3. Kiểm tra backend đã chạy:
- Mở browser và truy cập: `http://localhost:8080/api/auth/register`
- Hoặc kiểm tra console log có hiển thị: "Started BackendApplication"

### BƯỚC 2: Kiểm tra URL API trong app

#### Nếu chạy trên Android Emulator:
- URL: `http://10.0.2.2:8080/api` ✅ (Đã đúng)

#### Nếu chạy trên thiết bị thật (Android/iOS):
- Cần dùng IP thật của máy tính, không phải `localhost` hoặc `10.0.2.2`
- Tìm IP của máy tính:
  - **Windows**: Mở Command Prompt và chạy `ipconfig`
  - **Mac/Linux**: Chạy `ifconfig` hoặc `ip addr`
- Ví dụ: Nếu IP là `192.168.1.100`, URL sẽ là: `http://192.168.1.100:8080/api`

#### Nếu chạy trên Web:
- URL: `http://localhost:8080/api` ✅ (Đã đúng)

### BƯỚC 3: Cập nhật API URL cho thiết bị thật

1. Mở file: `prj-react-nation/services/api.ts`
2. Tìm dòng API_BASE_URL
3. Cập nhật theo IP của máy tính bạn:

```typescript
const API_BASE_URL = __DEV__ 
  ? Platform.OS === 'android' 
    ? "http://192.168.1.100:8080/api"  // Android device - THAY IP Ở ĐÂY
    : Platform.OS === 'ios'
    ? "http://192.168.1.100:8080/api"  // iOS device - THAY IP Ở ĐÂY
    : "http://localhost:8080/api"
  : "http://localhost:8080/api";
```

### BƯỚC 4: Kiểm tra Firewall

1. **Windows**: 
   - Mở Windows Firewall
   - Cho phép Java/Spring Boot qua firewall
   - Hoặc tắt firewall tạm thời để test

2. **Mac/Linux**:
   - Kiểm tra firewall settings
   - Cho phép port 8080

### BƯỚC 5: Kiểm tra Backend CORS

Backend đã được cấu hình CORS để cho phép tất cả origins. Nếu vẫn lỗi, kiểm tra:
- Backend có đang chạy trên port 8080?
- CORS configuration trong SecurityConfig.java đã đúng?

## CÁCH KIỂM TRA NHANH:

### Test backend từ browser:
Mở browser và truy cập:
```
http://localhost:8080/api/auth/register
```

Nếu thấy error JSON về "Method not allowed" = Backend đang chạy ✅
Nếu không kết nối được = Backend chưa chạy ❌

### Test từ app:
1. Mở Developer Console (F12 hoặc Cmd+Option+I)
2. Xem console logs khi gọi API
3. Kiểm tra:
   - "API Request:" - URL có đúng không?
   - "API request error:" - Lỗi gì?

## LƯU Ý:

- **Android Emulator**: Dùng `10.0.2.2` để trỏ về `localhost` của máy host
- **Thiết bị thật**: Dùng IP thật của máy tính, phải cùng mạng WiFi
- **Backend phải chạy trước khi test app**
- **Đảm bảo máy tính và thiết bị cùng một mạng WiFi**
