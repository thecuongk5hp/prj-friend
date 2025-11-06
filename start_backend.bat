@echo off
echo ====================================
echo KHỞI ĐỘNG BACKEND SPRING BOOT
echo ====================================
echo.

REM Di chuyển đến thư mục backend
cd backend

REM Kiểm tra thư mục backend tồn tại
if not exist "gradlew.bat" (
    echo [ERROR] Không tìm thấy gradlew.bat!
    echo Đảm bảo bạn đang ở thư mục đúng
    pause
    exit /b 1
)

echo Đang khởi động backend...
echo.
echo Lưu ý:
echo - Backend sẽ chạy trên: http://localhost:8080
echo - Tài khoản test sẽ được tạo tự động khi khởi động lần đầu
echo - Nhấn Ctrl+C để dừng backend
echo.
echo ====================================
echo.

REM Khởi động backend
gradlew.bat bootRun

pause
