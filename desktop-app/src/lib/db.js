import Dexie from 'dexie';

// Initialize IndexedDB database
export const db = new Dexie('AHGIDesktop');

// Define database schema
db.version(1).stores({
  // Screening results
  screenings: '++id, patientId, timestamp, synced, riskLevel, type',
  
  // Patient records
  patients: '++id, patientId, name, phone, address, lastScreening',
  
  // Audio recordings
  audioFiles: '++id, screeningId, blob, timestamp',
  
  // X-ray images
  imageFiles: '++id, screeningId, blob, timestamp',
  
  // Sync queue
  syncQueue: '++id, timestamp, status, retryCount, data',
  
  // Settings
  settings: 'key, value',
  
  // Cache
  cache: 'key, value, timestamp, expiry'
});

// Database helper functions

/**
 * Save screening result to local database
 */
export async function saveScreening(screening) {
  const id = await db.screenings.add({
    ...screening,
    synced: false,
    timestamp: screening.timestamp || new Date().toISOString()
  });
  
  // Add to sync queue
  await addToSyncQueue('screening', { ...screening, id });
  
  return id;
}

/**
 * Get all unsynced screenings
 */
export async function getUnsyncedScreenings() {
  return await db.screenings
    .where('synced')
    .equals(0)
    .toArray();
}

/**
 * Mark screening as synced
 */
export async function markScreeningSynced(id) {
  return await db.screenings.update(id, { synced: true });
}

/**
 * Get screening by ID
 */
export async function getScreening(id) {
  return await db.screenings.get(id);
}

/**
 * Get all screenings
 */
export async function getAllScreenings(limit = 100) {
  return await db.screenings
    .orderBy('timestamp')
    .reverse()
    .limit(limit)
    .toArray();
}

/**
 * Get screenings by patient ID
 */
export async function getScreeningsByPatient(patientId) {
  return await db.screenings
    .where('patientId')
    .equals(patientId)
    .toArray();
}

/**
 * Save patient record
 */
export async function savePatient(patient) {
  return await db.patients.put(patient);
}

/**
 * Get patient by ID
 */
export async function getPatient(patientId) {
  return await db.patients
    .where('patientId')
    .equals(patientId)
    .first();
}

/**
 * Search patients
 */
export async function searchPatients(query) {
  const lowerQuery = query.toLowerCase();
  
  return await db.patients
    .filter(patient => 
      patient.name.toLowerCase().includes(lowerQuery) ||
      patient.patientId.toLowerCase().includes(lowerQuery) ||
      (patient.phone && patient.phone.includes(query))
    )
    .toArray();
}

/**
 * Save audio file
 */
export async function saveAudioFile(screeningId, blob) {
  return await db.audioFiles.add({
    screeningId,
    blob,
    timestamp: new Date().toISOString()
  });
}

/**
 * Get audio file
 */
export async function getAudioFile(screeningId) {
  return await db.audioFiles
    .where('screeningId')
    .equals(screeningId)
    .first();
}

/**
 * Save image file
 */
export async function saveImageFile(screeningId, blob) {
  return await db.imageFiles.add({
    screeningId,
    blob,
    timestamp: new Date().toISOString()
  });
}

/**
 * Get image file
 */
export async function getImageFile(screeningId) {
  return await db.imageFiles
    .where('screeningId')
    .equals(screeningId)
    .first();
}

/**
 * Add item to sync queue
 */
export async function addToSyncQueue(type, data) {
  return await db.syncQueue.add({
    type,
    data,
    timestamp: new Date().toISOString(),
    status: 'pending',
    retryCount: 0
  });
}

/**
 * Get pending sync items
 */
export async function getPendingSyncItems() {
  return await db.syncQueue
    .where('status')
    .equals('pending')
    .toArray();
}

/**
 * Mark sync item as completed
 */
export async function markSyncCompleted(id) {
  return await db.syncQueue.update(id, { status: 'completed' });
}

/**
 * Mark sync item as failed
 */
export async function markSyncFailed(id) {
  const item = await db.syncQueue.get(id);
  return await db.syncQueue.update(id, {
    status: 'failed',
    retryCount: (item.retryCount || 0) + 1
  });
}

/**
 * Save setting
 */
export async function saveSetting(key, value) {
  return await db.settings.put({ key, value });
}

/**
 * Get setting
 */
export async function getSetting(key, defaultValue = null) {
  const setting = await db.settings.get(key);
  return setting ? setting.value : defaultValue;
}

/**
 * Cache data
 */
export async function setCache(key, value, expiryMinutes = 60) {
  const expiry = new Date();
  expiry.setMinutes(expiry.getMinutes() + expiryMinutes);
  
  return await db.cache.put({
    key,
    value,
    timestamp: new Date().toISOString(),
    expiry: expiry.toISOString()
  });
}

/**
 * Get cached data
 */
export async function getCache(key) {
  const cached = await db.cache.get(key);
  
  if (!cached) return null;
  
  // Check if expired
  if (new Date(cached.expiry) < new Date()) {
    await db.cache.delete(key);
    return null;
  }
  
  return cached.value;
}

/**
 * Clear expired cache
 */
export async function clearExpiredCache() {
  const now = new Date().toISOString();
  const expired = await db.cache
    .where('expiry')
    .below(now)
    .toArray();
  
  await Promise.all(expired.map(item => db.cache.delete(item.key)));
  
  return expired.length;
}

/**
 * Get database statistics
 */
export async function getDbStats() {
  const [
    screeningsCount,
    unsyncedCount,
    patientsCount,
    audioCount,
    imageCount,
    syncQueueCount
  ] = await Promise.all([
    db.screenings.count(),
    db.screenings.where('synced').equals(0).count(),
    db.patients.count(),
    db.audioFiles.count(),
    db.imageFiles.count(),
    db.syncQueue.where('status').equals('pending').count()
  ]);
  
  return {
    screeningsCount,
    unsyncedCount,
    patientsCount,
    audioCount,
    imageCount,
    syncQueueCount
  };
}

/**
 * Clear all data (use with caution!)
 */
export async function clearAllData() {
  await Promise.all([
    db.screenings.clear(),
    db.patients.clear(),
    db.audioFiles.clear(),
    db.imageFiles.clear(),
    db.syncQueue.clear(),
    db.cache.clear()
  ]);
}

/**
 * Export database
 */
export async function exportDatabase() {
  const [screenings, patients] = await Promise.all([
    db.screenings.toArray(),
    db.patients.toArray()
  ]);
  
  return {
    screenings,
    patients,
    exportDate: new Date().toISOString(),
    version: 1
  };
}

/**
 * Import database
 */
export async function importDatabase(data) {
  if (data.screenings) {
    await db.screenings.bulkPut(data.screenings);
  }
  
  if (data.patients) {
    await db.patients.bulkPut(data.patients);
  }
}

// Initialize database on import
db.open().catch(err => {
  console.error('Failed to open database:', err);
});

console.log('AHGI Desktop - IndexedDB initialized');

