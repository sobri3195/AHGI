# 🚀 Deployment Guide - AHGI QuickScreen

Panduan lengkap untuk deploy Chrome Extension ke production.

---

## 📋 Pre-Deployment Checklist

### Code Preparation
- [ ] All features implemented and tested
- [ ] No console.log in production code
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Validation complete
- [ ] Security review done

### Assets & Resources
- [ ] Icons added (16, 32, 48, 128px)
- [ ] Icons optimized (PNG format)
- [ ] Screenshots prepared (1280x800 or 640x400)
- [ ] Promotional images ready
- [ ] Privacy policy written
- [ ] Terms of service ready

### Documentation
- [ ] README.md complete
- [ ] USER_GUIDE.md complete
- [ ] CHANGELOG.md updated
- [ ] Version number updated
- [ ] Support email configured

### Testing
- [ ] Manual testing complete
- [ ] Cross-browser testing done
- [ ] Performance tested
- [ ] Security tested
- [ ] User acceptance testing done

---

## 🎨 Prepare Store Assets

### 1. Icons (Required)

Generate 4 sizes:
- **16x16**: Toolbar icon
- **32x32**: Toolbar icon (retina)
- **48x48**: Extension management page
- **128x128**: Chrome Web Store listing

**Tips**:
- Use transparent background
- High contrast for visibility
- Consistent design across sizes
- Professional quality

### 2. Screenshots (Required)

Minimum 1, maximum 5 screenshots:
- **Size**: 1280x800 or 640x400
- **Format**: PNG or JPEG
- **Content**: Show key features

**Recommended screenshots**:
1. Main popup with upload interface
2. Dashboard showing stats
3. Results display with risk levels
4. Settings page
5. Notifications panel

**How to capture**:
```bash
1. Load extension
2. Click icon to open popup
3. Use Chrome DevTools → Device Mode
4. Set size to 400x600 (popup actual size)
5. Take screenshot
6. Add descriptive overlay/annotations
7. Export as PNG
```

### 3. Promotional Images

**Small Tile** (440x280):
- Extension icon + name
- Key feature highlight
- Call to action

**Marquee** (1400x560, optional):
- Hero image
- Extension showcase
- Professional design

**Tools**:
- Canva: canva.com
- Figma: figma.com
- Photoshop/GIMP

### 4. Store Listing Content

**Short Description** (max 132 characters):
```
TB screening tool untuk petugas kesehatan. Upload audio/X-ray, AI analysis, real-time dashboard & auto-sync ke SATUSEHAT.
```

**Detailed Description**:
```
🏥 AHGI QuickScreen - Revolutionizing TB Screening in Indonesia

Chrome Extension untuk petugas kesehatan di Puskesmas dan Faskes yang memudahkan screening TB dengan bantuan Artificial Intelligence.

✨ KEY FEATURES:

🎤 Cough Audio Analysis
• Upload rekaman batuk pasien
• AI analysis dalam hitungan detik
• Akurasi >90%

📷 Chest X-Ray Analysis
• Upload foto rontgen dada
• Deteksi abnormalitas otomatis
• Risk scoring instant

📋 TB Questionnaire
• Kuesioner WHO standard
• 5 pertanyaan kunci
• Auto risk calculation

📊 Real-time Dashboard
• Active patients monitoring
• Adherence rate tracking
• High risk alerts

🔔 Smart Notifications
• Browser notifications untuk kasus urgent
• In-app notification panel
• Priority-based alerts

🔄 Auto Synchronization
• Background sync every 30 minutes
• Manual sync on-demand
• Integration dengan SATUSEHAT Kemkes

⚙️ Customizable Settings
• API configuration
• SATUSEHAT integration
• Notification preferences
• Data management

💡 WHY AHGI QUICKSCREEN?

✓ Super cepat - Analisis <10 detik
✓ Ringan - Tidak memberatkan sistem
✓ Mudah - User-friendly interface
✓ Akurat - AI trained dengan data besar
✓ Terintegrasi - Sync ke sistem nasional
✓ Gratis - Untuk petugas kesehatan terdaftar

🎯 TARGET USERS:

• Petugas Puskesmas
• Dokter umum
• Perawat
• Bidan
• Tenaga kesehatan TB

🔒 KEAMANAN & PRIVASI:

• Data terenkripsi
• Comply dengan peraturan privasi
• Token-based authentication
• Secure API communication

📞 SUPPORT:

• Email: support@ahgi.id
• Documentation: docs.ahgi.id
• Video tutorials: youtube.com/@ahgi
• Training: training.ahgi.id

🇮🇩 Bersama melawan TB di Indonesia!

---

Note: Extension ini adalah screening tool, bukan diagnostic device. Hasil harus dikonfirmasi dengan pemeriksaan laboratorium.
```

**Category**: Developer Tools atau Health & Fitness

**Language**: Indonesian (primary), English (secondary)

---

## 📦 Build & Package

### 1. Pre-Build

```bash
cd chrome-extension

# Install dependencies (if not already)
npm install

# Run build script
npm run build
```

This will:
- Check all required files exist
- Validate manifest.json
- Check icon files
- Verify structure

### 2. Clean Up

Remove development files:
```bash
# These should be in .gitignore
- node_modules/
- *.log
- .DS_Store
- *.md (except README in zip)
```

### 3. Create Distribution Package

```bash
npm run zip
```

This creates `ahgi-quickscreen-v1.0.0.zip` ready for upload.

**Manual zip** (if script fails):
```bash
# Include only:
- manifest.json
- popup/
- background/
- options/
- icons/

# Exclude:
- node_modules/
- scripts/
- *.md files
- .gitignore
- package.json
```

---

## 🌐 Chrome Web Store Submission

### 1. Create Developer Account

1. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/)
2. Sign in with Google account
3. Pay one-time registration fee: **$5 USD**
4. Complete developer profile

### 2. Upload Extension

1. Click "New Item"
2. Upload ZIP file
3. Wait for upload to complete

### 3. Fill Store Listing

#### Product Details
```
Item name: AHGI QuickScreen
Summary: TB screening tool dengan AI untuk petugas kesehatan
Category: Health & Fitness
Language: Indonesian
```

#### Detailed Description
- Paste prepared description
- Format dengan markdown
- Highlight key features
- Include screenshots

#### Graphic Assets
1. Upload icon (128x128)
2. Upload screenshots (1-5 images)
3. Upload promotional images (optional)

#### Privacy Practices
```
✓ Single purpose: TB screening for healthcare workers
✓ Permission justification:
  - storage: Store screening results locally
  - notifications: Alert for high-risk cases
  - alarms: Background sync scheduling
  - host_permissions: Connect to backend API

✓ Data handling:
  - Patient data encrypted
  - No data sold to third parties
  - Comply with health data regulations
  - Clear privacy policy provided
```

#### Privacy Policy

Create privacy policy at `privacy-policy.html`:

```html
<!DOCTYPE html>
<html>
<head>
  <title>AHGI QuickScreen - Privacy Policy</title>
</head>
<body>
  <h1>Privacy Policy for AHGI QuickScreen</h1>
  
  <h2>Data Collection</h2>
  <p>We collect patient screening data including audio files, X-ray images, and questionnaire responses for TB screening purposes.</p>
  
  <h2>Data Usage</h2>
  <p>Data is used solely for tuberculosis screening and healthcare purposes. We do not sell or share data with third parties.</p>
  
  <h2>Data Storage</h2>
  <p>Data is stored locally on your device and synchronized to our secure servers. Data is encrypted in transit and at rest.</p>
  
  <h2>Data Security</h2>
  <p>We implement industry-standard security measures including encryption, access controls, and regular security audits.</p>
  
  <h2>User Rights</h2>
  <p>Users have the right to access, modify, and delete their data. Contact support@ahgi.id for data requests.</p>
  
  <h2>Contact</h2>
  <p>For privacy concerns: privacy@ahgi.id</p>
  
  <p>Last updated: October 12, 2025</p>
</body>
</html>
```

Host at: `https://ahgi.id/privacy-policy.html`

#### Distribution
```
✓ Visibility: Public
✓ Regions: Indonesia (primary), Global (optional)
✓ Pricing: Free
```

### 4. Submit for Review

1. Review all information
2. Click "Submit for Review"
3. Wait 1-3 business days
4. Monitor email for feedback

### 5. Review Process

**What Google Reviews**:
- Manifest compliance
- Privacy policy
- Permissions justification
- Code quality
- Security

**Common Rejection Reasons**:
- Missing privacy policy
- Excessive permissions
- Misleading descriptions
- Policy violations
- Security issues

**If Rejected**:
1. Read feedback carefully
2. Fix issues
3. Re-submit
4. Usually faster second review

---

## ✅ Post-Deployment

### 1. Publish Announcement

**Channels**:
- Website: ahgi.id
- Email: Newsletter to healthcare partners
- Social media: LinkedIn, Twitter
- WhatsApp: Broadcast to user groups
- Documentation: Update docs.ahgi.id

**Template**:
```
🎉 AHGI QuickScreen Chrome Extension - Now Available!

TB screening kini lebih mudah dengan Chrome Extension kami!

✅ Install langsung dari Chrome Web Store
✅ AI analysis dalam <10 detik
✅ Auto-sync ke sistem
✅ Gratis untuk petugas kesehatan

👉 Install now: [Chrome Web Store Link]
📖 User Guide: docs.ahgi.id/quickscreen
🎥 Video Tutorial: youtube.com/@ahgi

Feedback & support: support@ahgi.id

#TBIndonesia #HealthTech #AIHealth #AHGI
```

### 2. Monitor Metrics

Track in Chrome Web Store Dashboard:
- **Impressions**: Store page views
- **Installations**: Install count
- **Weekly Users**: Active users
- **Rating**: User ratings
- **Reviews**: User feedback

### 3. User Support

Setup support channels:
- **Email**: support@ahgi.id (Response SLA: 24h)
- **WhatsApp**: +62-xxx-xxxx-xxxx
- **Documentation**: Keep updated
- **FAQ**: Based on common questions

### 4. Collect Feedback

**Methods**:
- In-app feedback form
- Email surveys
- User interviews
- Analytics data
- Store reviews

**Act on Feedback**:
- Bug fixes: High priority
- Feature requests: Evaluate & prioritize
- UX improvements: Continuous iteration

### 5. Plan Updates

**Update Schedule**:
- **Patch**: As needed (bugs)
- **Minor**: Monthly (features)
- **Major**: Quarterly (big changes)

**Update Process**:
1. Develop & test
2. Update version in manifest.json
3. Update CHANGELOG.md
4. Create new ZIP
5. Upload to store
6. Submit for review
7. Communicate changes to users

---

## 📊 Success Metrics

### KPIs to Track

**Adoption**:
- Total installations
- Daily active users (DAU)
- Weekly active users (WAU)
- User retention rate

**Usage**:
- Screenings per day
- Average screenings per user
- Features usage (audio vs X-ray vs questionnaire)
- Sync success rate

**Quality**:
- High-risk detection rate
- False positive/negative rate
- User satisfaction score
- Store rating

**Technical**:
- API response time
- Error rate
- Crash rate
- Sync success rate

---

## 🔄 Maintenance

### Regular Tasks

**Weekly**:
- Monitor error logs
- Check user reviews
- Review support tickets
- Update documentation

**Monthly**:
- Security updates
- Performance optimization
- Feature improvements
- Usage analytics review

**Quarterly**:
- Major version release
- User survey
- Security audit
- Competitor analysis

---

## 🆘 Rollback Plan

If critical issue found after deployment:

### 1. Immediate Actions
```bash
1. Unpublish extension from store (if critical)
2. Post notice on website
3. Email users about issue
4. Prepare hotfix
```

### 2. Fix & Redeploy
```bash
1. Identify root cause
2. Develop fix
3. Test thoroughly
4. Increment patch version
5. Upload to store
6. Fast-track review (contact Google)
```

### 3. Communication
```bash
1. Apologize to users
2. Explain issue & fix
3. Provide workaround if available
4. Update documentation
5. Post-mortem analysis
```

---

## 📞 Resources

### Chrome Web Store
- **Dashboard**: https://chrome.google.com/webstore/devconsole/
- **Policies**: https://developer.chrome.com/docs/webstore/program-policies/
- **Best Practices**: https://developer.chrome.com/docs/webstore/best-practices/

### Support
- **Google Support**: https://support.google.com/chrome_webstore/
- **Developer Forum**: https://groups.google.com/a/chromium.org/g/chromium-extensions

### AHGI
- **Website**: https://ahgi.id
- **Documentation**: https://docs.ahgi.id
- **Support**: support@ahgi.id

---

## ✅ Final Checklist

Before clicking "Publish":

- [ ] All features tested
- [ ] Icons added and optimized
- [ ] Screenshots uploaded
- [ ] Description written
- [ ] Privacy policy published
- [ ] Version number correct
- [ ] CHANGELOG updated
- [ ] Support channels ready
- [ ] Monitoring setup
- [ ] Backup of source code
- [ ] Rollback plan ready
- [ ] Team briefed
- [ ] Users notified

---

**🎉 Ready to Deploy!**

Good luck with your Chrome Extension launch! 🚀

---

**Last Updated**: October 12, 2025

