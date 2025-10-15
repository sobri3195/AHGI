// AHGI QuickScreen - Background Service Worker
// Handles background tasks, notifications, and periodic sync

// Installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('AHGI QuickScreen installed!');
    
    // Set default settings
    chrome.storage.local.set({
      settings: {
        satusehatEnabled: false,
        autoSync: true,
        notifications: true,
        syncInterval: 30 // minutes
      },
      results: [],
      notifications: []
    });
    
    // Open welcome page
    chrome.tabs.create({
      url: chrome.runtime.getURL('popup/popup.html')
    });
  }
});

// Alarms for periodic tasks
chrome.alarms.create('checkHighRiskCases', {
  periodInMinutes: 15
});

chrome.alarms.create('syncData', {
  periodInMinutes: 30
});

chrome.alarms.onAlarm.addListener((alarm) => {
  switch (alarm.name) {
    case 'checkHighRiskCases':
      checkHighRiskCases();
      break;
    case 'syncData':
      syncDataToServer();
      break;
  }
});

// Check for high-risk cases
async function checkHighRiskCases() {
  try {
    const { results, settings } = await chrome.storage.local.get(['results', 'settings']);
    
    if (!results || !settings?.notifications) return;
    
    // Find recent high-risk cases (last 24 hours)
    const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
    const recentHighRisk = results.filter(r => 
      r.riskLevel === 'high' && 
      new Date(r.timestamp).getTime() > oneDayAgo
    );
    
    if (recentHighRisk.length > 0) {
      // Create notification
      const notification = {
        id: Date.now().toString(),
        message: `${recentHighRisk.length} high-risk TB case${recentHighRisk.length > 1 ? 's' : ''} need${recentHighRisk.length === 1 ? 's' : ''} follow-up`,
        priority: 'high',
        timestamp: new Date().toISOString(),
        read: false
      };
      
      // Save notification
      const { notifications = [] } = await chrome.storage.local.get(['notifications']);
      notifications.unshift(notification);
      
      // Keep last 20 notifications
      if (notifications.length > 20) {
        notifications.splice(20);
      }
      
      await chrome.storage.local.set({ notifications });
      
      // Show browser notification
      chrome.notifications.create({
        type: 'basic',
        iconUrl: '../icons/icon128.png',
        title: 'AHGI QuickScreen Alert',
        message: notification.message,
        priority: 2,
        requireInteraction: true
      });
      
      // Update badge
      chrome.action.setBadgeText({ text: recentHighRisk.length.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
    }
  } catch (error) {
    console.error('Error checking high-risk cases:', error);
  }
}

// Sync data to server
async function syncDataToServer() {
  try {
    const { results, settings, authToken } = await chrome.storage.local.get(['results', 'settings', 'authToken']);
    
    if (!settings?.autoSync || !results || results.length === 0) return;
    
    // Find unsynced results
    const unsyncedResults = results.filter(r => !r.synced);
    
    if (unsyncedResults.length === 0) return;
    
    console.log(`Syncing ${unsyncedResults.length} results...`);
    
    // Sync to main API
    const response = await fetch('http://localhost:3000/api/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken || 'demo-token'}`
      },
      body: JSON.stringify({ results: unsyncedResults })
    });
    
    if (response.ok) {
      // Mark as synced
      const updatedResults = results.map(r => 
        unsyncedResults.find(ur => ur.timestamp === r.timestamp) 
          ? { ...r, synced: true } 
          : r
      );
      
      await chrome.storage.local.set({ results: updatedResults });
      
      console.log('Sync completed successfully');
      
      // Update badge
      chrome.action.setBadgeText({ text: '' });
    }
  } catch (error) {
    console.error('Sync error:', error);
  }
}

// Message handling from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'getStats':
      getStats().then(sendResponse);
      return true;
      
    case 'syncNow':
      syncDataToServer().then(() => sendResponse({ success: true }));
      return true;
      
    case 'clearBadge':
      chrome.action.setBadgeText({ text: '' });
      sendResponse({ success: true });
      break;
  }
});

// Get statistics
async function getStats() {
  const { results } = await chrome.storage.local.get(['results']);
  
  if (!results || results.length === 0) {
    return {
      totalScreenings: 0,
      highRiskCases: 0,
      recentScreenings: 0
    };
  }
  
  const now = Date.now();
  const oneDayAgo = now - 24 * 60 * 60 * 1000;
  
  return {
    totalScreenings: results.length,
    highRiskCases: results.filter(r => r.riskLevel === 'high').length,
    recentScreenings: results.filter(r => new Date(r.timestamp).getTime() > oneDayAgo).length
  };
}

// Notification click handler
chrome.notifications.onClicked.addListener((notificationId) => {
  // Open extension popup
  chrome.action.openPopup();
});

// Keep service worker alive (workaround for Chrome's service worker timeout)
const keepAlive = () => setInterval(chrome.runtime.getPlatformInfo, 20000);
chrome.runtime.onStartup.addListener(keepAlive);
keepAlive();

console.log('AHGI QuickScreen background service worker loaded');

