// AHGI QuickScreen - Options/Settings Page

// Load settings on page load
document.addEventListener('DOMContentLoaded', loadSettings);

// Save settings button
document.getElementById('saveSettings').addEventListener('click', saveSettings);

// Test connection button
document.getElementById('testConnection').addEventListener('click', testConnection);

// SATUSEHAT toggle
document.getElementById('satusehatEnabled').addEventListener('change', (e) => {
  document.getElementById('satusehatConfig').style.display = e.target.checked ? 'block' : 'none';
});

// Export data button
document.getElementById('exportData').addEventListener('click', exportData);

// Clear data button
document.getElementById('clearData').addEventListener('click', clearData);

// Reset settings button
document.getElementById('resetSettings').addEventListener('click', resetSettings);

// Load current settings
async function loadSettings() {
  const { settings, authToken, version } = await chrome.storage.local.get([
    'settings',
    'authToken',
    'version'
  ]);
  
  const defaultSettings = {
    apiEndpoint: 'http://localhost:3000/api',
    authToken: '',
    satusehatEnabled: false,
    satusehatToken: '',
    organizationId: '',
    autoSync: true,
    syncInterval: 30,
    notificationsEnabled: true,
    highRiskAlerts: true,
    soundAlerts: false,
    storageLimit: 50
  };
  
  const currentSettings = { ...defaultSettings, ...settings };
  
  // Populate form
  document.getElementById('apiEndpoint').value = currentSettings.apiEndpoint;
  document.getElementById('authToken').value = authToken || '';
  document.getElementById('satusehatEnabled').checked = currentSettings.satusehatEnabled;
  document.getElementById('satusehatToken').value = currentSettings.satusehatToken;
  document.getElementById('organizationId').value = currentSettings.organizationId;
  document.getElementById('autoSync').checked = currentSettings.autoSync;
  document.getElementById('syncInterval').value = currentSettings.syncInterval;
  document.getElementById('notificationsEnabled').checked = currentSettings.notificationsEnabled;
  document.getElementById('highRiskAlerts').checked = currentSettings.highRiskAlerts;
  document.getElementById('soundAlerts').checked = currentSettings.soundAlerts;
  document.getElementById('storageLimit').value = currentSettings.storageLimit;
  
  // Show/hide SATUSEHAT config
  document.getElementById('satusehatConfig').style.display = 
    currentSettings.satusehatEnabled ? 'block' : 'none';
  
  // Set version
  document.getElementById('version').textContent = version || '1.0.0';
}

// Save settings
async function saveSettings() {
  const saveBtn = document.getElementById('saveSettings');
  const statusElement = document.getElementById('saveStatus');
  
  saveBtn.innerHTML = '<span class="loading"></span> Saving...';
  saveBtn.disabled = true;
  
  try {
    const settings = {
      apiEndpoint: document.getElementById('apiEndpoint').value,
      satusehatEnabled: document.getElementById('satusehatEnabled').checked,
      satusehatToken: document.getElementById('satusehatToken').value,
      organizationId: document.getElementById('organizationId').value,
      autoSync: document.getElementById('autoSync').checked,
      syncInterval: parseInt(document.getElementById('syncInterval').value),
      notificationsEnabled: document.getElementById('notificationsEnabled').checked,
      highRiskAlerts: document.getElementById('highRiskAlerts').checked,
      soundAlerts: document.getElementById('soundAlerts').checked,
      storageLimit: parseInt(document.getElementById('storageLimit').value)
    };
    
    const authToken = document.getElementById('authToken').value;
    
    // Save to storage
    await chrome.storage.local.set({
      settings,
      authToken
    });
    
    // Update alarms if sync interval changed
    chrome.alarms.clear('syncData', () => {
      chrome.alarms.create('syncData', {
        periodInMinutes: settings.syncInterval
      });
    });
    
    // Show success
    statusElement.textContent = '✓ Settings saved successfully!';
    statusElement.className = 'status-text success';
    
    setTimeout(() => {
      statusElement.textContent = '';
    }, 3000);
    
  } catch (error) {
    console.error('Save error:', error);
    statusElement.textContent = '✗ Failed to save settings';
    statusElement.className = 'status-text error';
  } finally {
    saveBtn.innerHTML = '💾 Save Settings';
    saveBtn.disabled = false;
  }
}

// Test API connection
async function testConnection() {
  const testBtn = document.getElementById('testConnection');
  const statusElement = document.getElementById('connectionStatus');
  
  const apiEndpoint = document.getElementById('apiEndpoint').value;
  const authToken = document.getElementById('authToken').value;
  
  if (!apiEndpoint) {
    statusElement.textContent = '✗ Please enter API endpoint';
    statusElement.className = 'status-text error';
    return;
  }
  
  testBtn.innerHTML = '<span class="loading"></span> Testing...';
  testBtn.disabled = true;
  statusElement.textContent = '';
  
  try {
    const response = await fetch(`${apiEndpoint}/health`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      statusElement.textContent = '✓ Connection successful!';
      statusElement.className = 'status-text success';
    } else {
      throw new Error('Connection failed');
    }
  } catch (error) {
    console.error('Connection error:', error);
    statusElement.textContent = '✗ Connection failed. Check endpoint and token.';
    statusElement.className = 'status-text error';
  } finally {
    testBtn.innerHTML = '🔍 Test Connection';
    testBtn.disabled = false;
  }
}

// Export data to JSON
async function exportData() {
  try {
    const { results } = await chrome.storage.local.get(['results']);
    
    if (!results || results.length === 0) {
      alert('No data to export');
      return;
    }
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `ahgi-quickscreen-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    alert(`Exported ${results.length} records successfully!`);
  } catch (error) {
    console.error('Export error:', error);
    alert('Failed to export data');
  }
}

// Clear all data
async function clearData() {
  const confirmed = confirm(
    'Are you sure you want to clear all data?\n\n' +
    'This will delete:\n' +
    '- All screening results\n' +
    '- All notifications\n' +
    '- Cache data\n\n' +
    'Settings will be preserved.\n\n' +
    'This action cannot be undone!'
  );
  
  if (!confirmed) return;
  
  try {
    await chrome.storage.local.set({
      results: [],
      notifications: []
    });
    
    // Clear badge
    chrome.action.setBadgeText({ text: '' });
    
    alert('All data cleared successfully!');
  } catch (error) {
    console.error('Clear error:', error);
    alert('Failed to clear data');
  }
}

// Reset to default settings
async function resetSettings() {
  const confirmed = confirm(
    'Reset all settings to default values?\n\n' +
    'This will:\n' +
    '- Reset API configuration\n' +
    '- Reset SATUSEHAT settings\n' +
    '- Reset sync preferences\n' +
    '- Reset notification settings\n\n' +
    'Your data will not be affected.'
  );
  
  if (!confirmed) return;
  
  try {
    const defaultSettings = {
      apiEndpoint: 'http://localhost:3000/api',
      satusehatEnabled: false,
      satusehatToken: '',
      organizationId: '',
      autoSync: true,
      syncInterval: 30,
      notificationsEnabled: true,
      highRiskAlerts: true,
      soundAlerts: false,
      storageLimit: 50
    };
    
    await chrome.storage.local.set({
      settings: defaultSettings,
      authToken: ''
    });
    
    // Reload page to show new settings
    window.location.reload();
  } catch (error) {
    console.error('Reset error:', error);
    alert('Failed to reset settings');
  }
}

