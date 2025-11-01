@echo off
REM MLM Network APK Build Script for Windows

setlocal enabledelayedexpansion

echo ================================
echo MLM Network APK Builder
echo ================================
echo.

REM Step 1: Check Node.js
echo [1/7] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js not found. Please install from https://nodejs.org/
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js installed: %NODE_VERSION%
echo.

REM Step 2: Check Java
echo [2/7] Checking Java installation...
java -version >nul 2>&1
if errorlevel 1 (
    echo Java not found. Please install JDK from https://www.oracle.com/java/technologies/downloads/
    exit /b 1
)
echo ✓ Java installed
echo.

REM Step 3: Check Android SDK
echo [3/7] Checking Android SDK...
if "%ANDROID_HOME%"=="" (
    echo ANDROID_HOME not set. Please set it:
    echo   setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\Sdk"
    exit /b 1
)
echo ✓ Android SDK found at: %ANDROID_HOME%
echo.

REM Step 4: Install dependencies
echo [4/7] Installing dependencies...
call npm install
echo ✓ Dependencies installed
echo.

REM Step 5: Build Next.js
echo [5/7] Building Next.js project...
call npm run build
echo ✓ Next.js build complete
echo.

REM Step 6: Setup Capacitor
echo [6/7] Setting up Capacitor...
call npm install -g @capacitor/cli
call npm install @capacitor/core @capacitor/android

if not exist "android" (
    echo Initializing Capacitor...
    call npx cap init --web-dir out --app-name "MLM Network" --app-id "com.mlmnetwork.app"
    call npx cap add android
) else (
    echo Capacitor already initialized
    call npx cap sync
)
echo ✓ Capacitor setup complete
echo.

REM Step 7: Build APK
echo [7/7] Building APK...
cd android
call gradlew.bat clean
call gradlew.bat assembleRelease
cd ..

set APK_PATH=android\app\build\outputs\apk\release\app-release.apk

if exist "%APK_PATH%" (
    echo ✓ APK generated successfully!
    echo.
    echo ================================
    echo BUILD SUCCESSFUL
    echo ================================
    echo APK Location: %APK_PATH%
    echo.
    echo Next steps:
    echo 1. To install on device via USB: adb install -r %APK_PATH%
    echo 2. To sign for production: Run 'sign-apk.bat'
    echo 3. To upload to Google Play: Use Play Console
) else (
    echo ✗ APK generation failed
    exit /b 1
)

pause
