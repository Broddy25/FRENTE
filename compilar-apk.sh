#!/usr/bin/env bash
set -euo pipefail

echo "Instalando dependencias de Capacitor..."
npm install

if [ ! -d "android" ]; then
  npx cap add android
fi

node scripts/apply-icon.mjs
npx cap sync android

cd android
chmod +x gradlew
./gradlew assembleDebug

echo ""
echo "APK listo en:"
echo "  android/app/build/outputs/apk/debug/app-debug.apk"
