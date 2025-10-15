import { useEffect, useState } from 'react';
import { RefreshCw, CheckCircle, AlertCircle, Wifi, WifiOff, Clock } from 'lucide-react';
import { getDbStats } from '../lib/db';
import { isOnline, testConnection, syncAllScreenings, autoSync } from '../lib/sync';

export default function Sync() {
  const [stats, setStats] = useState(null);
  const [online, setOnline] = useState(navigator.onLine);
  const [serverConnected, setServerConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);
  const [syncResult, setSyncResult] = useState(null);

  useEffect(() => {
    loadStats();
    checkConnection();

    // Load last sync time
    const savedLastSync = localStorage.getItem('lastSyncTime');
    if (savedLastSync) {
      setLastSync(new Date(savedLastSync));
    }

    // Refresh stats periodically
    const interval = setInterval(() => {
      loadStats();
      checkConnection();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  async function loadStats() {
    const dbStats = await getDbStats();
    setStats(dbStats);
  }

  async function checkConnection() {
    const onlineStatus = await isOnline();
    setOnline(onlineStatus);

    if (onlineStatus) {
      const connected = await testConnection();
      setServerConnected(connected);
    } else {
      setServerConnected(false);
    }
  }

  async function handleSync() {
    if (!online) {
      alert('Cannot sync: No internet connection');
      return;
    }

    if (!serverConnected) {
      alert('Cannot sync: Server not reachable');
      return;
    }

    setSyncing(true);
    setSyncResult(null);

    try {
      const result = await syncAllScreenings();
      setSyncResult(result);
      
      const now = new Date();
      setLastSync(now);
      localStorage.setItem('lastSyncTime', now.toISOString());

      // Reload stats
      await loadStats();

      // Show notification
      if (window.electron && result.synced > 0) {
        await window.electron.notification.show({
          title: 'Sync Completed',
          body: `Successfully synced ${result.synced} screening(s)`,
          urgency: 'low'
        });
      }
    } catch (error) {
      console.error('Sync error:', error);
      setSyncResult({
        success: false,
        message: error.message
      });
    } finally {
      setSyncing(false);
    }
  }

  async function handleAutoSync() {
    setSyncing(true);
    setSyncResult(null);

    try {
      const result = await autoSync();
      setSyncResult(result);
      
      if (result.success) {
        const now = new Date();
        setLastSync(now);
        localStorage.setItem('lastSyncTime', now.toISOString());
      }

      await loadStats();
    } catch (error) {
      console.error('Auto sync error:', error);
      setSyncResult({
        success: false,
        message: error.message
      });
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Data Synchronization</h1>
        <p>Sync local data to server</p>
      </div>

      {/* Connection Status */}
      <div className={`connection-card ${online ? (serverConnected ? 'online' : 'warning') : 'offline'}`}>
        <div className="status-icon">
          {online ? (
            serverConnected ? <Wifi size={48} /> : <AlertCircle size={48} />
          ) : (
            <WifiOff size={48} />
          )}
        </div>
        <div className="status-content">
          <h3>
            {online ? (
              serverConnected ? 'Connected' : 'Server Unreachable'
            ) : (
              'Offline'
            )}
          </h3>
          <p>
            {online ? (
              serverConnected ? 
                'Ready to sync data to server' : 
                'Cannot connect to server. Check your network or server status.'
            ) : (
              'No internet connection. Data will be saved locally.'
            )}
          </p>
        </div>
      </div>

      {/* Sync Stats */}
      {stats && (
        <div className="stats-grid-small">
          <div className="stat-item">
            <div className="stat-number">{stats.unsyncedCount}</div>
            <div className="stat-label">Unsynced Screenings</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.syncQueueCount}</div>
            <div className="stat-label">Pending in Queue</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              {stats.audioCount + stats.imageCount}
            </div>
            <div className="stat-label">Media Files</div>
          </div>
        </div>
      )}

      {/* Last Sync */}
      {lastSync && (
        <div className="info-card">
          <Clock size={20} />
          <span>
            Last synced: {lastSync.toLocaleString('id-ID')}
          </span>
        </div>
      )}

      {/* Sync Actions */}
      <div className="sync-actions">
        <button
          className="btn-primary"
          onClick={handleSync}
          disabled={!online || !serverConnected || syncing}
        >
          {syncing ? (
            <>
              <RefreshCw className="spin" size={20} />
              <span>Syncing...</span>
            </>
          ) : (
            <>
              <RefreshCw size={20} />
              <span>Sync Now</span>
            </>
          )}
        </button>

        <button
          className="btn-secondary"
          onClick={handleAutoSync}
          disabled={!online || syncing}
        >
          Auto Sync (All)
        </button>
      </div>

      {/* Sync Result */}
      {syncResult && (
        <div className={`result-card ${syncResult.success ? 'success' : 'error'}`}>
          <div className="result-icon">
            {syncResult.success ? (
              <CheckCircle size={48} />
            ) : (
              <AlertCircle size={48} />
            )}
          </div>
          <div className="result-content">
            <h3>{syncResult.success ? 'Sync Successful' : 'Sync Failed'}</h3>
            {syncResult.synced !== undefined && (
              <p>Synced {syncResult.synced} screening(s)</p>
            )}
            {syncResult.failed !== undefined && syncResult.failed > 0 && (
              <p className="error-text">Failed: {syncResult.failed}</p>
            )}
            {syncResult.message && (
              <p>{syncResult.message}</p>
            )}
            {syncResult.errors && (
              <details>
                <summary>View errors ({syncResult.errors.length})</summary>
                <ul className="error-list">
                  {syncResult.errors.map((err, idx) => (
                    <li key={idx}>
                      Screening {err.screeningId}: {err.error}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="info-section">
        <h3>ℹ️ About Synchronization</h3>
        <ul>
          <li>✓ All data is saved locally first for offline use</li>
          <li>✓ Sync uploads unsynced data to the server</li>
          <li>✓ Auto sync runs every 15 minutes when online</li>
          <li>✓ Failed sync items will retry automatically</li>
          <li>✓ Large files (audio/X-ray) may take longer to sync</li>
        </ul>
      </div>

      {/* Tips */}
      {stats && stats.unsyncedCount > 0 && (
        <div className="warning-card">
          <AlertCircle size={24} />
          <div>
            <strong>Attention</strong>
            <p>
              You have {stats.unsyncedCount} unsynced screening(s). 
              Please sync before closing the app to prevent data loss.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

