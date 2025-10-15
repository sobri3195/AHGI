# 🚀 Quick Start Guide - AHGI WhatsApp Bot

## 5 Menit Setup!

### Step 1: Install Dependencies (2 menit)

```bash
cd wabot
pip install -r requirements.txt
```

**Note Windows**: Pastikan Python sudah di PATH!

### Step 2: Jalankan Bot (1 menit)

**Windows:**
```bash
run_bot.bat
```

**Linux/Mac:**
```bash
chmod +x run_bot.sh
./run_bot.sh
```

**Atau manual:**
```bash
python whatsapp_bot.py
```

### Step 3: Scan QR Code (30 detik)

1. Browser Chrome akan otomatis terbuka
2. Scan QR Code dengan HP Anda
3. Tunggu login berhasil (ada notifikasi ✅)

### Step 4: Test Bot (30 detik)

1. Dari HP lain, kirim pesan ke nomor WA yang sudah login
2. Ketik: "Halo"
3. Bot akan otomatis membalas!

### Step 5: Bot Siap! (1 detik) ✅

Bot sekarang akan otomatis membalas semua pesan masuk!

---

## 🧪 Test Mode

Ingin test AI tanpa WhatsApp dulu?

```bash
python test_ai.py
```

Pilih mode:
1. **Auto Test**: Lihat semua contoh response
2. **Interactive**: Chat langsung dengan AI

---

## ⏰ Bot dengan Reminder

Ingin bot kirim pengingat obat otomatis?

```bash
python scheduler_bot.py
```

Setup:
1. Pilih "Quick Setup" untuk testing
2. Masukkan nama kontak
3. Bot akan kirim reminder jam 08:00 & 20:00
4. Plus daily tips jam 07:00!

---

## 📱 Contoh Interaksi

### Greeting
**User**: "Halo"
**Bot**: *Pesan welcome dengan menu*

### Tanya Obat
**User**: "Kapan minum obat?"
**Bot**: *Info jadwal & tips minum obat*

### Tanya Gejala
**User**: "Saya batuk terus"
**Bot**: *Info gejala TB & saran*

### Efek Samping
**User**: "Saya mual"
**Bot**: *Info efek samping & kapan harus ke dokter*

### Motivasi
**User**: "Saya lelah"
**Bot**: *Dukungan mental & motivasi*

---

## 🔧 Troubleshooting Cepat

### Bot tidak jalan?
```bash
pip install --upgrade selenium webdriver-manager
```

### QR expired?
Scan ulang, session akan tersimpan untuk next run

### Chrome error?
Update Chrome ke versi terbaru

---

## 🎯 Tips Pro

1. **Save Session**: Bot akan ingat login, tidak perlu scan QR lagi
2. **Multiple Contacts**: Bot bisa balas banyak kontak sekaligus
3. **Customize AI**: Edit `ai_service.py` untuk custom responses
4. **Auto Reminder**: Gunakan `scheduler_bot.py` untuk reminder otomatis
5. **24/7 Running**: Deploy ke VPS untuk bot yang always online

---

## 📞 Need Help?

- Check `README.md` untuk dokumentasi lengkap
- Run `python test_ai.py` untuk test AI
- Check terminal logs untuk error details

---

**Selamat mencoba! 🎉**

Bot siap membantu pasien TB 24/7! 💊🏥

