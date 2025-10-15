/**
 * AHGI Wearables - Main Server
 * Central hub for collecting and processing wearable device data
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const cron = require('node-cron');
const axios = require('axios');
require('dotenv').config();

const MiBandClient = require('./mi-band/client');
const FitbitClient = require('./fitbit/client');

// Initialize Express
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// AHGI API Configuration
const AHGI_API = process.env.AHGI_API_URL || 'http://localhost:3000/api';

// Connected devices storage (in production, use database)
const connectedDevices = new Map();
const userDevices = new Map();

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ahgi-wearables',
    version: '1.0.0',
    connectedDevices: connectedDevices.size,
    timestamp: new Date().toISOString()
  });
});

/**
 * Mi Band: Scan for devices
 */
app.get('/miband/scan', async (req, res) => {
  try {
    console.log('Scanning for Mi Band devices...');
    const devices = await MiBandClient.scan(10000);
    
    res.json({
      success: true,
      devices
    });
  } catch (error) {
    console.error('Mi Band scan error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Mi Band: Connect device
 */
app.post('/miband/connect', async (req, res) => {
  try {
    const { deviceId, userId } = req.body;
    
    if (!deviceId || !userId) {
      return res.status(400).json({
        success: false,
        error: 'deviceId and userId required'
      });
    }
    
    console.log(`Connecting to Mi Band: ${deviceId} for user: ${userId}`);
    
    const client = new MiBandClient(deviceId);
    await client.connect();
    
    // Store connection
    connectedDevices.set(deviceId, client);
    userDevices.set(userId, { type: 'miband', deviceId, client });
    
    // Start monitoring
    client.monitorHeartRate();
    client.monitorAccelerometer();
    
    // Listen for events
    client.on('heartRate', (rate) => {
      sendDataToAHGI(userId, 'heartRate', { rate });
    });
    
    client.on('possibleCough', (data) => {
      sendDataToAHGI(userId, 'coughDetection', data);
    });
    
    res.json({
      success: true,
      message: 'Mi Band connected successfully',
      deviceId
    });
  } catch (error) {
    console.error('Mi Band connect error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Mi Band: Get health snapshot
 */
app.get('/miband/health/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const deviceInfo = userDevices.get(userId);
    
    if (!deviceInfo || deviceInfo.type !== 'miband') {
      return res.status(404).json({
        success: false,
        error: 'Mi Band not connected for this user'
      });
    }
    
    const snapshot = await deviceInfo.client.getHealthSnapshot();
    
    res.json({
      success: true,
      data: snapshot
    });
  } catch (error) {
    console.error('Get health snapshot error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Fitbit: OAuth callback
 */
app.get('/fitbit/callback', async (req, res) => {
  try {
    const { code, state } = req.query; // state contains userId
    
    if (!code) {
      return res.status(400).send('Authorization code missing');
    }
    
    const fitbitClient = new FitbitClient({
      clientId: process.env.FITBIT_CLIENT_ID,
      clientSecret: process.env.FITBIT_CLIENT_SECRET
    });
    
    const redirectUri = `${process.env.BASE_URL}/fitbit/callback`;
    const tokens = await fitbitClient.getAccessToken(code, redirectUri);
    
    // Store tokens (in production, use secure database)
    const userId = state;
    userDevices.set(userId, {
      type: 'fitbit',
      ...tokens,
      client: fitbitClient
    });
    
    res.send('Fitbit connected successfully! You can close this window.');
  } catch (error) {
    console.error('Fitbit OAuth error:', error);
    res.status(500).send('Failed to connect Fitbit');
  }
});

/**
 * Fitbit: Get health snapshot
 */
app.get('/fitbit/health/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { date = 'today' } = req.query;
    
    const deviceInfo = userDevices.get(userId);
    
    if (!deviceInfo || deviceInfo.type !== 'fitbit') {
      return res.status(404).json({
        success: false,
        error: 'Fitbit not connected for this user'
      });
    }
    
    const snapshot = await deviceInfo.client.getHealthSnapshot(date);
    
    res.json({
      success: true,
      data: snapshot
    });
  } catch (error) {
    console.error('Get Fitbit health error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Fitbit: Get TB health trends
 */
app.get('/fitbit/trends/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { days = 7 } = req.query;
    
    const deviceInfo = userDevices.get(userId);
    
    if (!deviceInfo || deviceInfo.type !== 'fitbit') {
      return res.status(404).json({
        success: false,
        error: 'Fitbit not connected for this user'
      });
    }
    
    const trends = await deviceInfo.client.analyzeTBHealthTrends(parseInt(days));
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Get trends error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Get all wearable data for user
 */
app.get('/health/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const deviceInfo = userDevices.get(userId);
    
    if (!deviceInfo) {
      return res.status(404).json({
        success: false,
        error: 'No wearable device connected for this user'
      });
    }
    
    let data;
    
    if (deviceInfo.type === 'miband') {
      data = await deviceInfo.client.getHealthSnapshot();
    } else if (deviceInfo.type === 'fitbit') {
      data = await deviceInfo.client.getHealthSnapshot();
    }
    
    res.json({
      success: true,
      deviceType: deviceInfo.type,
      data
    });
  } catch (error) {
    console.error('Get health data error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Disconnect device
 */
app.post('/disconnect/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const deviceInfo = userDevices.get(userId);
    
    if (!deviceInfo) {
      return res.status(404).json({
        success: false,
        error: 'No device connected for this user'
      });
    }
    
    if (deviceInfo.type === 'miband') {
      await deviceInfo.client.disconnect();
      connectedDevices.delete(deviceInfo.deviceId);
    }
    
    userDevices.delete(userId);
    
    res.json({
      success: true,
      message: 'Device disconnected successfully'
    });
  } catch (error) {
    console.error('Disconnect error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Helper: Send data to AHGI API
 */
async function sendDataToAHGI(userId, dataType, data) {
  try {
    await axios.post(`${AHGI_API}/wearables/data`, {
      userId,
      dataType,
      data,
      timestamp: new Date().toISOString()
    });
    
    console.log(`Sent ${dataType} data for user ${userId} to AHGI API`);
  } catch (error) {
    console.error('Failed to send data to AHGI API:', error.message);
  }
}

/**
 * Scheduled job: Sync all wearable data
 */
cron.schedule('*/15 * * * *', async () => {
  console.log('Running scheduled wearable data sync...');
  
  for (const [userId, deviceInfo] of userDevices.entries()) {
    try {
      let data;
      
      if (deviceInfo.type === 'miband') {
        data = await deviceInfo.client.getHealthSnapshot();
      } else if (deviceInfo.type === 'fitbit') {
        data = await deviceInfo.client.getHealthSnapshot();
      }
      
      await sendDataToAHGI(userId, 'healthSnapshot', data);
    } catch (error) {
      console.error(`Failed to sync data for user ${userId}:`, error.message);
    }
  }
});

/**
 * Scheduled job: Analyze TB health trends
 */
cron.schedule('0 0 * * *', async () => {
  console.log('Running daily TB health trend analysis...');
  
  for (const [userId, deviceInfo] of userDevices.entries()) {
    try {
      if (deviceInfo.type === 'fitbit') {
        const trends = await deviceInfo.client.analyzeTBHealthTrends(7);
        
        if (trends.alerts.length > 0) {
          await sendDataToAHGI(userId, 'healthAlerts', trends.alerts);
          
          // Send notification to user
          await axios.post(`${AHGI_API}/notifications/send`, {
            userId,
            title: 'Health Alert',
            message: `You have ${trends.alerts.length} health alert(s) from your wearable device.`,
            type: 'wearable_alert'
          });
        }
      }
    } catch (error) {
      console.error(`Failed to analyze trends for user ${userId}:`, error.message);
    }
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`AHGI Wearables Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  
  // Disconnect all devices
  for (const [userId, deviceInfo] of userDevices.entries()) {
    try {
      if (deviceInfo.type === 'miband' && deviceInfo.client) {
        await deviceInfo.client.disconnect();
      }
    } catch (error) {
      console.error(`Error disconnecting device for user ${userId}:`, error);
    }
  }
  
  process.exit(0);
});

