# LỖI "Public Key Retrieval is not allowed" - ĐÃ SỬA

## Lỗi:
```
Public Key Retrieval is not allowed
```

## Nguyên nhân:
MySQL 8+ sử dụng `caching_sha2_password` authentication và yêu cầu cho phép public key retrieval.

## Giải pháp đã áp dụng:
Đã thêm tham số `allowPublicKeyRetrieval=true` vào JDBC URL trong `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/social_app?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&characterEncoding=UTF-8&allowPublicKeyRetrieval=true
```

## Các tham số trong JDBC URL:

- `createDatabaseIfNotExist=true` - Tự động tạo database nếu chưa có
- `useSSL=false` - Tắt SSL (cho development)
- `serverTimezone=UTC` - Múi giờ UTC
- `characterEncoding=UTF-8` - Encoding UTF-8
- `allowPublicKeyRetrieval=true` - Cho phép lấy public key (cần cho MySQL 8+)

## Sau khi sửa:

1. Lưu file `application.properties`
2. Khởi động lại backend trong IntelliJ
3. Backend sẽ kết nối được với MySQL

## Kiểm tra:

Khi backend chạy thành công, bạn sẽ thấy:
```
Started BackendApplication in X.XXX seconds
```

Và các bảng sẽ được tự động tạo bởi Hibernate.
