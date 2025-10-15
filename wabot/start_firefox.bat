@echo off
echo Stopping Firefox processes...
taskkill /F /IM firefox.exe
taskkill /F /IM geckodriver.exe

timeout /t 2 /nobreak

echo Starting WhatsApp QR Scanner...
python whatsapp_bot_firefox.py
