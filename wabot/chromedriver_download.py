"""
Download ChromeDriver
"""

import os
import sys
import requests
import zipfile
from io import BytesIO

def download_chromedriver():
    """Download ChromeDriver for Windows"""
    print("\n📥 Downloading ChromeDriver...")
    
    try:
        # ChromeDriver version 119.0.6045.105 for Windows
        url = "https://edgedl.me.gvt1.com/edgedl/chrome/chrome-for-testing/119.0.6045.105/win64/chromedriver-win64.zip"
        
        print("⏳ Downloading from:", url)
        response = requests.get(url)
        
        if response.status_code == 200:
            # Extract zip
            print("📦 Extracting ChromeDriver...")
            with zipfile.ZipFile(BytesIO(response.content)) as zip_ref:
                zip_ref.extractall("drivers")
            
            print("✅ ChromeDriver downloaded and extracted to drivers/")
            return True
            
        else:
            print(f"❌ Download failed with status code: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Error downloading ChromeDriver: {e}")
        return False

if __name__ == "__main__":
    if not os.path.exists("drivers"):
        os.makedirs("drivers")
    
    if download_chromedriver():
        print("\n🎯 Next steps:")
        print("1. Run: python whatsapp_bot.py")
        print("2. Scan QR code with WhatsApp")
        print("3. Start chatting!")
    else:
        print("\n❌ Failed to download ChromeDriver")
        print("Please check your internet connection and try again")
