# 📖 AHGI QuickScreen - User Guide

Panduan lengkap penggunaan Chrome Extension AHGI QuickScreen untuk petugas kesehatan.

## 📋 Daftar Isi

1. [Pendahuluan](#pendahuluan)
2. [Quick Start](#quick-start)
3. [Fitur Utama](#fitur-utama)
4. [Workflow Screening](#workflow-screening)
5. [Tips & Best Practices](#tips--best-practices)
6. [FAQ](#faq)
7. [Troubleshooting](#troubleshooting)

## 🎯 Pendahuluan

AHGI QuickScreen adalah Chrome Extension yang memudahkan petugas kesehatan melakukan screening TB dengan bantuan AI, langsung dari browser tanpa perlu membuka aplikasi terpisah.

### Siapa yang Menggunakan?

- ✅ Petugas Puskesmas
- ✅ Tenaga Kesehatan di Faskes
- ✅ Dokter umum
- ✅ Perawat
- ✅ Bidan yang menangani TB

### Keunggulan

- ⚡ Cepat - Analisis dalam hitungan detik
- 🎯 Akurat - AI trained dengan dataset besar
- 📱 Ringan - Tidak memberatkan sistem
- 🔄 Auto Sync - Data otomatis tersinkronisasi
- 📊 Dashboard - Monitoring real-time

## 🚀 Quick Start

### Langkah Pertama

1. **Install Extension** (lihat INSTALLATION.md)
2. **Pin ke Toolbar**
   - Click icon puzzle di Chrome
   - Click pin pada AHGI QuickScreen
3. **Configure Settings**
   - Click icon extension
   - Click ⚙️ Settings
   - Set API endpoint dan token
   - Save

### Screening Pertama

1. Click icon AHGI QuickScreen
2. Masukkan data pasien:
   - Patient ID: Nomor rekam medis
   - Nama Pasien: Nama lengkap
3. Upload file (pilih salah satu atau keduanya):
   - 🎤 Cough Audio
   - 📷 Chest X-Ray
4. Click "🔍 Analyze dengan AI"
5. Tunggu hasil (biasanya < 10 detik)
6. Lihat hasil di tab "Results"

## 🎨 Fitur Utama

### 1. Upload & Analysis

#### Cough Audio Upload

**Format yang didukung:**
- MP3, WAV, M4A, OGG
- Max size: 10MB
- Duration: 5-30 detik recommended

**Tips recording:**
1. Gunakan microphone yang jernih
2. Hindari background noise
3. Minta pasien batuk 3-5 kali
4. Recording di ruangan yang tenang

**Cara upload:**
```
1. Click "Upload Audio"
2. Pilih file dari komputer
3. File name akan muncul jika sukses
4. Proceed ke analyze
```

#### Chest X-Ray Upload

**Format yang didukung:**
- JPG, PNG, DICOM
- Max size: 10MB
- Resolution: 512x512px minimum

**Tips X-Ray:**
1. Pastikan foto jelas, tidak blur
2. Whole chest view (PA/AP)
3. Good contrast
4. No text overlay

**Cara upload:**
```
1. Click "Upload X-Ray"
2. Pilih file dari komputer
3. Preview thumbnail akan muncul
4. Proceed ke analyze
```

### 2. TB Questionnaire

Kuesioner screening TB standar WHO.

**Pertanyaan:**

1. **Batuk lebih dari 2 minggu?**
   - Ya: +30 points
   - Tidak: 0 points

2. **Demam/Keringat malam?**
   - Ya: +20 points
   - Tidak: 0 points

3. **Penurunan berat badan?**
   - Ya: +20 points
   - Tidak: 0 points

4. **Kontak dengan pasien TB?**
   - Ya: +20 points
   - Tidak: 0 points

5. **Riwayat TB sebelumnya?**
   - Ya: +10 points
   - Tidak: 0 points

**Risk Score:**
- 0-40: Low Risk (Hijau)
- 41-69: Medium Risk (Kuning)
- 70-100: High Risk (Merah)

**Cara mengisi:**
```
1. Buka tab "Kuesioner"
2. Jawab semua pertanyaan
3. Click "Submit Kuesioner"
4. Hasil langsung tampil di tab "Results"
```

### 3. Mini Dashboard

Dashboard mini di bagian atas menampilkan statistik real-time:

**Active Patients**
- Jumlah pasien unik yang di-screening
- Updated setiap kali ada screening baru

**Adherence Rate**
- Persentase kepatuhan pengobatan
- Data dari sistem backend

**High Risk Cases** 
- Jumlah kasus berisiko tinggi
- Ditandai dengan warna merah
- Alert otomatis jika ada kasus baru

**Cara membaca:**
```
🟢 Hijau: Normal
🟡 Kuning: Perlu perhatian
🔴 Merah: Urgent, perlu follow-up segera
```

### 4. Results Tab

Menampilkan semua hasil screening.

**Informasi yang ditampilkan:**
- Patient ID & Name
- Risk Score (%)
- Risk Level badge (High/Medium/Low)
- Type (AI Analysis / Questionnaire)
- Timestamp
- Recommendations

**Color coding:**
- 🔴 Red badge: High Risk (≥70%)
- 🟡 Yellow badge: Medium Risk (40-69%)
- 🟢 Green badge: Low Risk (<40%)

**Actions:**
```
- Click result card untuk detail
- Export hasil ke PDF
- Share ke SATUSEHAT (jika enabled)
```

### 5. Notifications

**Jenis notifikasi:**

1. **High Risk Alert**
   - Triggered saat ada kasus high risk
   - Priority: HIGH
   - Browser notification + sound

2. **Follow-up Reminder**
   - Reminder untuk follow-up pasien
   - Priority: MEDIUM

3. **Sync Status**
   - Update saat sync selesai
   - Priority: LOW

**Cara melihat:**
```
1. Click icon 🔔 di footer
2. Panel notifikasi terbuka
3. Notifikasi urgent ditandai merah
4. Click notifikasi untuk detail
```

**Settings:**
```
⚙️ Settings → Notifications
- Enable/disable notifications
- Toggle high risk alerts
- Enable/disable sound
```

### 6. Auto Sync

**Cara kerja:**
- Background sync setiap 30 menit (default)
- Sync ke backend API
- Optional sync ke SATUSEHAT
- Status visible di header

**Status indicators:**
- 🟢 Green dot: Synced
- 🟡 Yellow dot: Syncing...
- 🔴 Red dot: Sync error

**Manual sync:**
```
Click icon 🔄 di footer
```

## 📋 Workflow Screening

### Scenario 1: Walk-in Patient

```
1. Patient datang ke Puskesmas
2. Petugas buka AHGI QuickScreen
3. Input Patient ID (dari kartu)
4. Input nama pasien
5. Pilih metode screening:
   - Jika ada X-ray: Upload X-ray
   - Jika tidak: Isi kuesioner atau record cough
6. Click "Analyze"
7. Tunggu hasil (5-10 detik)
8. Lihat risk score:
   - Low: Edukasi, monitor
   - Medium: Lab examination
   - High: Rujuk segera
9. Data otomatis sync ke sistem
```

### Scenario 2: Contact Tracing

```
1. Dari list kontak pasien TB
2. Buka AHGI QuickScreen
3. Input data kontak
4. Isi kuesioner screening
5. Jika ada gejala:
   - Upload cough audio
   - Atau schedule X-ray
6. Analyze
7. Follow-up sesuai hasil
8. Track di dashboard
```

### Scenario 3: Mass Screening

```
1. Setup screening booth
2. Prepare forms dengan QR code
3. Per pasien:
   - Scan QR → auto-fill data
   - Quick questionnaire
   - Optional: cough recording
   - Click analyze
4. Sort hasil by risk level
5. High risk → immediate referral
6. Medium risk → schedule lab
7. Low risk → education
8. Export semua hasil end of day
```

## 💡 Tips & Best Practices

### Recording Cough Audio

✅ **DO:**
- Use good quality microphone
- Record di ruangan tenang
- Minta pasien duduk rileks
- 3-5 kali batuk cukup
- Check audio quality before upload

❌ **DON'T:**
- Record di tempat bising
- Terlalu dekat/jauh dari mic
- Recording terlalu pendek (<5 detik)
- Multiple voices dalam satu file

### X-Ray Upload

✅ **DO:**
- Gunakan foto PA/AP chest
- Resolusi minimal 512x512px
- Format JPG atau PNG
- File dari sistem PACS jika ada
- Check clarity sebelum upload

❌ **DON'T:**
- Upload foto lateral chest
- Low resolution (<256px)
- Foto blur atau gelap
- Include patient info in image

### Data Entry

✅ **DO:**
- Gunakan Patient ID konsisten
- Nama lengkap sesuai KTP
- Double-check sebelum submit
- Save data locally jika offline

❌ **DON'T:**
- Typo di Patient ID
- Partial name saja
- Skip required fields
- Upload data duplicate

### Sync Management

✅ **DO:**
- Manual sync setiap shift selesai
- Check sync status regularly
- Export data weekly sebagai backup
- Monitor notification badge

❌ **DON'T:**
- Disable auto sync
- Ignore sync errors
- Let data pile up locally
- Clear data sebelum sync

## ❓ FAQ

### General

**Q: Apakah extension ini gratis?**
A: Ya, gratis untuk petugas kesehatan yang terdaftar di program AHGI.

**Q: Apakah perlu internet connection?**
A: Ya, untuk AI analysis dan sync. Tapi bisa input data offline dan sync later.

**Q: Berapa lama hasil keluar?**
A: Biasanya 5-10 detik untuk analysis, tergantung connection speed.

**Q: Apakah data aman?**
A: Ya, semua data terenkripsi dan comply dengan peraturan data protection.

### Technical

**Q: Extension tidak muncul?**
A: Check Developer Mode enabled di chrome://extensions/

**Q: Upload gagal?**
A: Check file format dan size. Max 10MB, format audio/* atau image/*.

**Q: Sync error terus?**
A: Check API endpoint dan auth token di Settings. Test connection.

**Q: Notifications tidak muncul?**
A: Enable notifications di Chrome Settings → Privacy → Notifications.

### Medical

**Q: Apakah hasil AI 100% akurat?**
A: AI memiliki accuracy >90%, tapi tetap perlu konfirmasi lab untuk diagnosis definitif.

**Q: Bagaimana jika hasil contradictive?**
A: Prioritaskan lab examination. AI hanya screening tool, bukan diagnosis.

**Q: Boleh screening anak-anak?**
A: Ya, tapi model AI di-train mostly untuk adult. Extra caution untuk pediatric.

## 🔧 Troubleshooting

### Extension Issues

**Problem**: Extension crash atau freeze

**Solutions**:
```
1. Close popup
2. chrome://extensions/
3. Click "Reload" button
4. If persists, remove dan reinstall
5. Check Chrome console for errors
```

**Problem**: Buttons tidak respond

**Solutions**:
```
1. Refresh extension
2. Check internet connection
3. Clear browser cache
4. Restart Chrome
```

### Upload Issues

**Problem**: Cannot upload file

**Solutions**:
```
1. Check file format (audio/*, image/*)
2. Check file size (<10MB)
3. Try different file
4. Check file permissions
5. Try different browser
```

**Problem**: Upload stuck at "Uploading..."

**Solutions**:
```
1. Check internet speed
2. Try smaller file
3. Restart extension
4. Manual sync
5. Contact support if persists
```

### Sync Issues

**Problem**: Sync failed

**Solutions**:
```
1. Check internet connection
2. Verify API endpoint di Settings
3. Verify auth token valid
4. Test connection
5. Manual sync
6. Check backend server status
```

**Problem**: Data tidak muncul di dashboard

**Solutions**:
```
1. Force sync (click 🔄)
2. Refresh extension
3. Check data di Results tab
4. Verify sync status
5. Contact IT support
```

### Result Issues

**Problem**: No result setelah analyze

**Solutions**:
```
1. Check API response di DevTools
2. Verify file uploaded correctly
3. Check patient data filled
4. Try manual analyze
5. Check backend logs
```

**Problem**: Result tidak sesuai ekspektasi

**Solutions**:
```
1. Re-upload dengan file yang better quality
2. Combine multiple methods (audio + X-ray)
3. Cross-check dengan questionnaire
4. Consult dengan supervisor
5. Report ke AI team untuk review
```

## 📞 Support

Butuh bantuan lebih lanjut?

**Email**: support@ahgi.id
**WhatsApp**: +62-xxx-xxxx-xxxx
**Documentation**: https://docs.ahgi.id
**Video Tutorial**: https://youtube.com/@ahgi
**Training**: https://training.ahgi.id

---

**Happy Screening! 🎉**

*Bersama melawan TB di Indonesia*

