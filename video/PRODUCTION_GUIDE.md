# 🎬 AHGI Video - Technical Production Guide

Step-by-step technical guide for video production

---

## 📋 Table of Contents

1. [Pre-Production Setup](#pre-production-setup)
2. [Screen Recording](#screen-recording)
3. [Voiceover Recording](#voiceover-recording)
4. [Video Editing](#video-editing)
5. [Motion Graphics](#motion-graphics)
6. [Audio Mixing](#audio-mixing)
7. [Color Grading](#color-grading)
8. [Export Settings](#export-settings)
9. [Quality Control](#quality-control)
10. [Distribution](#distribution)

---

## 1. Pre-Production Setup

### **Environment Preparation**

#### **For Mobile App Recording (`/apps`)**
```bash
cd apps
npm run build
npm run start
```

**Setup Checklist:**
- [ ] Clear all notifications
- [ ] Set device to Do Not Disturb
- [ ] Battery: 100% or hidden
- [ ] Time: Set to 10:00 AM
- [ ] Demo account with complete data
- [ ] Test all 15 AI modules work
- [ ] Smart Pillbox shows data
- [ ] Chatbot responds properly

#### **For Web Dashboard Recording (`/webs`)**
```bash
cd webs/ahgi-guardian-hub-main
npm install
npm run dev
```

**Setup Checklist:**
- [ ] Browser: Chrome latest, full screen
- [ ] Clear cache and cookies
- [ ] Hide bookmarks bar
- [ ] Zoom: 100%
- [ ] Resolution: 1920x1080
- [ ] Populate with demo data
- [ ] Test heatmap loads
- [ ] Case management has patients
- [ ] IoT devices show status

#### **For IoT Backend (`/iot`)**
```bash
cd iot
python run.py
```

**Setup Checklist:**
- [ ] Server running on port 8000
- [ ] 6 devices showing different statuses
- [ ] Alerts populated
- [ ] Run device simulator for live updates

#### **For WhatsApp Bot (`/wabot`)**
```bash
cd wabot
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
```

**Setup Checklist:**
- [ ] Bot connected to WhatsApp
- [ ] Test account ready
- [ ] Prepare scripted conversations
- [ ] Screenshots or screen recording ready

---

## 2. Screen Recording

### **Tools**

**Mac:**
- QuickTime Player (built-in, free)
- ScreenFlow ($149, professional)
- Command: `Cmd + Shift + 5`

**Windows:**
- OBS Studio (free, open-source)
- Camtasia ($299, easy to use)
- Windows Game Bar (`Win + G`)

**iOS:**
- Built-in screen recording
- Settings → Control Center → Add Screen Recording
- Or QuickTime + Lightning cable

**Android:**
- Built-in screen recorder
- Or use `scrcpy` for computer mirroring

### **Recording Settings**

```
Resolution: 1920x1080 (desktop) or 1080x1920 (mobile)
Frame Rate: 60fps (smooth) or 30fps (standard)
Bitrate: 10-20 Mbps
Format: MP4 or MOV
Audio: Optional (can add voiceover later)
```

### **Recording Checklist**

**Before Each Recording:**
- [ ] Close unnecessary apps
- [ ] Clear desktop clutter
- [ ] Disable notifications
- [ ] Test audio if recording
- [ ] Do a 10-second test recording
- [ ] Check lighting (for physical devices)

**During Recording:**
- [ ] Move cursor/finger slowly and deliberately
- [ ] Pause 2 seconds before and after actions
- [ ] Click/tap clearly
- [ ] Scroll smoothly
- [ ] Allow transitions to complete
- [ ] Record each scene 2-3 times (safety takes)

**After Recording:**
- [ ] Review footage immediately
- [ ] Check for glitches or errors
- [ ] Re-record if needed
- [ ] Rename files descriptively
- [ ] Back up to cloud storage

### **Recommended File Naming**

```
AHGI_Scene01_OpeningLogo_Take01.mp4
AHGI_Scene04_MobileApp_HomeTab_Take02.mp4
AHGI_Scene06_WebDashboard_Heatmap_Take01.mp4
AHGI_Scene07_WhatsAppBot_Conversation_Take03.mp4
```

---

## 3. Voiceover Recording

### **Equipment Setup**

**Minimum:**
- USB Condenser Microphone ($50-100)
  - Blue Yeti
  - Audio-Technica AT2020USB+
  - Rode NT-USB
- Quiet room
- Headphones

**Professional:**
- XLR Microphone + Audio Interface
- Acoustic treatment (foam panels)
- Pop filter
- Boom arm

### **Recording Software**

- **Free**: Audacity (Windows/Mac/Linux)
- **Mac**: GarageBand (built-in)
- **Professional**: Adobe Audition, Logic Pro

### **Recording Settings**

```
Sample Rate: 48 kHz
Bit Depth: 24-bit
Format: WAV (uncompressed)
Mono (single voice)
Input Level: Peak at -12dB to -6dB
```

### **Recording Process**

1. **Warm Up Voice** (5-10 minutes)
   - Hum scales
   - Tongue twisters
   - Lip trills
   - Drink room temperature water

2. **Set Up**
   - Position mic 6-8 inches from mouth
   - Slightly off-axis (not directly in front)
   - Pop filter 2-3 inches from mic
   - Wear headphones to monitor

3. **Record**
   - Read through script once (don't record)
   - Record 2-3 seconds of room tone (silence)
   - Record each section 2-3 times
   - Pause between takes
   - Mark good takes with notes

4. **Edit**
   - Remove breaths (or reduce volume)
   - Cut mistakes and retakes
   - Add room tone for gaps
   - Normalize audio to -3dB peak
   - Export as WAV 48kHz 24-bit

### **Voice Direction Reminders**

- **Opening**: Serious, empathetic
- **Problem**: Concerned, understanding
- **Solution**: Hopeful, energetic
- **Demo**: Clear, professional
- **Impact**: Inspiring, emotional
- **CTA**: Warm, inviting
- **Closing**: Powerful, memorable

---

## 4. Video Editing

### **Software Recommendations**

**Free:**
- **DaVinci Resolve** (FREE, professional-grade!)
  - Download: [blackmagicdesign.com](https://www.blackmagicdesign.com/products/davinciresolve)
  - Full-featured, no watermark
  - Color grading built-in

**Paid:**
- **Adobe Premiere Pro** ($20.99/month)
  - Industry standard
  - Integrates with After Effects
  
- **Final Cut Pro** ($299 one-time, Mac only)
  - Fast, optimized for Mac
  - Magnetic timeline

### **Project Setup**

**DaVinci Resolve:**
```
1. New Project → "AHGI_Video_4K"
2. Project Settings:
   - Timeline Resolution: 3840x2160 (4K) or 1920x1080
   - Frame Rate: 30fps or 60fps
   - Playback Frame Rate: Match timeline
   - Color Space: Rec. 709
3. Create Bins:
   - Screen Recordings
   - Voiceover
   - Music
   - Sound Effects
   - Graphics
```

### **Editing Workflow**

#### **Step 1: Import Assets**
- Import all screen recordings
- Import voiceover (ID and EN)
- Import music and SFX
- Import graphics (logo, icons)

#### **Step 2: Rough Cut**
- Follow storyboard scene by scene
- Place screen recordings on timeline
- Trim to best takes
- Remove mistakes
- Don't worry about timing yet

#### **Step 3: Sync Voiceover**
- Add voiceover track
- Sync with video clips
- Adjust clip speed if needed (90-110%)
- Add pauses where needed

#### **Step 4: Add Music**
- Add background music track
- Fade in/out at scene changes
- Duck music volume when voice speaks
- Keep music at -20dB to -25dB when voice present

#### **Step 5: Add Transitions**
- Use simple transitions (cross dissolve, fade)
- Keep transitions short (0.3-0.5 seconds)
- Match transition style throughout

#### **Step 6: Add Text Overlays**
- Add scene titles
- Add statistics
- Add contact information
- Add subtitles (separate track)

### **Keyboard Shortcuts (DaVinci Resolve)**

```
I/O - Mark In/Out points
Cmd+B (Mac) / Ctrl+B (Win) - Blade tool (cut)
Delete - Delete selected clip
Cmd+T - Add transition
Cmd+Z - Undo
Spacebar - Play/Pause
```

---

## 5. Motion Graphics

### **Logo Animation**

**Tools:**
- Adobe After Effects (professional)
- Apple Motion (Mac)
- DaVinci Resolve Fusion (built-in)

**AHGI Logo Animation:**
```
1. Import logo SVG
2. Separate layers (cross, circuits)
3. Animate:
   - Fade in (0.5s)
   - Circuit lines draw on (1s)
   - Pulse effect on cross (loop)
   - Glow effect
4. Export as MP4 with alpha or PNG sequence
```

### **Text Animations**

**Statistics Count-Up:**
```javascript
// Pseudo-code for number animation
from: 0
to: 1247
duration: 2 seconds
easing: ease-out
```

**Text Appear Effects:**
- Fade in + slight scale up
- Slide in from left/right
- Type-on effect (for emphasis)

### **Icon Animations**

- Icons drop in with bounce
- Check marks appear with scale
- X marks with shake effect
- Loading spinners for AI processing

---

## 6. Audio Mixing

### **Audio Tracks Setup**

```
Track 1: Voiceover (main)
Track 2: Background Music
Track 3: Sound Effects
Track 4: Ambient/Room Tone
```

### **Volume Levels**

```
Voiceover: -3dB to 0dB (peak)
Music (with voice): -25dB to -20dB
Music (no voice): -15dB to -10dB
Sound Effects: -10dB to -6dB
Overall Master: -3dB (for headroom)
```

### **EQ Settings**

**Voiceover:**
- High-pass filter at 80Hz (remove rumble)
- Boost 2-5kHz slightly (presence)
- De-ess 6-8kHz (reduce sibilance)

**Music:**
- High-pass at 100Hz (reduce bass clash)
- Reduce 2-5kHz (make room for voice)

### **Audio Effects**

- **Compression**: Ratio 3:1, Threshold -12dB
- **De-esser**: Frequency 6-8kHz, Ratio 5:1
- **Limiter**: Ceiling -1dB (prevent clipping)
- **Noise Reduction**: Remove background hum (if needed)

### **Ducking (Automatic Volume Reduction)**

When voiceover speaks, music automatically lowers:
```
Threshold: -30dB
Ratio: 4:1
Attack: 10ms
Release: 500ms
Reduction: 10-15dB
```

---

## 7. Color Grading

### **Why Color Grade?**

- Consistency across different screen recordings
- Professional look
- Match brand colors
- Correct exposure/white balance issues

### **Basic Color Correction**

1. **Exposure**: Ensure proper brightness
2. **White Balance**: Correct color temperature
3. **Contrast**: Add depth
4. **Saturation**: Enhance colors (don't overdo)

### **AHGI Brand Color LUT**

Create custom LUT to match AHGI colors:
```
Primary: #0ea5e9 (Sky Blue) - slightly boost blues
Secondary: #06b6d4 (Cyan) - enhance cyan channel
Warmth: Slightly cool (tech feel)
Contrast: Medium-high (crisp)
```

### **DaVinci Resolve Color Wheels**

**Lift** (Shadows): Slightly blue tint
**Gamma** (Midtones): Enhance skin tones
**Gain** (Highlights): Slightly desaturate

---

## 8. Export Settings

### **Master Copy** (Archive)

```
Format: QuickTime (MOV) or MP4
Codec: ProRes 422 HQ (Mac) or H.264 (universal)
Resolution: 3840x2160 (4K)
Frame Rate: Match timeline (30fps or 60fps)
Bitrate: 50-100 Mbps
Audio: PCM 48kHz 24-bit (uncompressed)
```

### **YouTube 4K**

```
Format: MP4
Codec: H.264
Resolution: 3840x2160
Frame Rate: 30fps or 60fps
Bitrate: 40-50 Mbps (VBR 2-pass)
Audio: AAC 320 kbps
Profile: High
Level: 5.1
```

### **LinkedIn/Facebook 1080p**

```
Format: MP4
Codec: H.264
Resolution: 1920x1080
Frame Rate: 30fps
Bitrate: 10-15 Mbps
Audio: AAC 192 kbps
Profile: Main
Level: 4.1
Add Subtitles: Hardcoded or separate SRT
```

### **Instagram/TikTok (Vertical)**

```
Format: MP4
Codec: H.264
Resolution: 1080x1920
Frame Rate: 30fps
Bitrate: 8-10 Mbps
Audio: AAC 192 kbps
Duration: 60 seconds max (cut longer video into clips)
```

### **Export Checklist**

- [ ] Correct resolution
- [ ] Correct aspect ratio
- [ ] Audio synced
- [ ] No black frames at start/end
- [ ] Volume levels correct
- [ ] Subtitles included (if applicable)
- [ ] File size reasonable (<500MB for 4K, <100MB for 1080p)
- [ ] Test playback on target platform

---

## 9. Quality Control

### **QC Checklist**

**Visual:**
- [ ] No dropped frames
- [ ] No visual artifacts or glitches
- [ ] Transitions smooth
- [ ] Text readable on mobile
- [ ] Colors consistent
- [ ] Brand logo clear
- [ ] No typos in text overlays

**Audio:**
- [ ] Voiceover clear and intelligible
- [ ] No pops, clicks, or distortion
- [ ] Music balanced (not too loud)
- [ ] Sound effects appropriate
- [ ] No dead silence (room tone in gaps)
- [ ] Audio synced with video

**Content:**
- [ ] All 11 scenes included
- [ ] Correct statistics shown
- [ ] Contact info correct
- [ ] QR codes functional (if included)
- [ ] CTA clear and prominent
- [ ] Duration: 4:15 - 4:25

**Technical:**
- [ ] Plays smoothly on YouTube
- [ ] Plays smoothly on mobile
- [ ] Subtitles work (if included)
- [ ] Thumbnail displays correctly
- [ ] File uploads successfully

### **Test Viewing**

Watch the video on:
- [ ] Desktop computer (large screen)
- [ ] Laptop
- [ ] Smartphone (iOS)
- [ ] Smartphone (Android)
- [ ] Tablet
- [ ] With headphones
- [ ] With speakers
- [ ] With sound OFF (subtitle test)

---

## 10. Distribution

### **YouTube Upload**

**Title:**
```
AHGI - AI Health Guardian Indonesia: Revolutionizing TB Care with AI & IoT
```

**Description:**
```
AHGI (AI Health Guardian Indonesia) adalah ekosistem lengkap berbasis AI dan IoT untuk deteksi, monitoring, dan perawatan tuberkulosis.

🏥 Features:
✅ 15 AI Screening Modules
✅ Smart Pillbox & IoT Devices
✅ 24/7 WhatsApp AI Assistant
✅ Real-time Patient Monitoring
✅ Admin Dashboard for Healthcare Providers

📱 Download App: https://ahgi.id/app
🌐 Web Dashboard: https://ahgi.id/admin
💬 WhatsApp Bot: +62-XXX-XXXX-XXXX

#AHGI #TBCare #AIHealthcare #IoTHealth #Indonesia #Tuberculosis #HealthTech

---

Timestamps:
0:00 - Introduction
0:40 - What is AHGI?
1:00 - Mobile App Demo
2:10 - Web Dashboard
2:40 - WhatsApp Bot
3:00 - IoT Devices
3:30 - The Impact
3:50 - Call to Action

---

Contact: info@ahgi.id
Website: https://ahgi.id

Made with ❤️ in Indonesia
```

**Tags:**
```
AHGI, AI Healthcare, Tuberculosis, TB Detection, IoT Health, Smart Pillbox, Health Tech Indonesia, AI Screening, WhatsApp Health Bot, Telemedicine, Healthcare Innovation, Medical AI, TB Care, DOTS, Indonesia Health
```

**Thumbnail Design:**
- High contrast colors
- AHGI logo prominent
- Text: "AI + IoT for TB Care"
- Face (if available) for human connection
- Resolution: 1280x720

### **Social Media Posts**

**LinkedIn:**
```
🏥 Introducing AHGI - Revolutionizing TB Care in Indonesia

With 824,000+ new TB cases annually in Indonesia, we need better solutions. AHGI combines AI and IoT to provide:

✅ 15 AI screening modules for early detection
✅ Smart Pillbox for medication adherence
✅ 24/7 WhatsApp AI assistant
✅ Real-time patient monitoring for healthcare providers

Results so far:
📊 1,247+ screenings conducted
👥 2,134+ patients monitored
📈 87% medication adherence
🎯 94% early detection rate

Watch our video to learn more 👇

#HealthTech #AIHealthcare #Tuberculosis #Innovation #Indonesia
```

**Instagram Caption:**
```
💙 Every breath matters.

AHGI is transforming TB care in Indonesia with AI and IoT. From early detection to daily medication reminders, we're making healthcare accessible for everyone.

🎥 Watch our full video (link in bio)
📱 Download app: ahgi.id/app

#AHGI #TBCare #HealthTech #AIforGood #MadeInIndonesia #HealthcareInnovation #SocialImpact
```

**Twitter/X:**
```
824,000+ TB cases in Indonesia every year. 

AHGI is changing that with AI-powered screening, IoT medication tracking, and 24/7 WhatsApp support.

Watch how we're revolutionizing TB care 👇

#HealthTech #AI #Indonesia
```

---

## ✅ Final Delivery Checklist

- [ ] Master copy (4K ProRes/MP4)
- [ ] YouTube 4K version
- [ ] LinkedIn 1080p version
- [ ] Instagram vertical version
- [ ] TikTok vertical version
- [ ] 5 short clips (30-60s each)
- [ ] Thumbnail (1280x720 PNG)
- [ ] Subtitle files (ID.srt and EN.srt)
- [ ] YouTube description
- [ ] Social media captions
- [ ] Hashtags list
- [ ] Voiceover audio files (backup)
- [ ] Project file (backup)
- [ ] All source footage (backup)

---

## 🎓 Additional Resources

**Tutorials:**
- DaVinci Resolve: https://www.blackmagicdesign.com/products/davinciresolve/training
- Premiere Pro: Adobe Learn & Support
- Color Grading: YouTube - "Color Grading for Beginners"
- Audio Mixing: YouTube - "Video Audio Mixing Tutorial"

**Assets:**
- Music: Epidemic Sound, Artlist, YouTube Audio Library
- SFX: Freesound.org, Zapsplat.com
- Fonts: Google Fonts (free), Adobe Fonts
- Icons: Lucide Icons, Flaticon

---

**🎬 You're now ready to produce a professional AHGI video!**

Follow this guide step-by-step, and you'll create something amazing! 🚀

---

Questions? Contact: video@ahgi.id

