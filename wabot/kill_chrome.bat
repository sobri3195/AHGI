@echo off
echo Stopping Chrome processes...
taskkill /F /IM chrome.exe
taskkill /F /IM chromedriver.exe
echo Done!
