@echo off
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║                                                        ║
echo ║          🏥 AHGI WhatsApp Bot v1.0                    ║
echo ║          Starting Bot...                               ║
echo ║                                                        ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python tidak terinstall!
    echo 📥 Download Python dari: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo ✅ Python ditemukan
echo.

REM Check if requirements are installed
echo 📦 Mengecek dependencies...
pip show selenium >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Dependencies belum terinstall
    echo 📥 Installing dependencies...
    pip install -r requirements.txt
)

echo ✅ Dependencies ready
echo.

REM Run the bot
echo 🚀 Menjalankan AHGI WhatsApp Bot...
echo.
python whatsapp_bot.py

pause

