@echo off
setlocal enabledelayedexpansion
REM Script lấy IP của máy tính để cấu hình API URL cho thiết bị thật
echo ====================================
echo Tìm IP của máy tính
echo ====================================
echo.

REM Lấy IPv4 của máy tính (không phải localhost)
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
    set IP=!IP: =!
    if not "!IP!"=="127.0.0.1" (
        echo IPv4 Address: !IP!
        set FOUND=!IP!
    )
)

echo.
echo ====================================
echo IP ADDRESS CỦA BẠN: %FOUND%
echo ====================================
echo.
echo HƯỚNG DẪN CẬP NHẬT:
echo.
echo 1. Mở file: prj-react-nation\services\api.ts
echo.
echo 2. Tìm dòng: const IP_ADDRESS = "192.168.1.100";
echo.
echo 3. Thay bằng IP của bạn: const IP_ADDRESS = "%FOUND%";
echo.
echo 4. Đảm bảo:
echo    - Backend đang chạy trên port 8080
echo    - Máy tính và thiết bị cùng một mạng WiFi
echo    - Firewall không chặn port 8080
echo.
echo 5. Khởi động lại app
echo.
echo ====================================
echo.
echo Bạn có muốn mở file api.ts để sửa không?
set /p open_file="(Y/N): "
if /i "!open_file!"=="Y" (
    echo.
    echo Đang mở file api.ts...
    code "prj-react-nation\services\api.ts"
    REM Hoặc dùng notepad nếu không có VS Code:
    REM start notepad "prj-react-nation\services\api.ts"
)

echo.
pause
