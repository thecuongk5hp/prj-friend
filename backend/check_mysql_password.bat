@echo off
REM Script kiểm tra và hướng dẫn sửa lỗi MySQL password
echo ====================================
echo Kiểm tra MySQL Connection
echo ====================================
echo.

echo Đang kiểm tra kết nối MySQL...
echo.

REM Kiểm tra kết nối không password
mysql -u root -e "SELECT 1;" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] MySQL kết nối thành công KHÔNG CẦN password
    echo.
    echo Bạn có thể giữ nguyên application.properties với password rỗng
    echo.
    pause
    exit /b 0
)

echo [WARNING] Kết nối không password thất bại
echo.

REM Kiểm tra kết nối có password
echo Đang kiểm tra kết nối với password...
echo Vui lòng nhập password MySQL của bạn (hoặc nhấn Enter để bỏ qua):
set /p mysql_password="Password: "

if "%mysql_password%"=="" (
    echo.
    echo Bạn chưa nhập password. Vui lòng chọn một trong các cách sau:
    echo.
    echo Cách 1: Thiết lập MySQL không cần password
    echo   1. Chạy: mysql -u root -p
    echo   2. Nhập password hiện tại
    echo   3. Chạy: ALTER USER 'root'@'localhost' IDENTIFIED BY '';
    echo   4. Chạy: FLUSH PRIVILEGES;
    echo.
    echo Cách 2: Thêm password vào application.properties
    echo   1. Mở: backend\src\main\resources\application.properties
    echo   2. Thay: spring.datasource.password=
    echo   3. Bằng: spring.datasource.password=your_password_here
    echo.
    pause
    exit /b 1
)

mysql -u root -p%mysql_password% -e "SELECT 1;" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo.
    echo [SUCCESS] MySQL kết nối thành công với password!
    echo.
    echo Bạn cần cập nhật file application.properties:
    echo.
    echo Vui lòng mở file: backend\src\main\resources\application.properties
    echo Và thay dòng:
    echo   spring.datasource.password=
    echo Thành:
    echo   spring.datasource.password=%mysql_password%
    echo.
) else (
    echo.
    echo [ERROR] Không thể kết nối với password này!
    echo Vui lòng kiểm tra lại password hoặc MySQL server đang chạy.
    echo.
)

pause
