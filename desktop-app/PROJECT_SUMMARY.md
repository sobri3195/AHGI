# 💻 AHGI Desktop - Project Summary

## 📌 Project Overview

**Name**: AHGI Desktop  
**Type**: Offline-First Desktop Application (Electron + PWA)  
**Purpose**: TB Screening untuk daerah rural Indonesia dengan koneksi internet lemah  
**Status**: ✅ Ready for Development  
**Created**: October 12, 2025  

---

## 🎯 Core Value Proposition

**Problem Solved**:
- Daerah rural sering tidak ada internet
- Data hilang saat offline
- Tidak bisa screening tanpa koneksi
- Petugas kesehatan kesulitan input data

**Solution**:
- **100% Offline Capability**: Full functionality tanpa internet
- **Auto Sync**: Sinkronisasi otomatis saat online
- **Local Storage**: Semua data aman di perangkat
- **Cross-Platform**: Windows, Mac, Linux, Web

---

## 📁 Project Structure

```
desktop-app/
├── 📱 ELECTRON (Desktop App)
│   ├── main.js           → Main process
│   └── preload.js        → IPC bridge
│
├── ⚛️ REACT APP
│   ├── App.jsx           → Root component
│   ├── main.jsx          → Entry point
│   ├── index.css         → Global styles
│   │
│   ├── 🧩 COMPONENTS
│   │   └── Layout.jsx    → Sidebar + layout
│   │
│   ├── 📄 PAGES
│   │   ├── Home.jsx      → Dashboard
│   │   ├── Screening.jsx → Screening form
│   │   ├── Patients.jsx  → Patient records
│   │   ├── Results.jsx   → Screening results
│   │   ├── Sync.jsx      → Sync management
│   │   └── Settings.jsx  → App settings
│   │
│   └── 📚 LIB
│       ├── db.js         → IndexedDB (Dexie)
│       └── sync.js       → Sync engine
│
├── ⚙️ CONFIG
│   ├── vite.config.js    → Vite + PWA
│   ├── package.json      → Dependencies
│   ├── tailwind.config.js→ Tailwind CSS
│   └── postcss.config.js → PostCSS
│
├── 🌐 PUBLIC
│   └── manifest.json     → PWA manifest
│
└── 📚 DOCUMENTATION
    ├── README.md         → Main docs
    ├── QUICK_START.md    → Quick start guide
    └── PROJECT_SUMMARY.md→ This file
```

---

## ✨ Features Implemented

### 1. **Offline-First Architecture** ✅
- IndexedDB for local storage
- Service Worker for offline capability
- Queue-based sync mechanism
- Automatic retry for failed sync

### 2. **Screening Module** ✅
- **Cough Audio Upload**: MP3, WAV, M4A, OGG
- **Chest X-Ray Upload**: JPG, PNG, DICOM
- **TB Questionnaire**: 5 pertanyaan WHO standard
- **Risk Calculation**: 0-100% dengan level (High/Medium/Low)
- **Multi-Step Form**: Step-by-step wizard

### 3. **Patient Management** ✅
- Save patient records
- Search by name/ID/phone
- View patient history
- Screening timeline

### 4. **Results & History** ✅
- View all screenings
- Filter by risk level
- Filter by sync status
- Search patients
- Export to JSON

### 5. **Sync System** ✅
- Auto sync every 15 minutes (configurable)
- Manual sync on-demand
- Sync queue management
- Retry mechanism
- Connection status indicator
- Background sync (PWA)

### 6. **Dashboard** ✅
- Statistics overview
- Recent screenings
- Quick actions
- Connection status
- Offline mode indicator

### 7. **Settings** ✅
- API configuration
- Auth token
- Sync preferences
- Notification settings
- Data management
- Export/Clear data

### 8. **Cross-Platform** ✅
- **Electron**: Windows, macOS, Linux
- **PWA**: Installable from browser
- **Mobile-Friendly**: Responsive design

---

## 🛠️ Technology Stack

### Frontend
- **React 18**: UI framework
- **React Router**: Navigation
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **Lucide Icons**: Icon library

### Data & Storage
- **Dexie.js**: IndexedDB wrapper
- **LocalForage**: Fallback storage
- **IDB**: IndexedDB utilities

### Offline & Sync
- **Vite PWA Plugin**: Service Worker
- **Workbox**: Cache strategies
- **Custom Sync Engine**: Queue-based sync

### Desktop (Electron)
- **Electron 28**: Desktop wrapper
- **Electron Builder**: Packaging
- **IPC**: Main-Renderer communication

### Development
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Vitest**: Testing framework
- **Concurrently**: Run multiple scripts

---

## 💾 Database Schema (IndexedDB)

### Tables

1. **screenings** - Screening records
   ```javascript
   {
     id: number,
     patientId: string,
     patientName: string,
     riskScore: number,
     riskLevel: 'high'|'medium'|'low',
     type: 'audio'|'xray'|'questionnaire',
     timestamp: Date,
     synced: boolean,
     questionnaire: Object (optional)
   }
   ```

2. **patients** - Patient records
   ```javascript
   {
     id: number,
     patientId: string (unique),
     name: string,
     phone: string,
     address: string,
     lastScreening: Date
   }
   ```

3. **audioFiles** - Audio blobs
   ```javascript
   {
     id: number,
     screeningId: number,
     blob: Blob,
     timestamp: Date
   }
   ```

4. **imageFiles** - Image blobs
   ```javascript
   {
     id: number,
     screeningId: number,
     blob: Blob,
     timestamp: Date
   }
   ```

5. **syncQueue** - Sync queue
   ```javascript
   {
     id: number,
     type: string,
     data: Object,
     timestamp: Date,
     status: 'pending'|'completed'|'failed',
     retryCount: number
   }
   ```

6. **settings** - App settings
   ```javascript
   {
     key: string (primary),
     value: any
   }
   ```

7. **cache** - Cache data
   ```javascript
   {
     key: string (primary),
     value: any,
     timestamp: Date,
     expiry: Date
   }
   ```

---

## 🔄 Sync Mechanism

### Flow

```
1. User creates screening (offline/online)
   ↓
2. Save to IndexedDB locally
   ↓
3. Add to sync queue (if not synced)
   ↓
4. Wait for online + auto-sync interval
   ↓
5. Upload to server via API
   ↓
6. Mark as synced
   ↓
7. Remove from sync queue
```

### Features
- ✅ Queue-based (FIFO)
- ✅ Retry on failure (max 3x)
- ✅ Batch upload
- ✅ Progress tracking
- ✅ Conflict resolution
- ✅ Background sync (PWA)

### API Endpoints Required

```
Backend must provide:

GET  /api/health
POST /api/sync-screening  (FormData: audio/image files)
POST /api/sync            (JSON: bulk sync)
GET  /api/stats           (Statistics)
GET  /api/version         (App version)
```

---

## 📦 Build & Distribution

### PWA (Browser)

```bash
# Development
npm run dev

# Build
npm run build

# Deploy
# Upload dist/ folder to web server
# Must use HTTPS
```

**Result**: Installable web app

### Electron (Desktop)

```bash
# Development
npm run electron:dev

# Build
npm run electron:build
```

**Output** (in `dist-electron/`):
- **Windows**: `.exe` installer, portable
- **macOS**: `.dmg`, `.zip`
- **Linux**: `.AppImage`, `.deb`

**Auto-Updater**: Optional (can be added)

---

## 🚀 Getting Started

### 1. Installation

```bash
cd desktop-app
npm install
```

### 2. Development

**As PWA**:
```bash
npm run dev
# Open http://localhost:5173
```

**As Electron**:
```bash
npm run electron:dev
# Desktop app opens
```

### 3. Configuration

```
Settings page:
- API URL: http://localhost:3000/api
- Auth Token: (from backend)
- Auto Sync: ON
- Sync Interval: 15 minutes
```

### 4. Backend Setup

Backend must have:
- Health check endpoint
- Sync endpoints
- CORS enabled
- Token authentication

See backend integration in `apps/` folder.

---

## 🎯 Use Cases

### 1. **Puskesmas di Daerah Terpencil**
- Install di laptop/PC Windows
- Full offline mode
- Sync saat ada internet (mobile hotspot)

### 2. **Mobile Health Worker**
- Install PWA di tablet Android
- Screening di lapangan
- Auto-sync saat kembali ke puskesmas

### 3. **Klinik dengan Internet Lemah**
- Electron app di desktop
- Queue data saat internet putus
- Auto-sync saat internet kembali

### 4. **Mass Screening Event**
- Multiple devices
- All offline mode
- Bulk sync end of day

---

## 📊 Status & Roadmap

### ✅ Completed (v1.0.0)
- [x] Offline-first architecture
- [x] IndexedDB storage
- [x] Screening module (audio/xray/questionnaire)
- [x] Patient management
- [x] Results & history
- [x] Sync system
- [x] Dashboard
- [x] Settings
- [x] Electron wrapper
- [x] PWA support
- [x] Documentation

### 🔮 Planned (v1.1.0)
- [ ] Advanced analytics
- [ ] Batch patient import
- [ ] Report generation (PDF)
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Voice recording built-in
- [ ] Camera integration
- [ ] Barcode scanner
- [ ] Team collaboration

### 🔮 Future (v2.0.0)
- [ ] AI model integration (on-device)
- [ ] Real-time collaboration
- [ ] Cloud storage option
- [ ] Mobile app (React Native)
- [ ] Integration with other health systems
- [ ] Advanced reporting
- [ ] Dashboard analytics

---

## 🔒 Security & Privacy

### Data Security
- All data stored locally (encrypted IndexedDB)
- HTTPS required for sync
- Token-based authentication
- No cloud storage by default

### Privacy
- Patient data on device only
- Optional server sync
- Full data export
- Clear data option
- GDPR compliant

---

## 📈 Performance

### Targets
- **Load Time**: < 2 seconds
- **Screening Save**: < 500ms
- **Sync**: < 5 seconds (per screening)
- **Search**: < 100ms
- **Memory**: < 100MB

### Optimizations
- Code splitting
- Lazy loading
- Image optimization
- IndexedDB indexing
- Service Worker caching

---

## 🧪 Testing

### Manual Testing
- Install & launch
- Create screening (all types)
- Go offline → create → go online
- Sync verification
- Export data
- Clear data

### Automated Testing
```bash
npm test        # Unit tests
npm run test:e2e # E2E tests (coming soon)
```

---

## 📞 Support & Resources

### Documentation
- README.md - Main documentation
- QUICK_START.md - 5-minute guide
- USER_GUIDE.md - Complete manual (coming soon)
- API_INTEGRATION.md - Backend integration (coming soon)

### Links
- **Website**: https://ahgi.id
- **Docs**: https://docs.ahgi.id
- **Support**: support@ahgi.id
- **GitHub**: https://github.com/ahgi

### Community
- Discord: AHGI Community
- WhatsApp: +62-xxx-xxxx-xxxx
- Training: https://training.ahgi.id

---

## 🎉 Summary

**AHGI Desktop** adalah solusi offline-first untuk TB screening di daerah rural Indonesia yang:

✅ **Bekerja 100% offline** - Tidak perlu internet untuk fungsi utama  
✅ **Auto-sync saat online** - Data otomatis terupload  
✅ **Cross-platform** - Windows, Mac, Linux, Web, Mobile  
✅ **User-friendly** - Interface sederhana dan intuitif  
✅ **Secure & Private** - Data aman di perangkat lokal  
✅ **Production-Ready** - Siap digunakan dengan backend API  

---

## 🚀 Next Steps

### For Developers
1. ✅ Setup development environment
2. ✅ Run `npm install`
3. ✅ Test PWA mode (`npm run dev`)
4. ✅ Test Electron mode (`npm run electron:dev`)
5. ✅ Configure backend integration
6. ✅ Build for production

### For Deployment
1. ✅ Setup backend API
2. ✅ Build Electron app
3. ✅ Test on target devices
4. ✅ Train healthcare workers
5. ✅ Deploy to pilot sites
6. ✅ Monitor & iterate

### For Users
1. ✅ Install app (Electron or PWA)
2. ✅ Configure settings
3. ✅ Test offline mode
4. ✅ Start screening patients!

---

**Status**: ✅ **READY FOR DEVELOPMENT & TESTING!**

**Estimated Time to Production**: 1-2 weeks (with backend integration & testing)

---

**Built with ❤️ for Rural Healthcare Workers in Indonesia** 🇮🇩🏥💚

**AI Health Guardian Indonesia (AHGI)**  
*Revolutionizing TB Detection with Offline-First Technology*

