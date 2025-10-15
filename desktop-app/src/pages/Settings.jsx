import { useEffect, useState } from 'react';
import { Save, Database, Trash2, Download, Info } from 'lucide-react';
import { 
  getSetting, 
  saveSetting, 
  clearAllData, 
  exportDatabase, 
  getDbStats,
  clearExpiredCache 
} from '../lib/db';
import { testConnection } from '../lib/sync';

export default function Settings() {
  const [settings, setSettings] = useState({
    apiUrl: '',
    authToken: '',
    autoSync: true,
    syncInterval: 15,
    notifications: true
  });
  const [stats, setStats] = useState(null);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [appVersion, setAppVersion] = useState('1.0.0');

  useEffect(() => {
    loadSettings();
    loadStats();
    loadVersion();
  }, []);

  async function loadSettings() {
    const apiUrl = await getSetting('apiUrl', 'http://localhost:3000/api');
    const authToken = await getSetting('authToken', '');
    const autoSync = await getSetting('autoSync', true);
    const syncInterval = await getSetting('syncInterval', 15);
    const notifications = await getSetting('notifications', true);

    setSettings({
      apiUrl,
      authToken,
      autoSync,
      syncInterval,
      notifications
    });
  }

  async function loadStats() {
    const dbStats = await getDbStats();
    setStats(dbStats);
  }

  async function loadVersion() {
    if (window.electron) {
      const version = await window.electron.app.getVersion();
      setAppVersion(version);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await saveSetting('apiUrl', settings.apiUrl);
      await saveSetting('authToken', settings.authToken);
      await saveSetting('autoSync', settings.autoSync);
      await saveSetting('syncInterval', settings.syncInterval);
      await saveSetting('notifications', settings.notifications);

      if (window.electron) {
        await window.electron.notification.show({
          title: 'Settings Saved',
          body: 'Your settings have been saved successfully',
          urgency: 'low'
        });
      } else {
        alert('Settings saved successfully!');
      }
    } catch (error) {
      console.error('Save settings error:', error);
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  }

  async function handleTestConnection() {
    setTesting(true);
    setTestResult(null);

    try {
      // Temporarily save API URL for testing
      await saveSetting('apiUrl', settings.apiUrl);
      await saveSetting('authToken', settings.authToken);

      const connected = await testConnection();
      setTestResult({
        success: connected,
        message: connected ? 
          'Successfully connected to server!' : 
          'Cannot connect to server. Please check URL and token.'
      });
    } catch (error) {
      console.error('Test connection error:', error);
      setTestResult({
        success: false,
        message: `Connection failed: ${error.message}`
      });
    } finally {
      setTesting(false);
    }
  }

  async function handleExport() {
    try {
      const data = await exportDatabase();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ahgi-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      alert('Database exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export database');
    }
  }

  async function handleClearData() {
    const confirmed = confirm(
      'Are you sure you want to clear all data?\n\n' +
      'This will delete:\n' +
      '- All screening records\n' +
      '- All patient data\n' +
      '- All media files\n\n' +
      'This action cannot be undone!'
    );

    if (!confirmed) return;

    try {
      await clearAllData();
      await loadStats();
      alert('All data cleared successfully!');
    } catch (error) {
      console.error('Clear data error:', error);
      alert('Failed to clear data');
    }
  }

  async function handleClearCache() {
    try {
      const cleared = await clearExpiredCache();
      alert(`Cleared ${cleared} expired cache entries`);
    } catch (error) {
      console.error('Clear cache error:', error);
      alert('Failed to clear cache');
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Configure application preferences</p>
      </div>

      <form onSubmit={handleSave} className="settings-form">
        {/* API Configuration */}
        <div className="settings-section">
          <h2>API Configuration</h2>
          
          <div className="form-group">
            <label>API Base URL</label>
            <input
              type="url"
              value={settings.apiUrl}
              onChange={(e) => setSettings({ ...settings, apiUrl: e.target.value })}
              placeholder="http://localhost:3000/api"
            />
            <small>Backend API endpoint for synchronization</small>
          </div>

          <div className="form-group">
            <label>Authentication Token</label>
            <input
              type="password"
              value={settings.authToken}
              onChange={(e) => setSettings({ ...settings, authToken: e.target.value })}
              placeholder="Enter your auth token"
            />
            <small>Token for API authentication</small>
          </div>

          <button 
            type="button" 
            className="btn-secondary" 
            onClick={handleTestConnection}
            disabled={testing}
          >
            {testing ? 'Testing...' : 'Test Connection'}
          </button>

          {testResult && (
            <div className={`test-result ${testResult.success ? 'success' : 'error'}`}>
              {testResult.message}
            </div>
          )}
        </div>

        {/* Sync Settings */}
        <div className="settings-section">
          <h2>Synchronization</h2>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.autoSync}
                onChange={(e) => setSettings({ ...settings, autoSync: e.target.checked })}
              />
              <span>Enable Automatic Sync</span>
            </label>
            <small>Automatically sync data when online</small>
          </div>

          <div className="form-group">
            <label>Sync Interval (minutes)</label>
            <select
              value={settings.syncInterval}
              onChange={(e) => setSettings({ ...settings, syncInterval: parseInt(e.target.value) })}
            >
              <option value="5">Every 5 minutes</option>
              <option value="15">Every 15 minutes</option>
              <option value="30">Every 30 minutes</option>
              <option value="60">Every hour</option>
            </select>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-section">
          <h2>Notifications</h2>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
              />
              <span>Enable Notifications</span>
            </label>
            <small>Show desktop notifications for important events</small>
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-section">
          <h2>Data Management</h2>
          
          {stats && (
            <div className="data-stats">
              <div className="stat">
                <Database size={20} />
                <span>{stats.screeningsCount} Screenings</span>
              </div>
              <div className="stat">
                <Database size={20} />
                <span>{stats.patientsCount} Patients</span>
              </div>
              <div className="stat">
                <Database size={20} />
                <span>{stats.audioCount + stats.imageCount} Media Files</span>
              </div>
            </div>
          )}

          <div className="data-actions">
            <button type="button" className="btn-secondary" onClick={handleExport}>
              <Download size={20} />
              <span>Export Database</span>
            </button>
            
            <button type="button" className="btn-secondary" onClick={handleClearCache}>
              <Trash2 size={20} />
              <span>Clear Cache</span>
            </button>
            
            <button type="button" className="btn-danger" onClick={handleClearData}>
              <Trash2 size={20} />
              <span>Clear All Data</span>
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="settings-section">
          <h2>About</h2>
          
          <div className="app-info">
            <div className="info-item">
              <Info size={18} />
              <div>
                <strong>AHGI Desktop</strong>
                <p>Version {appVersion}</p>
              </div>
            </div>
            <div className="info-item">
              <span>🏥</span>
              <div>
                <strong>AI Health Guardian Indonesia</strong>
                <p>Offline-first TB Screening Application</p>
              </div>
            </div>
            <div className="info-item">
              <span>📧</span>
              <div>
                <strong>Support</strong>
                <p>support@ahgi.id</p>
              </div>
            </div>
            {window.electron && (
              <div className="info-item">
                <span>💻</span>
                <div>
                  <strong>Platform</strong>
                  <p>Electron Desktop App</p>
                </div>
              </div>
            )}
            {!window.electron && (
              <div className="info-item">
                <span>🌐</span>
                <div>
                  <strong>Platform</strong>
                  <p>Progressive Web App (PWA)</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <button type="submit" className="btn-primary btn-large" disabled={saving}>
          {saving ? (
            <>
              <span className="spinner-small"></span>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Save Settings</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

