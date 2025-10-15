# 📥 Panduan Instalasi AHGI QuickScreen

Panduan lengkap untuk menginstal Chrome Extension AHGI QuickScreen.

## 🎯 Persyaratan Sistem

### Minimum Requirements
- **Browser**: Google Chrome 88+ atau Microsoft Edge 88+
- **OS**: Windows 10+, macOS 10.12+, Linux
- **RAM**: 4GB minimum
- **Internet**: Koneksi stabil untuk sync

### Recommended
- Google Chrome versi terbaru
- 8GB RAM
- SSD storage

## 📦 Cara Instalasi

### Method 1: Development Mode (Untuk Testing)

#### Step 1: Download Extension

1. **Download folder chrome-extension** dari repository
   ```
   Download ZIP atau clone:
   git clone https://github.com/ahgi/chrome-extension.git
   ```

2. **Extract ZIP** (jika download ZIP)
   - Extract ke folder yang mudah diakses
   - Misalnya: `C:\AHGI\chrome-extension`

#### Step 2: Prepare Icons

Extension membutuhkan icon files. Buat temporary icons atau download dari assets:

1. Buat folder `icons` di dalam `chrome-extension`
2. Tambahkan file icon dengan ukuran:
   - `icon16.png` (16x16px)
   - `icon32.png` (32x32px)
   - `icon48.png` (48x48px)
   - `icon128.png` (128x128px)

> **Note**: Icon sementara bisa dibuat dengan tool online seperti favicon.io atau canva.com

#### Step 3: Load Extension ke Chrome

1. **Buka Chrome Browser**

2. **Akses Extensions Page**
   - Ketik di address bar: `chrome://extensions/`
   - Atau: Menu (⋮) → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle switch "Developer mode" di pojok kanan atas
   - ![Developer Mode](https://user-images.githubusercontent.com/xxxxx/dev-mode.png)

4. **Load Unpacked Extension**
   - Click button "Load unpacked"
   - Browse ke folder `chrome-extension`
   - Click "Select Folder"

5. **Verify Installation**
   - Extension "AHGI QuickScreen" muncul di list
   - Status: Enabled ✓
   - No errors

#### Step 4: Pin Extension

1. Click icon Extensions (puzzle piece) di toolbar
2. Find "AHGI QuickScreen"
3. Click pin icon 📌
4. Icon akan muncul di toolbar

#### Step 5: Configure Settings

1. Click icon AHGI QuickScreen
2. Click ⚙️ Settings
3. Configure:
   - API Endpoint: `http://localhost:3000/api`
   - Auth Token: (dapatkan dari admin panel)
   - Enable SATUSEHAT: No (untuk testing)
   - Auto Sync: Yes

4. Click "Save Settings"

### Method 2: Chrome Web Store (Coming Soon)

#### Step 1: Search Extension

1. Buka [Chrome Web Store](https://chrome.google.com/webstore/)
2. Search "AHGI QuickScreen"
3. Click extension dari hasil search

#### Step 2: Install

1. Click "Add to Chrome"
2. Review permissions
3. Click "Add extension"
4. Wait for installation

#### Step 3: Setup

1. Extension auto-opens welcome page
2. Follow setup wizard
3. Enter credentials
4. Configure preferences
5. Click "Get Started"

## 🔌 Backend Setup

Extension membutuhkan backend API yang running.

### Option 1: Local Development

1. **Start Backend Server**
   ```bash
   cd apps
   npm install
   npm run dev
   ```

2. **Verify API Running**
   - Open: http://localhost:3000/api/health
   - Should return: `{"status":"ok"}`

3. **Update Extension Config**
   - API Endpoint: `http://localhost:3000/api`

### Option 2: Production Server

1. **Get API Endpoint**
   - Contact admin untuk production URL
   - Example: `https://api.ahgi.id/api`

2. **Get Auth Token**
   - Login ke Admin Panel
   - Go to Settings → API Keys
   - Generate new token
   - Copy token

3. **Configure Extension**
   - Click extension icon
   - Go to Settings
   - Paste API Endpoint
   - Paste Auth Token
   - Save

## ✅ Verification

### Test Extension Features

1. **Upload Test**
   - Click extension icon
   - Upload tab
   - Enter dummy patient data:
     - Patient ID: TEST001
     - Name: Test Patient
   - Upload test audio file
   - Click "Analyze dengan AI"
   - Should show result

2. **Dashboard Test**
   - Check mini dashboard at top
   - Should show stats
   - Sync status: "Synced"

3. **Notifications Test**
   - Click 🔔 icon
   - Should show notification panel
   - No errors

4. **Sync Test**
   - Click 🔄 icon
   - Watch sync status change
   - Should complete without errors

## 🛠️ Troubleshooting

### Extension tidak muncul di list

**Problem**: Extension tidak terlihat setelah load unpacked

**Solution**:
1. Check Developer Mode enabled
2. Verify folder structure correct
3. Check manifest.json valid (no syntax errors)
4. Click "Reload" button pada extension
5. Restart Chrome browser

### Cannot connect to API

**Problem**: Error "Failed to fetch" atau "Network error"

**Solution**:
1. Verify backend server running
2. Check API URL correct
3. Check CORS enabled di backend
4. Check firewall not blocking
5. Try in Incognito mode

### Upload gagal

**Problem**: File upload tidak jalan

**Solution**:
1. Check file format (audio/* atau image/*)
2. Check file size (< 10MB)
3. Check file permissions
4. Try different file

### Notifications tidak muncul

**Problem**: Browser notifications tidak tampil

**Solution**:
1. Enable notifications di Chrome:
   - Settings → Privacy and security → Site Settings → Notifications
   - Allow untuk chrome-extension://
2. Check notification permission di extension
3. Check OS notification settings
4. Restart browser

### Sync gagal

**Problem**: Data tidak sync ke server

**Solution**:
1. Check internet connection
2. Check auth token valid
3. Check API endpoint accessible
4. Click manual sync (🔄)
5. Check browser console for errors:
   - Right-click extension icon → Inspect popup
   - Check Console tab

### Extension crash atau freeze

**Problem**: Extension tidak responsive

**Solution**:
1. Close popup
2. Go to chrome://extensions/
3. Click "Reload" button
4. If still freezing, "Remove" and reinstall
5. Check Chrome DevTools console for errors

## 🔒 Permissions

Extension membutuhkan permissions berikut:

- ✅ **storage**: Menyimpan data lokal
- ✅ **notifications**: Menampilkan alerts
- ✅ **alarms**: Background sync periodic
- ✅ **host_permissions**: Akses ke API endpoints

Semua permissions essential untuk functionality.

## 📱 Alternative: Microsoft Edge

Extension juga compatible dengan Microsoft Edge:

1. Open Edge browser
2. Go to `edge://extensions/`
3. Enable Developer mode
4. Load unpacked
5. Select chrome-extension folder

Same steps sebagai Chrome.

## 🔄 Updates

### Auto-Update (Chrome Web Store)

- Extensions auto-update dari Chrome Web Store
- Biasanya setiap 5 jam Chrome check updates
- Manual update: chrome://extensions/ → Update button

### Manual Update (Development)

1. Pull latest changes dari repository
2. Go to chrome://extensions/
3. Click "Reload" button pada AHGI QuickScreen
4. Verify new version number

## 📧 Butuh Bantuan?

Jika masih ada masalah:

1. **Check Documentation**: README.md
2. **Email Support**: support@ahgi.id
3. **WhatsApp**: +62-xxx-xxxx-xxxx
4. **GitHub Issues**: [Create issue](https://github.com/ahgi/chrome-extension/issues)

## 📝 Next Steps

Setelah instalasi sukses:

1. ✅ Read [User Guide](USER_GUIDE.md)
2. ✅ Configure SATUSEHAT integration (optional)
3. ✅ Train staff pada cara penggunaan
4. ✅ Setup team workspace
5. ✅ Start screening patients!

---

**Ready to use AHGI QuickScreen!** 🎉

Untuk tutorial lengkap, lihat [USER_GUIDE.md](USER_GUIDE.md)

