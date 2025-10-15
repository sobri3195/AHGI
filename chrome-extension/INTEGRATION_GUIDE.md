# 🔌 Integration Guide - AHGI QuickScreen Extension

Panduan lengkap untuk mengintegrasikan Chrome Extension dengan existing backend AHGI.

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Backend Requirements](#backend-requirements)
3. [API Endpoints](#api-endpoints)
4. [Authentication](#authentication)
5. [Data Flow](#data-flow)
6. [SATUSEHAT Integration](#satusehat-integration)
7. [Testing Integration](#testing-integration)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

Extension ini akan terintegrasi dengan:
- **Backend AHGI** (`apps/` folder) - Main API server
- **IoT System** (optional) - Device data
- **SATUSEHAT** (optional) - Ministry of Health system
- **Web Dashboard** - Admin panel

### Integration Architecture

```
┌─────────────────────┐
│  Chrome Extension   │
│  (AHGI QuickScreen) │
└──────────┬──────────┘
           │
           │ HTTP/HTTPS
           │
┌──────────▼──────────┐
│   Backend API       │
│   (apps/server.ts)  │
└──────────┬──────────┘
           │
     ┌─────┴─────┐
     │           │
┌────▼───┐  ┌───▼────┐
│Database│  │SATUSEHAT│
│(SQLite)│  │   API   │
└────────┘  └─────────┘
```

---

## 🔧 Backend Requirements

### 1. Add Extension Routes to Backend

Edit `apps/src/app/api/` dan tambahkan routes berikut:

#### File: `apps/src/app/api/extension/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Health check endpoint
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
}
```

#### File: `apps/src/app/api/ai-screening/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    // Get auth token
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    
    // Verify token (implement your token verification)
    const user = await verifyToken(token);
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // Parse multipart form data
    const formData = await request.formData();
    const patientId = formData.get('patientId') as string;
    const patientName = formData.get('patientName') as string;
    const coughAudio = formData.get('coughAudio') as File;
    const chestXray = formData.get('chestXray') as File;

    // Validate input
    if (!patientId || !patientName) {
      return NextResponse.json(
        { error: 'Patient ID and Name required' },
        { status: 400 }
      );
    }

    // Process audio if provided
    let audioScore = 0;
    if (coughAudio) {
      // TODO: Call your cough AI model
      audioScore = await analyzeCoughAudio(coughAudio);
    }

    // Process X-ray if provided
    let xrayScore = 0;
    if (chestXray) {
      // TODO: Call your X-ray AI model
      xrayScore = await analyzeXray(chestXray);
    }

    // Calculate final risk score
    const riskScore = Math.max(audioScore, xrayScore);
    const riskLevel = getRiskLevel(riskScore);

    // Save to database
    const result = await db.screening.create({
      data: {
        patientId,
        patientName,
        riskScore,
        riskLevel,
        source: 'extension',
        userId: user.id,
        timestamp: new Date(),
        audioScore,
        xrayScore
      }
    });

    // Return result
    return NextResponse.json({
      patientId,
      patientName,
      riskScore,
      riskLevel,
      recommendations: getRecommendations(riskLevel),
      timestamp: result.timestamp.toISOString()
    });

  } catch (error) {
    console.error('AI Screening error:', error);
    return NextResponse.json(
      { error: 'Analysis failed' },
      { status: 500 }
    );
  }
}

function getRiskLevel(score: number): string {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

function getRecommendations(level: string): string {
  switch (level) {
    case 'high':
      return 'Immediate referral to TB specialist. Order GeneXpert/culture test.';
    case 'medium':
      return 'Schedule sputum examination. Follow-up in 1 week.';
    case 'low':
      return 'Monitor symptoms. Educate about TB prevention.';
    default:
      return 'Consult with healthcare provider.';
  }
}

// Mock AI functions - replace with actual AI calls
async function analyzeCoughAudio(audio: File): Promise<number> {
  // TODO: Implement actual cough analysis
  // For now, return random score for testing
  return Math.floor(Math.random() * 100);
}

async function analyzeXray(image: File): Promise<number> {
  // TODO: Implement actual X-ray analysis
  // For now, return random score for testing
  return Math.floor(Math.random() * 100);
}

async function verifyToken(token: string): Promise<any> {
  // TODO: Implement actual token verification
  // For testing, accept "demo-token"
  if (token === 'demo-token') {
    return { id: 1, name: 'Demo User' };
  }
  return null;
}
```

#### File: `apps/src/app/api/sync/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const data = await request.json();
    const { results } = data;

    if (!results || !Array.isArray(results)) {
      return NextResponse.json(
        { error: 'Invalid data format' },
        { status: 400 }
      );
    }

    // Save each result to database
    let synced = 0;
    for (const result of results) {
      try {
        await db.screening.upsert({
          where: { 
            patientId_timestamp: {
              patientId: result.patientId,
              timestamp: new Date(result.timestamp)
            }
          },
          update: result,
          create: result
        });
        synced++;
      } catch (error) {
        console.error('Sync error for result:', error);
      }
    }

    return NextResponse.json({
      success: true,
      synced
    });

  } catch (error) {
    console.error('Sync error:', error);
    return NextResponse.json(
      { error: 'Sync failed' },
      { status: 500 }
    );
  }
}
```

### 2. Enable CORS

Edit `apps/next.config.ts`:

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### 3. Update Database Schema

Edit `apps/prisma/schema.prisma` - tambahkan:

```prisma
model Screening {
  id          Int      @id @default(autoincrement())
  patientId   String
  patientName String
  riskScore   Int
  riskLevel   String
  source      String   // 'extension', 'web', 'iot'
  userId      Int
  timestamp   DateTime @default(now())
  audioScore  Int?
  xrayScore   Int?
  
  @@unique([patientId, timestamp])
  @@index([userId])
  @@index([riskLevel])
}
```

Run migration:

```bash
cd apps
npx prisma migrate dev --name add_screening
```

---

## 🔐 Authentication

### Token Generation

Backend harus provide endpoint untuk generate token:

```typescript
// apps/src/app/api/auth/token/route.ts

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();
  
  // Verify credentials
  const user = await verifyCredentials(username, password);
  if (!user) {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );
  }
  
  // Generate token (use JWT or similar)
  const token = generateToken(user);
  
  return NextResponse.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role
    }
  });
}
```

### Extension Token Configuration

Users akan set token di extension settings:
1. Login ke web dashboard
2. Go to Settings → API Keys
3. Generate new token
4. Copy token
5. Paste di extension settings

---

## 📊 Data Flow

### 1. Screening Flow

```
Extension               Backend                 Database
   │                      │                        │
   │──Upload Data────────>│                        │
   │                      │──Process AI───────────>│
   │                      │<──AI Result────────────│
   │<──Analysis Result────│                        │
   │                      │──Save Result──────────>│
   │──Manual Sync────────>│                        │
   │                      │──Update Records───────>│
   │<──Sync Success───────│                        │
```

### 2. Notification Flow

```
Backend                Extension
   │                      │
   │──New High Risk───────>│ (via background sync)
   │                      │
   │                      │──Check Notifications──>
   │<──Notification List───│
   │                      │
   │                      │──Display Alert
```

---

## 🏥 SATUSEHAT Integration

### Setup

1. Register di SATUSEHAT Portal
2. Get Organization ID
3. Get API credentials
4. Configure di backend

### Implementation

```typescript
// apps/src/lib/satusehat.ts

export async function syncToSatusehat(screeningData: any) {
  const satusehatToken = await getSatusehatToken();
  
  // Convert to FHIR R4 Observation
  const observation = {
    resourceType: 'Observation',
    status: 'final',
    category: [{
      coding: [{
        system: 'http://terminology.hl7.org/CodeSystem/observation-category',
        code: 'exam',
        display: 'Exam'
      }]
    }],
    code: {
      coding: [{
        system: 'http://loinc.org',
        code: '11268-0',
        display: 'TB screening'
      }]
    },
    subject: {
      reference: `Patient/${screeningData.patientId}`
    },
    effectiveDateTime: screeningData.timestamp,
    valueInteger: screeningData.riskScore,
    interpretation: [{
      coding: [{
        system: 'http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',
        code: screeningData.riskLevel === 'high' ? 'H' : 'N'
      }]
    }]
  };
  
  // Send to SATUSEHAT
  const response = await fetch('https://api-satusehat.kemkes.go.id/fhir-r4/v1/Observation', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${satusehatToken}`,
      'Content-Type': 'application/fhir+json'
    },
    body: JSON.stringify(observation)
  });
  
  return response.json();
}
```

---

## 🧪 Testing Integration

### 1. Start Backend

```bash
cd apps
npm install
npm run dev
```

Backend should run at `http://localhost:3000`

### 2. Test Health Endpoint

```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-12T10:00:00Z",
  "version": "1.0.0"
}
```

### 3. Test Authentication

```bash
curl -X POST http://localhost:3000/api/auth/token \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"demo"}'
```

### 4. Test AI Screening

```bash
curl -X POST http://localhost:3000/api/ai-screening \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "patientId=TEST001" \
  -F "patientName=Test Patient" \
  -F "coughAudio=@test-audio.mp3"
```

### 5. Load Extension

```bash
1. chrome://extensions/
2. Load unpacked
3. Select chrome-extension folder
4. Configure settings with backend URL and token
5. Test screening
```

---

## 🔍 Troubleshooting

### Extension Cannot Connect

**Problem**: "Failed to fetch" error

**Solutions**:
```
✓ Check backend is running (http://localhost:3000)
✓ Check CORS enabled
✓ Verify API endpoint in extension settings
✓ Check browser console for details
```

### Authentication Failed

**Problem**: "Unauthorized" or "Invalid token"

**Solutions**:
```
✓ Generate new token from backend
✓ Copy exact token (no spaces)
✓ Paste in extension settings
✓ Save settings
✓ Reload extension
```

### Analysis Failed

**Problem**: Upload succeeds but no results

**Solutions**:
```
✓ Check backend logs for errors
✓ Verify AI models loaded
✓ Check file format (audio/*, image/*)
✓ Check file size (<10MB)
✓ Test with smaller file
```

### Sync Failed

**Problem**: Data doesn't sync to backend

**Solutions**:
```
✓ Check internet connection
✓ Verify backend reachable
✓ Check auth token valid
✓ Manual sync from extension
✓ Check backend database
```

---

## 📝 Integration Checklist

### Backend Setup
- [ ] Routes created (`/api/ai-screening`, `/api/sync`)
- [ ] CORS enabled
- [ ] Database schema updated
- [ ] Authentication implemented
- [ ] Token generation working
- [ ] AI models integrated
- [ ] Error handling added
- [ ] Logging implemented

### Extension Configuration
- [ ] Extension installed
- [ ] Settings configured
- [ ] API endpoint set
- [ ] Auth token set
- [ ] Test connection successful

### Testing
- [ ] Health check works
- [ ] Authentication works
- [ ] Audio upload works
- [ ] X-ray upload works
- [ ] Questionnaire works
- [ ] Results display correctly
- [ ] Sync works
- [ ] Notifications work

### Deployment
- [ ] Backend deployed to production
- [ ] HTTPS enabled
- [ ] Extension updated with production URL
- [ ] SATUSEHAT configured (if needed)
- [ ] Monitoring setup
- [ ] Documentation updated

---

## 📞 Support

**Technical Issues**:
- Email: dev@ahgi.id
- Slack: #integration-support

**Documentation**:
- Backend API: https://docs.ahgi.id/api
- Extension: chrome-extension/README.md

---

**Last Updated**: October 12, 2025

