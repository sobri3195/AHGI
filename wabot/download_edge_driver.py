"""
Download Microsoft Edge WebDriver
"""

import os
import sys
import requests
import zipfile
from io import BytesIO

def download_edge_driver():
    """Download Edge WebDriver for Windows"""
    print("\n📥 Downloading Edge WebDriver...")
    
    try:
        # Edge WebDriver version 119.0.2151.58 for Windows
        url = "https://msedgedriver.azureedge.net/119.0.2151.58/edgedriver_win64.zip"
        
        print("⏳ Downloading from:", url)
        response = requests.get(url)
        
        if response.status_code == 200:
            # Extract zip
            print("📦 Extracting Edge WebDriver...")
            with zipfile.ZipFile(BytesIO(response.content)) as zip_ref:
                zip_ref.extractall("drivers")
            
            print("✅ Edge WebDriver downloaded and extracted to drivers/")
            return True
            
        else:
            print(f"❌ Download failed with status code: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Error downloading Edge WebDriver: {e}")
        return False

if __name__ == "__main__":
    if not os.path.exists("drivers"):
        os.makedirs("drivers")
    
    if download_edge_driver():
        print("\n🎯 Next steps:")
        print("1. Run: python whatsapp_bot.py")
        print("2. Scan QR code with WhatsApp")
        print("3. Start chatting!")
    else:
        print("\n❌ Failed to download Edge WebDriver")
        print("Please check your internet connection and try again")
