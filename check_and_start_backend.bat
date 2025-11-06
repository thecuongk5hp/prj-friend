@echo off
echo ====================================
echo KIỂM TRA VÀ KHỞI ĐỘNG BACKEND
echo ====================================
echo.

REM Kiểm tra Java
echo [1/5] Kiểm tra Java...
java -version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Java không được tìm thấy!
    echo Vui lòng cài đặt Java JDK 17 hoặc cao hơn
    pause
    exit /b 1
) else (
    echo [OK] Java đã được cài đặt
    java -version
)
echo.

REM Kiểm tra MySQL
echo [2/5] Kiểm tra MySQL...
mysql --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] MySQL không được tìm thấy trong PATH
    echo Vui lòng đảm bảo MySQL đang chạy
) else (
    echo [OK] MySQL đã được cài đặt
    mysql --version
)
echo.

REM Kiểm tra port 8080
echo [3/5] Kiểm tra port 8080...
netstat -ano | findstr :8080 >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [WARNING] Port 8080 đang được sử dụng!
    echo Vui lòng đóng ứng dụng đang dùng port 8080
    echo.
    netstat -ano | findstr :8080
    echo.
) else (
    echo [OK] Port 8080 đang trống
)
echo.

REM Kiểm tra thư mục backend
echo [4/5] Kiểm tra thư mục backend...
if not exist "backend" (
    echo [ERROR] Không tìm thấy thư mục backend!
    pause
    exit /b 1
) else (
    echo [OK] Thư mục backend tồn tại
)
echo.

REM Kiểm tra application.properties
echo [5/5] Kiểm tra application.properties...
if not exist "backend\src\main\resources\application.properties" (
    echo [ERROR] Không tìm thấy application.properties!
    pause
    exit /b 1
) else (
    echo [OK] File application.properties tồn tại
)
echo.

echo ====================================
echo KIỂM TRA HOÀN TẤT
echo ====================================
echo.
echo Bạn có muốn khởi động backend không?
set /p start_backend="(Y/N): "

if /i "%start_backend%"=="Y" (
    echo.
    echo Đang khởi động backend...
    echo.
    cd backend
    gradlew.bat bootRun
) else (
    echo.
    echo Để khởi động backend sau, chạy:
    echo   cd backend
    echo   gradlew.bat bootRun
    echo.
    pause
    exit /b 0
)
