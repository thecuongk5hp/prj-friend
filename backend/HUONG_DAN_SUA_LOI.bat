REM ====================================================
REM HƯỚNG DẪN SỬA LỖI MYSQL PASSWORD
REM ====================================================
REM
REM Lỗi: Access denied for user 'root'@'localhost' (using password: NO)
REM
REM MySQL của bạn yêu cầu password nhưng trong application.properties 
REM password đang để trống.
REM
REM GIẢI PHÁP:
REM
REM CÁCH 1: Thêm password vào application.properties
REM   1. Mở file: backend\src\main\resources\application.properties
REM   2. Tìm dòng: spring.datasource.password=
REM   3. Thay bằng password của bạn, ví dụ: spring.datasource.password=123456
REM   4. Lưu file và khởi động lại backend
REM
REM CÁCH 2: Thiết lập MySQL không cần password (chỉ cho development)
REM   1. Mở Command Prompt
REM   2. Chạy: mysql -u root -p
REM   3. Nhập password hiện tại của MySQL
REM   4. Chạy các lệnh SQL:
REM      ALTER USER 'root'@'localhost' IDENTIFIED BY '';
REM      FLUSH PRIVILEGES;
REM   5. Kiểm tra: mysql -u root (nếu kết nối được = thành công)
REM   6. Giữ nguyên application.properties với password trống
REM
REM ====================================================
REM

@echo off
echo ====================================================
echo HƯỚNG DẪN SỬA LỖI MYSQL PASSWORD
echo ====================================================
echo.
echo Lỗi: Access denied for user 'root'@'localhost' (using password: NO)
echo.
echo MySQL của bạn yêu cầu password!
echo.
echo GIẢI PHÁP:
echo.
echo CÁCH 1: Thêm password vào application.properties
echo   1. Mở file: backend\src\main\resources\application.properties
echo   2. Tìm dòng: spring.datasource.password=
echo   3. Thay bằng password của bạn
echo      Ví dụ: spring.datasource.password=123456
echo   4. Lưu file và khởi động lại backend
echo.
echo CÁCH 2: Thiết lập MySQL không cần password
echo   1. Mở Command Prompt
echo   2. Chạy: mysql -u root -p
echo   3. Nhập password hiện tại
echo   4. Chạy: ALTER USER 'root'@'localhost' IDENTIFIED BY '';
echo   5. Chạy: FLUSH PRIVILEGES;
echo   6. Giữ nguyên application.properties với password trống
echo.
echo ====================================================
echo.
echo Bạn muốn mở file application.properties để sửa không?
set /p open_file="(Y/N): "
if /i "%open_file%"=="Y" (
    echo.
    echo Đang mở file application.properties...
    start notepad backend\src\main\resources\application.properties
)

echo.
pause
