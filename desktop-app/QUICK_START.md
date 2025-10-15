# ⚡ AHGI Desktop - Quick Start Guide

Panduan singkat untuk mulai menggunakan dalam 5 menit!

## 🚀 Installation

### Option 1: PWA (Browser)

```bash
1. npm install
2. npm run dev
3. Open http://localhost:5173
4. Click install icon in address bar
5. Or: Use directly in browser
```

### Option 2: Electron (Desktop App)

```bash
1. npm install
2. npm run electron:dev
3. Desktop app opens automatically
```

## 📝 First Screening

### 1. Configure Settings

```
Settings → API Configuration
- API URL: http://localhost:3000/api
- Auth Token: (get from backend admin)
- Auto Sync: ON
- Click "Save Settings"
```

### 2. Create Patient

```
Screening → Step 1
- Patient ID: P001
- Full Name: John Doe
- Phone: 08123456789
- Click "Next"
```

### 3. Choose Method

```
Step 2 → Select one:
- 🎤 Cough Audio (upload MP3/WAV)
- 📷 Chest X-Ray (upload JPG/PNG)
- 📋 Questionnaire (5 questions)
Click "Next"
```

### 4. Upload/Fill Data

**For Audio**:
```
Click "Select Audio File"
Choose your audio file
Click "Save Screening"
```

**For X-Ray**:
```
Click "Select Image File"
Choose your X-ray image
Click "Save Screening"
```

**For Questionnaire**:
```
Answer all 5 questions (Yes/No)
Click "Save Screening"
```

### 5. View Results

```
Results page opens automatically
Shows:
- Risk Score (0-100%)
- Risk Level (High/Medium/Low)
- Recommendations
```

## 🔄 Sync Data

### Auto Sync
```
- Runs automatically every 15 minutes
- Only when online
- No action needed
```

### Manual Sync
```
1. Go to Sync page
2. Click "Sync Now"
3. Wait for completion
4. Check status
```

## 📊 View Dashboard

```
Home page shows:
- Total Screenings
- Total Patients
- Unsynced Data count
- Recent screenings
- Quick actions
```

## 🌐 Offline Mode

### How It Works
```
1. App works fully offline
2. Data saved locally (IndexedDB)
3. Files stored as Blobs
4. Auto-sync when online
```

### Testing Offline
```
1. Open DevTools
2. Network tab → Set "Offline"
3. Create screening normally
4. Set back to "Online"
5. Verify auto-sync
```

## 🔒 Tips

### For Best Performance
✅ Keep sync enabled
✅ Sync before closing app
✅ Clear cache weekly
✅ Export data as backup

### For Rural Areas
✅ Use offline mode
✅ Queue data while offline
✅ Sync when connection available
✅ Check sync queue regularly

### For Accuracy
✅ Use good quality audio (clear, no noise)
✅ X-ray should be PA/AP chest view
✅ Answer questionnaire honestly
✅ Combine multiple methods

## 🆘 Troubleshooting

### App Won't Start
```bash
rm -rf node_modules dist
npm install
npm run dev
```

### Cannot Sync
```
Check:
1. Internet connection
2. API URL correct
3. Auth token valid
4. Server running
```

### Data Not Saving
```
1. Check IndexedDB in DevTools
2. Clear browser cache
3. Reload app
4. Try again
```

## 📱 Install as App

### Desktop (PWA)
```
1. Open in Chrome/Edge
2. Click install icon in address bar
3. App installed to desktop
```

### Desktop (Electron)
```bash
npm run electron:build
# Install from dist-electron/
```

### Mobile
```
1. Open in mobile browser
2. Menu → Add to Home Screen
3. Opens as native app
```

## ⚙️ Key Settings

**API Configuration**:
- URL: Backend API endpoint
- Token: For authentication

**Sync Settings**:
- Auto Sync: Enable/disable
- Interval: 5/15/30/60 minutes

**Notifications**:
- Desktop alerts for events
- Enable/disable in Settings

## 📦 Export/Import Data

### Export
```
Settings → Data Management
→ Export Database
→ Saves as JSON file
```

### Import
```
(Feature coming soon)
Manual import via DevTools
```

## 🎯 Next Steps

1. ✅ Read full USER_GUIDE.md
2. ✅ Configure backend integration
3. ✅ Train staff on usage
4. ✅ Start screening patients!

## 📞 Need Help?

- **Email**: support@ahgi.id
- **Docs**: https://docs.ahgi.id
- **Video**: https://youtube.com/@ahgi

---

**Ready to Screen! 🏥💚**

For complete documentation, see:
- README.md - Full feature list
- USER_GUIDE.md - Detailed manual
- INSTALLATION.md - Installation guide

