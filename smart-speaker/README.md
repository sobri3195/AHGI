# 🔊 AHGI Smart Speaker Integration

Voice-based TB medication reminders dan health monitoring melalui Google Assistant & Amazon Alexa.

## 🎯 Features

### ✨ Voice Commands

#### Google Assistant
```
"Hey Google, talk to AHGI Health"
"Hey Google, check my TB medication"
"Hey Google, record my cough for analysis"
"Hey Google, ask AHGI about my adherence"
"Hey Google, set medication reminder for 8 AM"
```

#### Amazon Alexa
```
"Alexa, open AHGI Health"
"Alexa, ask AHGI to check my medication"
"Alexa, tell AHGI to record my cough"
"Alexa, ask AHGI for adherence report"
"Alexa, tell AHGI to set reminder at 8 PM"
```

### 🎤 Core Capabilities
- **Medication Reminders**: Check jadwal obat TB harian
- **Cough Recording**: Rekam dan analisis suara batuk dengan AI
- **Adherence Monitoring**: Laporan kepatuhan minum obat
- **Health Tips**: Tips kesehatan untuk pasien TB
- **Emergency Help**: Panduan kondisi darurat

### 💡 Use Cases
- **Hands-Free**: Cocok untuk lansia atau pasien dengan mobilitas terbatas
- **Medication Compliance**: Pengingat rutin tanpa perlu buka aplikasi
- **Passive Monitoring**: Check status kesehatan sambil aktivitas lain
- **Accessibility**: Untuk pasien dengan keterbatasan visual

## 📁 Project Structure

```
smart-speaker/
├── src/
│   ├── google-assistant/
│   │   ├── index.js          # Google Assistant handlers
│   │   └── actions.yaml      # Actions configuration
│   │
│   ├── alexa/
│   │   ├── index.js          # Alexa skill handlers
│   │   └── skill.json        # Skill manifest
│   │
│   ├── shared/
│   │   ├── api-client.js     # AHGI API client
│   │   └── utils.js          # Shared utilities
│   │
│   └── index.js              # Main entry point
│
├── config/
│   ├── google/               # Google Actions config
│   └── alexa/                # Alexa Skill config
│
├── package.json
└── README.md
```

## 🚀 Setup

### Prerequisites
```bash
Node.js 16+
Google Actions CLI (gactions)
Alexa Skills Kit CLI (ask-cli)
```

### Installation
```bash
cd smart-speaker
npm install
```

### Configuration

Create `.env` file:
```bash
AHGI_API_URL=https://api.ahgi.id
AHGI_API_KEY=your_api_key
GOOGLE_PROJECT_ID=your_google_project_id
ALEXA_SKILL_ID=your_alexa_skill_id
```

## 🔧 Development

### Google Assistant

#### Setup
```bash
# Login to Google Actions
gactions login

# Initialize project
gactions init

# Deploy to preview
npm run deploy:google
```

#### Test
```bash
# Test in simulator
gactions test

# Or use Google Assistant app
"Hey Google, talk to AHGI Health in preview"
```

### Amazon Alexa

#### Setup
```bash
# Login to Alexa Developer Console
ask configure

# Deploy skill
npm run deploy:alexa
```

#### Test
```bash
# Test in ASK Console
ask dialog --locale en-US

# Or use Alexa app
"Alexa, open AHGI Health"
```

## 🎨 Voice Flow

### Medication Check Flow
```
User: "Hey Google, check my medication"
  ↓
Assistant: Fetches schedule from API
  ↓
Assistant: "You have 2 doses left today. 
            Next: Rifampicin at 8 PM"
  ↓
User: "Set reminder"
  ↓
Assistant: "Reminder set for 8 PM daily"
```

### Cough Recording Flow
```
User: "Alexa, record my cough"
  ↓
Alexa: "Please cough 3-5 times clearly. Starting now."
  ↓
[Recording 10 seconds]
  ↓
Alexa: "Analyzing your cough..."
  ↓
[Send to AHGI API]
  ↓
Alexa: "Risk score: 35%. Low risk. 
        Condition looks good!"
```

## 📊 API Integration

### Required Endpoints

```javascript
// Get medication schedule
GET /api/medication/schedule?userId={userId}
Response: {
  medications: [
    {
      name: "Rifampicin",
      time: "08:00",
      taken: false,
      isToday: true
    }
  ]
}

// Analyze cough
POST /api/cough-analysis
Body: {
  userId: "USER123",
  audioData: "base64_or_url",
  source: "google-assistant"
}
Response: {
  riskScore: 35,
  riskLevel: "low"
}

// Get adherence report
GET /api/adherence/report?userId={userId}&period=week
Response: {
  takenDoses: 12,
  totalDoses: 14,
  adherenceRate: 85.7
}

// Create reminder
POST /api/reminders/create
Body: {
  userId: "USER123",
  medication: "Rifampicin",
  time: "20:00",
  enabled: true
}
```

## 🔐 Authentication

### Account Linking

#### Google Assistant
1. Setup OAuth in Google Actions Console
2. Configure account linking
3. Users link via Google Home app

#### Alexa
1. Setup OAuth in Alexa Developer Console
2. Configure account linking
3. Users link via Alexa app

### User ID Mapping
```javascript
// Store mapping
userId (AHGI) ↔ googleUserId / alexaUserId

// Retrieve in handler
const userId = getUserIdFromSession(handlerInput);
```

## 🎙️ Supported Languages

Currently:
- 🇮🇩 Indonesian (Bahasa Indonesia)

Coming soon:
- 🇬🇧 English
- 🇯🇻 Javanese

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:integration
```

### Manual Testing

**Google Assistant**:
1. Open Google Assistant app
2. Settings → Your Actions → AHGI Health
3. Test all voice commands

**Alexa**:
1. Open Alexa app
2. Skills → Your Skills → AHGI Health
3. Test all voice commands

## 📱 User Setup

### For Patients

#### Google Assistant
```
1. Install Google Home app
2. Search "AHGI Health"
3. Link AHGI account
4. Say "Hey Google, talk to AHGI Health"
```

#### Alexa
```
1. Install Alexa app
2. Skills → Search "AHGI Health"
3. Enable skill
4. Link AHGI account
5. Say "Alexa, open AHGI Health"
```

## 🌟 Advanced Features

### Multi-User Support
```javascript
// Recognize different users
"Hey Google, check medication for Budi"
"Alexa, what's Ani's adherence rate?"
```

### Proactive Reminders
```javascript
// Push notifications at scheduled times
Google Assistant: "Hi! Time to take your Rifampicin"
Alexa: "Reminder: Take your TB medication now"
```

### Routine Integration
```javascript
// Google Routines
"Good morning" → Check medication + Health tip

// Alexa Routines
"Bedtime" → Medication check + Set alarm
```

## 🚀 Deployment

### Google Assistant

```bash
# Test in preview
gactions deploy preview

# Submit for review
gactions release

# Publish
# After approval, available in Google Assistant directory
```

### Amazon Alexa

```bash
# Deploy to development
ask deploy

# Submit for certification
# Via Alexa Developer Console

# Publish
# After certification, available in Alexa Skills Store
```

## 📊 Analytics

### Track Metrics
- Voice command usage
- User engagement
- Feature popularity
- Error rates
- Session duration

### Tools
- Google Actions Console Analytics
- Alexa Developer Console Analytics
- Custom logging to AHGI backend

## 🐛 Troubleshooting

### Common Issues

**Voice Recognition**:
```
Issue: Commands not recognized
Solution: 
- Speak clearly and slowly
- Reduce background noise
- Check microphone settings
```

**Account Linking**:
```
Issue: Cannot link account
Solution:
- Check OAuth configuration
- Verify redirect URLs
- Re-authenticate
```

**API Errors**:
```
Issue: Data not loading
Solution:
- Check internet connection
- Verify API endpoints
- Check authentication
```

## 📄 License

MIT License - See LICENSE file

## 📞 Support

- **Email**: support@ahgi.id
- **Docs**: https://docs.ahgi.id/smart-speaker
- **Issues**: GitHub Issues

---

**Version**: 1.0.0  
**Last Updated**: October 12, 2025  
**Organization**: AI Health Guardian Indonesia (AHGI)

**Voice-Enabled Healthcare** 🔊🏥💚

