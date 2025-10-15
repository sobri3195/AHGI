# 🏥 AHGI WhatsApp Bot

Bot WhatsApp berbasis AI untuk konsultasi kesehatan TB (Tuberkulosis) - **GRATIS & Tanpa WhatsApp Business API!**

## ✨ Fitur

- 🤖 **AI Gratis**: Menggunakan Hugging Face API (Mistral-7B)
- 💬 **Auto Reply**: Balas otomatis pesan masuk
- 💊 **Konsultasi TB**: Info obat, gejala, efek samping
- 🧠 **Smart AI**: Context-aware responses
- 📱 **WhatsApp Web**: Tidak perlu WhatsApp Business API
- 🔄 **Session Saved**: Tidak perlu scan QR setiap kali

## 📋 Requirements

- Python 3.8+
- Google Chrome Browser
- Nomor WhatsApp aktif
- Koneksi internet

## 🚀 Instalasi

### 1. Install Dependencies

```bash
cd wabot
```

### 2. Setup Environment (Opsional)

Copy `config.env.example` ke `config.env` dan sesuaikan:

```bash
cp config.env.example config.env
```

Edit `config.env`:
```env
HUGGINGFACE_API_KEY=hf_demo  # Atau daftar di huggingface.co untuk API key gratis
BOT_NAME=AHGI Assistant
AI_MODEL=mistralai/Mistral-7B-Instruct-v0.2
```

## 🎯 Cara Menggunakan

### Method 1: Jalankan Bot Langsung

```bash
python whatsapp_bot.py
```

### Method 2: Test AI Service Dulu

```bash
python ai_service.py
```

## 📱 Setup WhatsApp

1. **Jalankan bot**:
   ```bash
   python whatsapp_bot.py
   ```

2. **Scan QR Code**:
   - Browser Chrome akan otomatis terbuka
   - WhatsApp Web akan muncul dengan QR Code
   - Scan QR Code menggunakan HP Anda

3. **Bot Siap!**:
   - Bot akan mengirim pesan selamat datang (jika diminta)
   - Bot akan otomatis membalas semua pesan masuk
   - Kirim pesan dari HP lain untuk testing

## 💡 Cara Kerja

### Flow Bot:
```
User kirim pesan → Bot deteksi pesan baru → AI generate response → Bot kirim balasan
```

### Contoh Interaksi:

**User**: "Halo"
**Bot**: 
```
Halo! 👋 Saya AHGI Assistant, asisten kesehatan virtual Anda.

Saya siap membantu Anda dengan:
🏥 Informasi tentang TB dan pengobatan
💊 Pengingat jadwal minum obat
💬 Konsultasi gejala dan efek samping
🧠 Dukungan mental dan motivasi

Ada yang bisa saya bantu hari ini?
```

**User**: "Saya lupa minum obat, bagaimana?"
**Bot**:
```
💊 Pengingat Obat TB

Tidak apa-apa! Jika terlambat kurang dari 2 jam, minum sekarang juga.
Jika lebih dari 2 jam, konsultasikan dengan dokter Anda.

Tips agar tidak lupa:
✅ Set alarm di HP
✅ Minum di waktu yang sama setiap hari
✅ Simpan obat di tempat yang terlihat

Apakah Anda ingin saya bantu atur pengingat?
```

## 🎨 Fitur AI

Bot ini menggunakan AI dengan fallback system:

1. **Primary**: Hugging Face API (Mistral-7B) - Response cerdas & context-aware
2. **Fallback**: Pattern matching - Jika API tidak available

### Topik yang Dipahami Bot:

- ✅ Salam & greeting
- ✅ Obat & jadwal minum
- ✅ Gejala TB (batuk, demam, dll)
- ✅ Efek samping obat
- ✅ Dukungan mental
- ✅ Durasi pengobatan
- ✅ Tips kesehatan

## ⚙️ Konfigurasi

### WhatsApp Bot Settings

Di `whatsapp_bot.py`, Anda bisa customize:

```python
class AHGIWhatsAppBot:
    def __init__(self):
        self.bot_name = "AHGI Assistant"  # Nama bot
        self.check_interval = 5  # Interval cek pesan (detik)
```

### AI Settings

Di `config.env`:

```env
AI_MODEL=mistralai/Mistral-7B-Instruct-v0.2  # Model AI
AI_MAX_TOKENS=500  # Panjang response
AI_TEMPERATURE=0.7  # Kreativitas (0-1)
```

## 🔧 Troubleshooting

### Bot tidak bisa kirim pesan?
- Pastikan WhatsApp Web sudah login
- Cek nama kontak sudah benar
- Refresh browser (Ctrl+R)

### AI tidak merespon?
- Cek koneksi internet
- Coba restart bot
- Fallback system akan tetap jalan

### QR Code expired?
- Scan ulang QR Code
- Bot akan save session untuk next run

### Chrome error?
- Update Chrome ke versi terbaru
- Install ulang ChromeDriver: `pip install --upgrade webdriver-manager`

## 📊 Nomor Bot (Simulasi)

Bot ini menggunakan nomor WhatsApp Anda sendiri. Jadi nomor bot = nomor HP yang Anda login di WhatsApp Web.

**Contoh Setup**:
1. Gunakan HP Android/iPhone untuk scan QR
2. Nomor yang ter-login akan menjadi nomor bot
3. User lain bisa chat ke nomor tersebut
4. Bot akan auto-reply

## 🎯 Use Cases

### 1. Konsultasi Pasien TB
Pasien bisa tanya seputar:
- Cara minum obat
- Gejala yang dialami
- Efek samping
- Motivasi & dukungan

### 2. Reminder System
Bot bisa kirim reminder via schedule (implement sendiri):
```python
import schedule

def send_reminder():
    bot.send_message("Patient Name", bot.ai_service.get_medication_reminder())

schedule.every().day.at("08:00").do(send_reminder)
```

### 3. Health Tips Harian
Kirim tips kesehatan otomatis:
```python
tips = bot.ai_service.get_health_tips()
bot.send_message("Patient Name", tips)
```

## 🔒 Privacy & Security

- ✅ Bot berjalan di komputer lokal Anda
- ✅ Tidak ada data tersimpan di server eksternal
- ✅ Session WhatsApp disimpan lokal (`User_Data/`)
- ✅ AI menggunakan API publik (Hugging Face)

## 📝 Notes

- Bot harus tetap running untuk auto-reply
- Jangan logout dari WhatsApp Web saat bot jalan
- Session tersimpan, tidak perlu scan QR setiap restart
- Untuk production, gunakan VPS/server 24/7

## 🚀 Deploy ke Server (Opsional)

### Linux VPS:

```bash
# Install dependencies
sudo apt update
sudo apt install python3-pip chromium-browser chromium-chromedriver

# Install Python packages
pip3 install -r requirements.txt

# Run bot dengan screen/tmux
screen -S ahgi-bot
python3 whatsapp_bot.py

# Detach: Ctrl+A, D
```

### Docker (Advanced):

```dockerfile
FROM python:3.9
RUN apt-get update && apt-get install -y chromium chromium-driver
COPY . /app
WORKDIR /app
RUN pip install -r requirements.txt
CMD ["python", "whatsapp_bot.py"]
```

## 📞 Support

Jika ada masalah:
1. Check logs di terminal
2. Restart bot
3. Clear `User_Data/` folder dan scan QR ulang

## 📄 License

Free to use for educational and non-commercial purposes.

## 🙏 Credits

- **AI**: Hugging Face (Mistral-7B)
- **Automation**: Selenium WebDriver
- **Platform**: WhatsApp Web

---

**Dibuat dengan ❤️ untuk AHGI - AI-Driven Health Guardian for Indonesia**

🏥 Membantu pasien TB dengan teknologi AI yang mudah diakses!

