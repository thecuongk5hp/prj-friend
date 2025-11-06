# Hướng dẫn cài đặt và thiết lập

## Các file đã được tạo:

### 1. Context/Auth
- `contexts/AuthContext.tsx` - Quản lý trạng thái đăng nhập/đăng xuất

### 2. Layout files
- `app/_layout.tsx` - Root layout với logic điều hướng mặc định
- `app/(tabs)/_layout.tsx` - Tab navigation layout

### 3. Tab screens
- `app/(tabs)/home.tsx` - Trang chủ (đã có sẵn)
- `app/(tabs)/messages.tsx` - Trang tin nhắn (mới)
- `app/(tabs)/contacts.tsx` - Trang danh bạ (mới)
- `app/(tabs)/settings.tsx` - Trang cài đặt (mới)

## Cài đặt package cần thiết:

Bạn cần cài đặt AsyncStorage để lưu trữ trạng thái đăng nhập:

```bash
npm install @react-native-async-storage/async-storage
```

hoặc

```bash
yarn add @react-native-async-storage/async-storage
```

## Cách hoạt động:

1. **Điều hướng mặc định:**
   - Khi ứng dụng khởi động, kiểm tra trạng thái đăng nhập từ AsyncStorage
   - Nếu chưa đăng nhập → tự động chuyển đến trang đăng ký (`/(auth)/register`)
   - Nếu đã đăng nhập → tự động chuyển đến trang chủ (`/(tabs)/home`)

2. **Tab Navigation:**
   - 4 tabs: Trang chủ, Tin nhắn, Danh bạ, Cài đặt
   - Tab bar ở dưới cùng với icons từ Ionicons
   - Màu active: #00a5ff

3. **Authentication:**
   - Đăng nhập: Lưu thông tin user vào AsyncStorage
   - Đăng xuất: Xóa thông tin user khỏi AsyncStorage
   - Tự động điều hướng sau khi đăng nhập/đăng xuất

## Lưu ý:

- File `contexts/AuthContext.tsx` sử dụng AsyncStorage để lưu trữ trạng thái
- Các màn hình login và register đã được tích hợp với AuthContext
- Trang settings có chức năng đăng xuất

