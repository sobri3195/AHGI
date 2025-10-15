import axios from 'axios';
import {
  getPendingSyncItems,
  markSyncCompleted,
  markSyncFailed,
  getUnsyncedScreenings,
  markScreeningSynced,
  getSetting
} from './db';

// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await getSetting('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Check if online
 */
export async function isOnline() {
  // Check if we're in Electron
  if (window.electron) {
    return await window.electron.network.checkConnection();
  }
  
  // Browser fallback
  return navigator.onLine;
}

/**
 * Test API connection
 */
export async function testConnection() {
  try {
    const response = await api.get('/health', { timeout: 5000 });
    return response.status === 200;
  } catch (error) {
    return false;
  }
}

/**
 * Sync single screening to server
 */
export async function syncScreening(screening) {
  try {
    const formData = new FormData();
    formData.append('patientId', screening.patientId);
    formData.append('patientName', screening.patientName);
    formData.append('riskScore', screening.riskScore);
    formData.append('riskLevel', screening.riskLevel);
    formData.append('timestamp', screening.timestamp);
    
    if (screening.questionnaire) {
      formData.append('questionnaire', JSON.stringify(screening.questionnaire));
    }
    
    // Add audio file if exists
    if (screening.audioBlob) {
      formData.append('coughAudio', screening.audioBlob, 'cough.mp3');
    }
    
    // Add image file if exists
    if (screening.imageBlob) {
      formData.append('chestXray', screening.imageBlob, 'xray.jpg');
    }
    
    const response = await api.post('/sync-screening', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Sync screening error:', error);
    throw error;
  }
}

/**
 * Sync all unsynced screenings
 */
export async function syncAllScreenings() {
  // Check if online
  if (!(await isOnline())) {
    throw new Error('No internet connection');
  }
  
  // Test connection first
  if (!(await testConnection())) {
    throw new Error('Cannot connect to server');
  }
  
  const unsynced = await getUnsyncedScreenings();
  
  if (unsynced.length === 0) {
    return {
      success: true,
      synced: 0,
      failed: 0,
      message: 'No data to sync'
    };
  }
  
  let synced = 0;
  let failed = 0;
  const errors = [];
  
  for (const screening of unsynced) {
    try {
      await syncScreening(screening);
      await markScreeningSynced(screening.id);
      synced++;
    } catch (error) {
      console.error(`Failed to sync screening ${screening.id}:`, error);
      failed++;
      errors.push({
        screeningId: screening.id,
        error: error.message
      });
    }
  }
  
  return {
    success: failed === 0,
    synced,
    failed,
    errors: errors.length > 0 ? errors : undefined
  };
}

/**
 * Sync queue items
 */
export async function processSyncQueue() {
  if (!(await isOnline())) {
    return { success: false, message: 'Offline' };
  }
  
  const pending = await getPendingSyncItems();
  
  let processed = 0;
  let failed = 0;
  
  for (const item of pending) {
    try {
      switch (item.type) {
        case 'screening':
          await syncScreening(item.data);
          break;
        
        case 'patient':
          await api.post('/patients', item.data);
          break;
        
        default:
          console.warn('Unknown sync type:', item.type);
      }
      
      await markSyncCompleted(item.id);
      processed++;
    } catch (error) {
      console.error(`Failed to process sync item ${item.id}:`, error);
      
      // Mark as failed if retry count exceeded
      if (item.retryCount >= 3) {
        await markSyncCompleted(item.id); // Remove from queue
      } else {
        await markSyncFailed(item.id);
      }
      
      failed++;
    }
  }
  
  return {
    success: failed === 0,
    processed,
    failed
  };
}

/**
 * Auto sync - to be called periodically
 */
export async function autoSync() {
  try {
    // Check if auto-sync enabled
    const autoSyncEnabled = await getSetting('autoSync', true);
    if (!autoSyncEnabled) {
      return { success: false, message: 'Auto-sync disabled' };
    }
    
    // Check if online
    if (!(await isOnline())) {
      return { success: false, message: 'Offline' };
    }
    
    // Sync screenings
    const screeningResult = await syncAllScreenings();
    
    // Process sync queue
    const queueResult = await processSyncQueue();
    
    // Show notification if data synced
    if (screeningResult.synced > 0 && window.electron) {
      await window.electron.notification.show({
        title: 'Sync Completed',
        body: `${screeningResult.synced} screening(s) synced to server`,
        urgency: 'low'
      });
    }
    
    return {
      success: true,
      screenings: screeningResult,
      queue: queueResult
    };
  } catch (error) {
    console.error('Auto-sync error:', error);
    return {
      success: false,
      message: error.message
    };
  }
}

/**
 * Setup periodic sync
 */
export function setupPeriodicSync(intervalMinutes = 15) {
  // Clear existing interval
  if (window.__syncInterval) {
    clearInterval(window.__syncInterval);
  }
  
  // Setup new interval
  window.__syncInterval = setInterval(async () => {
    console.log('Running periodic sync...');
    const result = await autoSync();
    console.log('Sync result:', result);
  }, intervalMinutes * 60 * 1000);
  
  console.log(`Periodic sync setup: every ${intervalMinutes} minutes`);
}

/**
 * Download patient data from server
 */
export async function downloadPatientData(patientId) {
  try {
    const response = await api.get(`/patients/${patientId}`);
    return response.data;
  } catch (error) {
    console.error('Download patient data error:', error);
    throw error;
  }
}

/**
 * Get server statistics
 */
export async function getServerStats() {
  try {
    const response = await api.get('/stats');
    return response.data;
  } catch (error) {
    console.error('Get server stats error:', error);
    throw error;
  }
}

/**
 * Check for app updates
 */
export async function checkForUpdates() {
  try {
    const response = await api.get('/version');
    const serverVersion = response.data.version;
    
    const currentVersion = window.electron 
      ? await window.electron.app.getVersion()
      : '1.0.0';
    
    return {
      hasUpdate: serverVersion !== currentVersion,
      currentVersion,
      serverVersion
    };
  } catch (error) {
    console.error('Check updates error:', error);
    return null;
  }
}

// Network status listeners
window.addEventListener('online', () => {
  console.log('Network: Online');
  
  // Show notification
  if (window.electron) {
    window.electron.notification.show({
      title: 'Back Online',
      body: 'Internet connection restored. Syncing data...'
    });
  }
  
  // Trigger sync
  autoSync();
});

window.addEventListener('offline', () => {
  console.log('Network: Offline');
  
  // Show notification
  if (window.electron) {
    window.electron.notification.show({
      title: 'Offline Mode',
      body: 'No internet connection. Data will be saved locally.'
    });
  }
});

console.log('AHGI Desktop - Sync service initialized');

