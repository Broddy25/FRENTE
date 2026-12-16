# Lochitaclub · La Termita — Compilador de APK para Android

Este paquete contiene tu aplicación web completa (con tus enlaces, título, contraseña e imágenes guardadas en el momento de exportar) lista para convertirse en un archivo **.apk** instalable en cualquier teléfono Android.

- **Nombre de la app:** Lochitaclub · La Termita
- **ID del paquete:** `com.lochitaclub.portal`
- **Archivo web incluido:** `www/index.html` (100% autónomo con todos los recursos integrados)

---

## Opción 1 · Generar el APK GRATIS en la nube (sin instalar nada en tu PC)

1. Crea una cuenta gratuita en **https://github.com** (si aún no tienes una).
2. Crea un repositorio nuevo (puede ser privado o público) y sube **todos los archivos y carpetas** de este ZIP (incluida la carpeta `.github/workflows`).
3. Abre la pestaña **Actions** del repositorio.
4. Verás ejecutándose el flujo **«Compilar APK Android»** (tarda unos 2–3 minutos).
5. Cuando aparezca en verde, entra al flujo y descarga el archivo **Artifacts → ...-Android-APK**.
6. Descomprime el archivo descargado y pasa `app-debug.apk` a tu teléfono Android para instalarlo.

---

## Opción 2 · Compilar el APK en tu computadora (con Android Studio)

Requisitos: **Node.js 18+**, **Java 17** y **Android Studio / Android SDK**.

- **En Windows:** haz doble clic en `compilar-apk.bat`.
- **En Mac / Linux:** abre la terminal en esta carpeta y ejecuta `bash compilar-apk.sh`.

El archivo final quedará en:
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Nota sobre los enlaces dentro del APK

Dentro de la app instalada en Android sigue funcionando el botón **Admin** (contraseña inicial `ABCD1234` o la que hayas guardado). Así podrás actualizar los enlaces de **INDIVIDUAL**, **COMANDITOS** y **CRM** en cualquier momento sin volver a compilar el APK.
