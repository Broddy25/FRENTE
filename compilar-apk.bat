@echo off
setlocal
echo ====================================================
echo   Compilando APK Android (Capacitor + Gradle)
echo ====================================================
echo.
call npm install
if errorlevel 1 goto :error

if not exist android (
  call npx cap add android
  if errorlevel 1 goto :error
)

call node scripts/apply-icon.mjs
call npx cap sync android
if errorlevel 1 goto :error

cd android
call gradlew.bat assembleDebug
if errorlevel 1 goto :error

echo.
echo ====================================================
echo   APK GENERADO CON EXITO:
echo   android\app\build\outputs\apk\debug\app-debug.apk
echo ====================================================
pause
exit /b 0

:error
echo.
echo Error al compilar. Verifica tener instalado Node.js, Java 17 y Android SDK.
pause
exit /b 1
