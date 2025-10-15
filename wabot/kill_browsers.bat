@echo off
echo Stopping browser processes...
taskkill /F /IM chrome.exe
taskkill /F /IM firefox.exe
taskkill /F /IM msedge.exe
taskkill /F /IM chromedriver.exe
taskkill /F /IM geckodriver.exe
taskkill /F /IM msedgedriver.exe
echo Done!
