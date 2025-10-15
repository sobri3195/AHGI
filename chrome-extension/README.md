# 🌐 AHGI QuickScreen - Chrome Extension

Chrome Extension untuk screening TB cepat oleh petugas kesehatan dengan AI analysis real-time.

## 🎯 Fitur Utama

### 1. Upload & Analysis
- **Cough Audio Upload**: Upload dan analisis suara batuk pasien dengan AI
- **Chest X-Ray Upload**: Upload dan analisis foto rontgen dada
- **Kuesioner TB**: Formulir screening TB standar
- **AI Risk Score**: Hasil analisis otomatis dengan risk level (High/Medium/Low)

### 2. Mini Dashboard
- Active Patients count
- Adherence Rate monitoring
- High Risk Cases alert
- Real-time statistics

### 3. Notifications
- Real-time alerts untuk high-risk cases
- Browser notifications untuk follow-up
- Notification history

### 4. Auto Sync
- Sinkronisasi otomatis ke Admin Panel
- Integrasi dengan SATUSEHAT (optional)
- Background sync setiap 30 menit

## 📦 Instalasi

### Development Mode

1. **Download/Clone folder ini**

2. **Buka Chrome Extensions**
   ```
   chrome://extensions/
   ```

3. **Enable Developer Mode**
   - Toggle switch di kanan atas

4. **Load Extension**
   - Click "Load unpacked"
   - Pilih folder `chrome-extension`

5. **Pin Extension**
   - Click icon extensions (puzzle piece)
   - Pin "AHGI QuickScreen"

### Production Build (Coming Soon)
Extension akan tersedia di Chrome Web Store setelah review.

## 🚀 Cara Penggunaan

### 1. Upload Data Pasien

1. Click icon AHGI QuickScreen di toolbar
2. Masukkan Patient ID dan Nama
3. Upload Cough Audio atau Chest X-Ray
4. Click "Analyze dengan AI"
5. Tunggu hasil analisis

### 2. Mengisi Kuesioner TB

1. Buka tab "Kuesioner"
2. Jawab semua pertanyaan screening
3. Click "Submit Kuesioner"
4. Lihat hasil di tab "Results"

### 3. Melihat Hasil

1. Buka tab "Results"
2. Semua hasil screening tersimpan di sini
3. High risk cases ditandai dengan warna merah
4. Detail lengkap termasuk recommendations

### 4. Notifications

1. Click icon 🔔 di footer
2. Lihat semua notifikasi terbaru
3. High-risk cases akan trigger browser notification

### 5. Sync Data

1. Click icon 🔄 untuk manual sync
2. Auto sync berjalan setiap 30 menit
3. Status sync terlihat di header (Ready/Syncing/Synced)

## ⚙️ Settings

Click icon ⚙️ untuk mengakses pengaturan:

- **SATUSEHAT Integration**: Enable/disable sync ke SATUSEHAT
- **Auto Sync**: Toggle automatic synchronization
- **Notifications**: Enable/disable alerts
- **Sync Interval**: Atur interval sync (default: 30 menit)
- **API Endpoint**: Configure backend API URL
- **Auth Token**: Set authentication token

## 🔌 API Integration

### Backend API Requirements

Extension ini membutuhkan backend API dengan endpoints berikut:

#### 1. AI Screening API
```
POST /api/ai-screening
Content-Type: multipart/form-data
Authorization: Bearer {token}

Body:
- patientId: string
- patientName: string
- coughAudio: file (optional)
- chestXray: file (optional)

Response:
{
  "patientId": "P001",
  "patientName": "John Doe",
  "riskScore": 75,
  "riskLevel": "high",
  "recommendations": "Rujuk ke laboratorium untuk pemeriksaan sputum",
  "timestamp": "2025-10-12T10:30:00Z"
}
```

#### 2. Sync API
```
POST /api/sync
Content-Type: application/json
Authorization: Bearer {token}

Body:
{
  "results": [
    {
      "patientId": "P001",
      "patientName": "John Doe",
      "riskScore": 75,
      "riskLevel": "high",
      "timestamp": "2025-10-12T10:30:00Z"
    }
  ]
}

Response:
{
  "success": true,
  "synced": 5
}
```

#### 3. Statistics API (Optional)
```
GET /api/screening-stats
Authorization: Bearer {token}

Response:
{
  "activePatients": 120,
  "adherenceRate": 85,
  "highRiskCases": 8
}
```

### SATUSEHAT Integration

Jika enable SATUSEHAT sync, data akan dikirim ke:
```
POST https://api-satusehat.kemkes.go.id/fhir-r4/v1/Observation
Authorization: Bearer {satusehat_token}
Content-Type: application/json

Body: FHIR R4 Observation resource
```

## 📊 Data Storage

Extension menggunakan Chrome Storage API:

- **Local Storage**: Menyimpan hasil screening (max 50 results)
- **Sync Storage**: Settings dan preferences
- **Session Storage**: Temporary data

Data akan otomatis sync ke backend setiap 30 menit atau manual sync.

## 🎨 Customization

### Mengubah API Endpoint

Edit file `popup/popup.js`:
```javascript
const API_BASE_URL = 'https://your-api-endpoint.com/api';
```

### Mengubah Sync Interval

Edit file `background/background.js`:
```javascript
chrome.alarms.create('syncData', {
  periodInMinutes: 60 // ubah ke interval yang diinginkan
});
```

### Styling

Edit file `popup/popup.css` untuk customize tampilan.

## 🔒 Security

- Auth token disimpan terenkripsi di Chrome Storage
- HTTPS required untuk production
- Content Security Policy applied
- No sensitive data stored locally (auto-purge after sync)

## 🐛 Troubleshooting

### Extension tidak muncul
- Pastikan Developer Mode enabled
- Reload extension di chrome://extensions/

### Upload gagal
- Check file format (audio/*, image/* only)
- Check file size (max 10MB)
- Check internet connection

### Sync error
- Verify API endpoint accessible
- Check auth token valid
- Check network connection

### Notifications tidak muncul
- Enable notifications di Chrome Settings
- Check extension permissions
- Restart browser

## 📝 Development

### File Structure
```
chrome-extension/
├── manifest.json          # Extension manifest
├── popup/
│   ├── popup.html        # Popup UI
│   ├── popup.css         # Styles
│   └── popup.js          # Main logic
├── background/
│   └── background.js     # Background service worker
├── icons/
│   ├── icon16.png       # 16x16 icon
│   ├── icon32.png       # 32x32 icon
│   ├── icon48.png       # 48x48 icon
│   └── icon128.png      # 128x128 icon
└── README.md            # Documentation
```

### Adding New Features

1. Update `manifest.json` jika perlu permissions baru
2. Add UI di `popup/popup.html`
3. Add styles di `popup/popup.css`
4. Add logic di `popup/popup.js`
5. Update `background.js` untuk background tasks

### Testing

1. Load extension di Chrome
2. Open DevTools (F12) pada popup
3. Check console untuk errors
4. Test semua fitur

### Building for Production

1. Remove console.log statements
2. Minify JavaScript files
3. Optimize images
4. Update version di manifest.json
5. Create .zip file untuk Chrome Web Store

## 🚢 Deployment

### Chrome Web Store

1. Create developer account di [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/)
2. Pay one-time registration fee ($5)
3. Prepare assets:
   - Icons (128x128, 48x48, 16x16)
   - Screenshots (1280x800 or 640x400)
   - Promotional images
4. Upload .zip file
5. Fill metadata (description, category, etc)
6. Submit for review
7. Wait for approval (1-3 days)

## 📄 License

Copyright © 2025 AI Health Guardian Indonesia (AHGI)

## 🤝 Support

Untuk support atau pertanyaan:
- Email: support@ahgi.id
- WhatsApp: +62-xxx-xxxx-xxxx
- Documentation: https://docs.ahgi.id

## 🔄 Updates

### Version 1.0.0 (October 2025)
- Initial release
- Basic screening features
- AI integration
- Auto sync
- SATUSEHAT integration

### Roadmap
- [ ] Offline mode
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Patient history tracking
- [ ] Report generation
- [ ] Team collaboration features

