# 💻 AHGI Desktop - Offline-First TB Screening App

Desktop application untuk screening TB yang bekerja offline-first, cocok untuk daerah dengan koneksi internet lemah di Indonesia.

## 🎯 Features

### ✨ Core Features
- **Offline-First Architecture**: Bekerja penuh tanpa internet
- **Local Data Storage**: IndexedDB untuk menyimpan semua data
- **Auto Sync**: Sinkronisasi otomatis saat online
- **Audio Recording**: Rekam dan analisis suara batuk
- **X-Ray Upload**: Upload dan analisis foto rontgen
- **TB Questionnaire**: Kuesioner screening TB
- **Patient Management**: Manage data pasien
- **Results History**: Riwayat hasil screening
- **Export Data**: Export database ke JSON

### 🚀 Platform Support
- **Electron Desktop App**: Windows, macOS, Linux
- **Progressive Web App (PWA)**: Install dari browser
- **Cross-Platform**: Single codebase untuk semua platform

### 🌐 Offline Capabilities
- ✅ Full functionality offline
- ✅ Local file storage (audio, images)
- ✅ Queue-based sync mechanism
- ✅ Retry failed sync automatically
- ✅ Conflict resolution
- ✅ Cache management

## 📁 Project Structure

```
desktop-app/
├── electron/               # Electron main process
│   ├── main.js            # Main electron entry
│   └── preload.js         # Preload script
│
├── src/
│   ├── lib/
│   │   ├── db.js          # IndexedDB wrapper (Dexie)
│   │   └── sync.js        # Sync engine
│   │
│   ├── components/
│   │   └── Layout.jsx     # Main layout with sidebar
│   │
│   ├── pages/
│   │   ├── Home.jsx       # Dashboard
│   │   ├── Screening.jsx  # Screening form
│   │   ├── Patients.jsx   # Patient records
│   │   ├── Results.jsx    # Screening results
│   │   ├── Sync.jsx       # Sync management
│   │   └── Settings.jsx   # App settings
│   │
│   ├── App.jsx            # Root component
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles
│
├── public/                # Static assets
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies
└── README.md             # This file
```

## 🛠️ Installation

### Prerequisites
```bash
Node.js 18+
npm or yarn
```

### Install Dependencies
```bash
cd desktop-app
npm install
```

## 🚀 Development

### Run as PWA (Browser)
```bash
npm run dev
```
Open http://localhost:5173

### Run as Electron App
```bash
npm run electron:dev
```

### Build PWA
```bash
npm run build
npm run preview
```

### Build Electron App
```bash
npm run electron:build
```

Output in `dist-electron/`:
- Windows: `.exe` installer and portable
- macOS: `.dmg` and `.zip`
- Linux: `.AppImage` and `.deb`

## 📊 Database Schema

### IndexedDB Tables

**screenings**
- id (auto increment)
- patientId
- patientName
- riskScore
- riskLevel (high/medium/low)
- type (audio/xray/questionnaire)
- timestamp
- synced (boolean)
- questionnaire (JSON, optional)

**patients**
- id (auto increment)
- patientId (unique)
- name
- phone
- address
- lastScreening

**audioFiles**
- id
- screeningId
- blob (audio data)
- timestamp

**imageFiles**
- id
- screeningId
- blob (image data)
- timestamp

**syncQueue**
- id
- type
- data (JSON)
- timestamp
- status (pending/completed/failed)
- retryCount

**settings**
- key
- value

**cache**
- key
- value
- timestamp
- expiry

## 🔄 Sync Mechanism

### How It Works

1. **Offline Mode**:
   - Data saved to IndexedDB
   - Files stored as Blobs
   - Added to sync queue

2. **Online Mode**:
   - Auto-sync runs every 15 minutes
   - Upload unsynced data to server
   - Mark as synced after success
   - Retry failed items

3. **Conflict Resolution**:
   - Server timestamp wins
   - Manual merge for critical data

### Sync API Endpoints

```javascript
// Required backend endpoints:

GET  /api/health         // Health check
POST /api/sync-screening // Upload screening
POST /api/sync           // Bulk sync
GET  /api/stats          // Server statistics
```

## 📱 PWA Installation

### Chrome/Edge
1. Open app in browser
2. Click install icon in address bar
3. Or: Menu → Install AHGI Desktop

### Mobile (Android/iOS)
1. Open in browser
2. Menu → Add to Home Screen
3. Opens as standalone app

## 🖥️ Electron Features

### Desktop-Specific Features
- File system access
- Native file dialogs
- System notifications
- Auto-updater
- Tray icon (optional)
- Menu bar integration

### Electron APIs Used
```javascript
// Available in preload context:
window.electron.dialog.openAudioFile()
window.electron.dialog.openImageFile()
window.electron.notification.show()
window.electron.app.getVersion()
window.electron.network.checkConnection()
```

## ⚙️ Configuration

### Environment Variables

Create `.env` file:
```bash
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=AHGI Desktop
VITE_APP_VERSION=1.0.0
```

### App Settings (In-App)
- API Base URL
- Auth Token
- Auto Sync (Enable/Disable)
- Sync Interval (5/15/30/60 minutes)
- Notifications (Enable/Disable)

## 🧪 Testing

### Manual Testing Checklist
- [ ] Install and launch app
- [ ] Test offline functionality
- [ ] Create screening (audio/xray/questionnaire)
- [ ] Save patient data
- [ ] View results
- [ ] Go offline → create data → go online
- [ ] Test sync mechanism
- [ ] Export database
- [ ] Clear data
- [ ] Update settings

### Test Offline Mode
1. Open DevTools → Network
2. Set to "Offline"
3. Use app normally
4. Go back online
5. Verify sync works

## 📦 Distribution

### Electron Distribution
```bash
# Build for current platform
npm run electron:build

# Build for specific platform
npm run electron:build -- --win
npm run electron:build -- --mac
npm run electron:build -- --linux
```

### PWA Distribution
1. Build: `npm run build`
2. Deploy `dist/` folder to web server
3. Ensure HTTPS enabled
4. Configure `manifest.json`
5. Register service worker

## 🔒 Security

### Data Security
- All data stored locally (encrypted IndexedDB)
- HTTPS required for sync
- Token-based authentication
- No sensitive data in logs

### Privacy
- Patient data stays on device
- Optional server sync
- Full data export available
- Clear data option

## 🐛 Troubleshooting

### App Won't Start
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run dev
```

### Database Issues
```bash
# Clear IndexedDB
# In DevTools: Application → Storage → IndexedDB → Delete
```

### Sync Failures
- Check internet connection
- Verify API URL in settings
- Check auth token valid
- View sync queue in Sync page

## 📚 Documentation

- **Installation**: See INSTALLATION.md
- **User Guide**: See USER_GUIDE.md
- **API Integration**: See INTEGRATION_GUIDE.md
- **Deployment**: See DEPLOYMENT_GUIDE.md

## 🤝 Contributing

See CONTRIBUTING.md for development guidelines.

## 📄 License

MIT License - See LICENSE file.

## 📞 Support

- **Email**: support@ahgi.id
- **Docs**: https://docs.ahgi.id
- **Issues**: GitHub Issues

## 🎉 Credits

- React + Vite
- Dexie.js (IndexedDB wrapper)
- Electron
- Vite PWA Plugin
- Tailwind CSS
- Lucide Icons

---

**Version**: 1.0.0  
**Last Updated**: October 12, 2025  
**Organization**: AI Health Guardian Indonesia (AHGI)

**For Rural Healthcare Workers** 🏥💚🇮🇩

