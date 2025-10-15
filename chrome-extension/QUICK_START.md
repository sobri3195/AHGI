# ⚡ AHGI QuickScreen - Quick Start Guide

Panduan singkat untuk mulai menggunakan dalam 5 menit!

## 🎯 Setup (2 menit)

### 1. Install Extension
```
1. Download folder chrome-extension
2. Chrome → chrome://extensions/
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select chrome-extension folder
6. Pin icon ke toolbar
```

### 2. Add Icons (Required!)
```
Extension perlu icons untuk jalan. Download temporary icons:

1. Go to https://favicon.io/emoji-favicons/
2. Search emoji: 🏥 (hospital)
3. Download PNG pack
4. Extract ke chrome-extension/icons/
5. Rename files:
   - favicon-16x16.png → icon16.png
   - favicon-32x32.png → icon32.png
   - android-chrome-192x192.png → icon48.png (resize ke 48x48)
   - android-chrome-512x512.png → icon128.png (resize ke 128x128)
6. Reload extension
```

### 3. Configure Settings
```
1. Click extension icon
2. Click ⚙️ (settings gear)
3. Set API Endpoint: http://localhost:3000/api
4. Set Auth Token: (get from admin)
5. Click "Save Settings"
```

## 🚀 First Screening (2 menit)

### Method 1: Quick Questionnaire
```
1. Click extension icon
2. Tab: "Kuesioner"
3. Answer 5 questions
4. Click "Submit"
5. Switch to "Results" tab
6. Done! ✓
```

### Method 2: Upload Audio
```
1. Click extension icon
2. Input Patient ID: TEST001
3. Input Name: Test Patient
4. Click "Upload Audio"
5. Select cough audio file
6. Click "Analyze dengan AI"
7. Wait 5-10 seconds
8. See results!
```

## 📊 Understanding Results

### Risk Levels
- 🟢 **Low (0-40%)**: Monitor, educate
- 🟡 **Medium (41-69%)**: Lab examination
- 🔴 **High (≥70%)**: Immediate referral

### Next Actions
- **Low Risk**: 
  - Educate about TB prevention
  - Schedule follow-up in 1 month
  
- **Medium Risk**:
  - Order sputum examination
  - Schedule lab visit
  - Follow-up in 1 week
  
- **High Risk**:
  - Immediate referral to TB specialist
  - Start contact tracing
  - Schedule GeneXpert/culture

## 💡 Pro Tips

### ⚡ Speed Tips
- Keep extension pinned to toolbar
- Use keyboard shortcuts (future feature)
- Pre-fill patient data for mass screening
- Batch upload for efficiency

### 🎯 Accuracy Tips
- Use good quality audio (clear, no noise)
- X-ray should be PA/AP chest view
- Answer questionnaire honestly
- Combine multiple methods for best results

### 🔄 Sync Tips
- Manual sync after each session
- Check sync status (green = good)
- Export data daily as backup
- Monitor notification badge

## 🆘 Common Issues

### Extension not showing?
```
✓ Check Developer Mode enabled
✓ Reload extension
✓ Restart Chrome
```

### Upload failed?
```
✓ Check file format (audio/*, image/*)
✓ Check file size (<10MB)
✓ Try different file
```

### No results?
```
✓ Check internet connection
✓ Verify API endpoint
✓ Check auth token
✓ Test connection in Settings
```

## 📱 Daily Workflow

### Morning Routine
```
1. Open Chrome
2. Click extension icon
3. Check dashboard stats
4. Review notifications
5. Manual sync
6. Ready to screen!
```

### Per Patient
```
1. Get patient info
2. Open extension
3. Input data
4. Choose screening method
5. Analyze
6. Document result
7. Take action based on risk level
8. Next patient!
```

### End of Day
```
1. Manual sync
2. Export data
3. Review high-risk cases
4. Plan follow-ups
5. Close extension
```

## 🎓 Training Resources

- 📖 Full User Guide: [USER_GUIDE.md](USER_GUIDE.md)
- 🔧 Installation Guide: [INSTALLATION.md](INSTALLATION.md)
- 📚 API Documentation: [README.md](README.md)
- 🎥 Video Tutorials: https://youtube.com/@ahgi
- 💬 Support: support@ahgi.id

## ✅ Checklist Hari Pertama

Hari pertama menggunakan extension:

- [ ] Extension installed & pinned
- [ ] Icons added
- [ ] Settings configured
- [ ] Test connection sukses
- [ ] First screening done
- [ ] Understand risk levels
- [ ] Know how to sync
- [ ] Notifications working
- [ ] Read user guide
- [ ] Contact info saved

## 🎉 You're Ready!

Sekarang Anda siap screening pasien TB dengan AHGI QuickScreen!

**Tips Akhir:**
- Practice makes perfect - makin sering pakai, makin cepat
- Don't hesitate to ask - tim support siap membantu
- Share feedback - bantu kami improve extension
- Train colleagues - share knowledge dengan tim

---

**Need Help?**
📧 support@ahgi.id
📱 WhatsApp: +62-xxx-xxxx-xxxx

**Happy Screening!** 🏥💚

