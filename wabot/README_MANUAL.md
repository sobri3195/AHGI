# 🤖 WhatsApp Bot - Manual Setup

Karena ada masalah dengan koneksi internet dan Chrome, berikut langkah-langkah untuk setup manual:

## 1. Download Chrome Portable
1. Download Chrome Portable dari: https://portableapps.com/apps/internet/google_chrome_portable
2. Extract ke folder `chrome_portable` di folder wabot
3. Pastikan ada file `GoogleChromePortable.exe` di folder `chrome_portable`

## 2. Download ChromeDriver
1. Download ChromeDriver dari: https://googlechromelabs.github.io/chrome-for-testing/
2. Extract ke folder `drivers` di folder wabot
3. Pastikan ada file `chromedriver.exe` di folder `drivers`

## 3. Setup Environment
1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Copy `config.env.example` ke `config.env` dan sesuaikan:
```bash
cp config.env.example config.env
```

## 4. Jalankan Bot
```bash
python whatsapp_bot_portable.py
```

## 5. Troubleshooting

### Jika ada error "Chrome already running"
1. Buka Task Manager
2. End task semua proses Chrome, ChromeDriver
3. Jalankan ulang bot

### Jika ada error "user-data-dir"
1. Hapus folder `chrome_data` jika ada
2. Jalankan ulang bot

### Jika ada error koneksi
1. Pastikan internet stabil
2. Coba gunakan hotspot/koneksi lain
3. Jalankan ulang bot

## 6. File yang Dibutuhkan

```
wabot/
├── chrome_portable/           # Chrome Portable
│   └── GoogleChromePortable.exe
├── drivers/                   # ChromeDriver
│   └── chromedriver.exe
├── storage/                  # Local storage
├── config.env               # Konfigurasi
└── whatsapp_bot_portable.py # Bot script
```

## 7. Bantuan

Jika masih ada masalah:
1. Pastikan Chrome dan ChromeDriver versinya sama
2. Coba restart komputer
3. Coba install Chrome normal (non-portable)
4. Hubungi developer untuk bantuan
