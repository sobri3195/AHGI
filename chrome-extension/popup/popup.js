// AHGI QuickScreen - Popup Script
// Main functionality for Chrome Extension

// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';
const SATUSEHAT_API_URL = 'https://api-satusehat.kemkes.go.id';

// State Management
let currentFiles = {
  coughAudio: null,
  chestXray: null
};

let currentPatient = {
  id: '',
  name: ''
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeTabs();
  initializeFileUploads();
  initializeButtons();
  loadDashboardData();
  checkNotifications();
  
  // Auto-refresh dashboard every 30 seconds
  setInterval(loadDashboardData, 30000);
  
  // Check notifications every 60 seconds
  setInterval(checkNotifications, 60000);
});

// Tab Management
function initializeTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      
      // Update active states
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(`${targetTab}-tab`).classList.add('active');
    });
  });
}

// File Upload Handlers
function initializeFileUploads() {
  const coughAudioInput = document.getElementById('coughAudio');
  const chestXrayInput = document.getElementById('chestXray');
  
  coughAudioInput.addEventListener('change', (e) => {
    handleFileUpload(e.target.files[0], 'cough');
  });
  
  chestXrayInput.addEventListener('change', (e) => {
    handleFileUpload(e.target.files[0], 'xray');
  });
  
  // Analyze button
  document.getElementById('analyzeBtn').addEventListener('click', analyzeWithAI);
  
  // Questionnaire submit
  document.getElementById('submitQuestionnaire').addEventListener('click', submitQuestionnaire);
}

function handleFileUpload(file, type) {
  if (!file) return;
  
  const statusElement = document.getElementById(`${type}Status`);
  
  // Validate file
  if (type === 'cough') {
    if (!file.type.startsWith('audio/')) {
      statusElement.textContent = '❌ Invalid audio file';
      statusElement.style.color = '#ef4444';
      return;
    }
    currentFiles.coughAudio = file;
    statusElement.textContent = `✓ ${file.name}`;
    statusElement.style.color = '#10b981';
  } else if (type === 'xray') {
    if (!file.type.startsWith('image/')) {
      statusElement.textContent = '❌ Invalid image file';
      statusElement.style.color = '#ef4444';
      return;
    }
    currentFiles.chestXray = file;
    statusElement.textContent = `✓ ${file.name}`;
    statusElement.style.color = '#10b981';
  }
}

// AI Analysis
async function analyzeWithAI() {
  const patientId = document.getElementById('patientId').value;
  const patientName = document.getElementById('patientName').value;
  
  if (!patientId || !patientName) {
    showNotification('Please enter patient ID and name', 'error');
    return;
  }
  
  if (!currentFiles.coughAudio && !currentFiles.chestXray) {
    showNotification('Please upload at least one file', 'error');
    return;
  }
  
  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn.innerHTML = '<span class="loading"></span> Analyzing...';
  analyzeBtn.disabled = true;
  
  try {
    const formData = new FormData();
    formData.append('patientId', patientId);
    formData.append('patientName', patientName);
    
    if (currentFiles.coughAudio) {
      formData.append('coughAudio', currentFiles.coughAudio);
    }
    
    if (currentFiles.chestXray) {
      formData.append('chestXray', currentFiles.chestXray);
    }
    
    // Call AI API
    const response = await fetch(`${API_BASE_URL}/ai-screening`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${await getAuthToken()}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Analysis failed');
    }
    
    const result = await response.json();
    
    // Save result
    await saveResult(result);
    
    // Show result
    displayResult(result);
    
    // Auto-sync to SATUSEHAT if configured
    await syncToSatusehat(result);
    
    showNotification('Analysis completed successfully!', 'success');
    
    // Reset form
    resetForm();
    
    // Switch to results tab
    document.querySelector('[data-tab="results"]').click();
    
  } catch (error) {
    console.error('Analysis error:', error);
    showNotification('Analysis failed. Please try again.', 'error');
  } finally {
    analyzeBtn.innerHTML = '🔍 Analyze dengan AI';
    analyzeBtn.disabled = false;
  }
}

// Questionnaire Submission
async function submitQuestionnaire() {
  const patientId = document.getElementById('patientId').value;
  const patientName = document.getElementById('patientName').value;
  
  if (!patientId || !patientName) {
    showNotification('Please enter patient information in Upload tab first', 'error');
    document.querySelector('[data-tab="upload"]').click();
    return;
  }
  
  const questionnaire = {
    cough: document.querySelector('input[name="cough"]:checked')?.value,
    fever: document.querySelector('input[name="fever"]:checked')?.value,
    weight: document.querySelector('input[name="weight"]:checked')?.value,
    contact: document.querySelector('input[name="contact"]:checked')?.value,
    history: document.querySelector('input[name="history"]:checked')?.value
  };
  
  // Validate all questions answered
  if (Object.values(questionnaire).some(v => !v)) {
    showNotification('Please answer all questions', 'error');
    return;
  }
  
  const submitBtn = document.getElementById('submitQuestionnaire');
  submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
  submitBtn.disabled = true;
  
  try {
    // Calculate risk score
    const riskScore = calculateQuestionnaireRisk(questionnaire);
    
    const result = {
      patientId,
      patientName,
      type: 'questionnaire',
      questionnaire,
      riskScore,
      riskLevel: getRiskLevel(riskScore),
      timestamp: new Date().toISOString()
    };
    
    // Save result
    await saveResult(result);
    
    // Display result
    displayResult(result);
    
    showNotification('Questionnaire submitted successfully!', 'success');
    
    // Switch to results tab
    document.querySelector('[data-tab="results"]').click();
    
  } catch (error) {
    console.error('Submission error:', error);
    showNotification('Submission failed. Please try again.', 'error');
  } finally {
    submitBtn.innerHTML = 'Submit Kuesioner';
    submitBtn.disabled = false;
  }
}

function calculateQuestionnaireRisk(questionnaire) {
  let score = 0;
  if (questionnaire.cough === 'yes') score += 30;
  if (questionnaire.fever === 'yes') score += 20;
  if (questionnaire.weight === 'yes') score += 20;
  if (questionnaire.contact === 'yes') score += 20;
  if (questionnaire.history === 'yes') score += 10;
  return score;
}

function getRiskLevel(score) {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

// Display Result
function displayResult(result) {
  const resultsContainer = document.getElementById('resultsContainer');
  
  const resultCard = document.createElement('div');
  resultCard.className = 'result-card';
  resultCard.innerHTML = `
    <div class="result-header">
      <div class="patient-name">${result.patientName}</div>
      <div class="risk-badge ${result.riskLevel}">${result.riskLevel.toUpperCase()} RISK</div>
    </div>
    <div class="result-details">
      <p><strong>Patient ID:</strong> ${result.patientId}</p>
      <p><strong>TB Risk Score:</strong> ${result.riskScore}%</p>
      <p><strong>Type:</strong> ${result.type || 'AI Analysis'}</p>
      <p><strong>Time:</strong> ${new Date(result.timestamp).toLocaleString('id-ID')}</p>
      ${result.recommendations ? `<p><strong>Recommendations:</strong> ${result.recommendations}</p>` : ''}
    </div>
  `;
  
  // Remove empty state if exists
  const emptyState = resultsContainer.querySelector('.empty-state');
  if (emptyState) {
    emptyState.remove();
  }
  
  // Insert at the beginning
  resultsContainer.insertBefore(resultCard, resultsContainer.firstChild);
  
  // Update dashboard
  loadDashboardData();
}

// Dashboard Data
async function loadDashboardData() {
  try {
    const results = await getStoredResults();
    
    // Calculate stats
    const activePatients = new Set(results.map(r => r.patientId)).size;
    const highRiskCases = results.filter(r => r.riskLevel === 'high').length;
    
    // Mock adherence rate (in real app, fetch from backend)
    const adherenceRate = 85;
    
    document.getElementById('activePatients').textContent = activePatients;
    document.getElementById('adherenceRate').textContent = `${adherenceRate}%`;
    document.getElementById('highRiskCases').textContent = highRiskCases;
    
    // Update sync status
    updateSyncStatus('synced');
    
  } catch (error) {
    console.error('Dashboard load error:', error);
    updateSyncStatus('error');
  }
}

function updateSyncStatus(status) {
  const statusElement = document.getElementById('syncStatus');
  const statusDot = statusElement.querySelector('.status-dot');
  const statusText = statusElement.querySelector('.status-text');
  
  switch (status) {
    case 'synced':
      statusDot.style.background = '#4ade80';
      statusText.textContent = 'Synced';
      break;
    case 'syncing':
      statusDot.style.background = '#facc15';
      statusText.textContent = 'Syncing...';
      break;
    case 'error':
      statusDot.style.background = '#ef4444';
      statusText.textContent = 'Error';
      break;
    default:
      statusDot.style.background = '#94a3b8';
      statusText.textContent = 'Ready';
  }
}

// Notifications
function checkNotifications() {
  chrome.storage.local.get(['notifications'], (result) => {
    const notifications = result.notifications || [];
    const unreadCount = notifications.filter(n => !n.read).length;
    
    document.getElementById('notificationBadge').textContent = unreadCount;
    
    if (unreadCount > 0) {
      // Show browser notification for high priority
      const highPriority = notifications.find(n => !n.read && n.priority === 'high');
      if (highPriority) {
        chrome.notifications.create({
          type: 'basic',
          iconUrl: '../icons/icon128.png',
          title: 'AHGI QuickScreen Alert',
          message: highPriority.message,
          priority: 2
        });
      }
    }
  });
}

// Button Handlers
function initializeButtons() {
  document.getElementById('settingsBtn').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
  
  document.getElementById('notificationsBtn').addEventListener('click', () => {
    const panel = document.getElementById('notificationsPanel');
    panel.classList.add('show');
    loadNotifications();
  });
  
  document.getElementById('closeNotifications').addEventListener('click', () => {
    document.getElementById('notificationsPanel').classList.remove('show');
  });
  
  document.getElementById('syncBtn').addEventListener('click', async () => {
    updateSyncStatus('syncing');
    await syncAllData();
    await loadDashboardData();
  });
}

function loadNotifications() {
  chrome.storage.local.get(['notifications'], (result) => {
    const notifications = result.notifications || [];
    const listElement = document.getElementById('notificationsList');
    
    if (notifications.length === 0) {
      listElement.innerHTML = '<div class="empty-state"><p>No notifications</p></div>';
      return;
    }
    
    listElement.innerHTML = notifications.map(n => `
      <div class="notification-item ${n.priority === 'high' ? 'urgent' : ''}">
        <div class="notification-time">${new Date(n.timestamp).toLocaleString('id-ID')}</div>
        <div class="notification-message">${n.message}</div>
      </div>
    `).join('');
    
    // Mark all as read
    chrome.storage.local.set({
      notifications: notifications.map(n => ({ ...n, read: true }))
    });
  });
}

// Storage Helpers
async function saveResult(result) {
  return new Promise((resolve) => {
    chrome.storage.local.get(['results'], (data) => {
      const results = data.results || [];
      results.unshift(result);
      
      // Keep last 50 results
      if (results.length > 50) {
        results.splice(50);
      }
      
      chrome.storage.local.set({ results }, resolve);
    });
  });
}

async function getStoredResults() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['results'], (data) => {
      resolve(data.results || []);
    });
  });
}

async function getAuthToken() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['authToken'], (data) => {
      resolve(data.authToken || 'demo-token');
    });
  });
}

// Sync to SATUSEHAT
async function syncToSatusehat(result) {
  try {
    const settings = await getSettings();
    if (!settings.satusehatEnabled) return;
    
    // Implement SATUSEHAT sync logic here
    console.log('Syncing to SATUSEHAT:', result);
    
    // Mock sync (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
  } catch (error) {
    console.error('SATUSEHAT sync error:', error);
  }
}

async function syncAllData() {
  try {
    const results = await getStoredResults();
    
    // Sync to main dashboard
    await fetch(`${API_BASE_URL}/sync`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await getAuthToken()}`
      },
      body: JSON.stringify({ results })
    });
    
    showNotification('Data synced successfully!', 'success');
  } catch (error) {
    console.error('Sync error:', error);
    showNotification('Sync failed. Please try again.', 'error');
  }
}

async function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['settings'], (data) => {
      resolve(data.settings || {
        satusehatEnabled: false,
        autoSync: true,
        notifications: true
      });
    });
  });
}

// UI Helpers
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification-toast ${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 70px;
    left: 50%;
    transform: translateX(-50%);
    background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#667eea'};
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 13px;
    z-index: 10000;
    animation: slideDown 0.3s ease;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideUp 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function resetForm() {
  document.getElementById('patientId').value = '';
  document.getElementById('patientName').value = '';
  document.getElementById('coughStatus').textContent = '';
  document.getElementById('xrayStatus').textContent = '';
  currentFiles = { coughAudio: null, chestXray: null };
}

