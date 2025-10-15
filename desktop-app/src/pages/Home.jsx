import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, AlertTriangle, TrendingUp, Users, Database, Wifi, WifiOff } from 'lucide-react';
import { getDbStats, getAllScreenings } from '../lib/db';
import { isOnline, testConnection } from '../lib/sync';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [recentScreenings, setRecentScreenings] = useState([]);
  const [online, setOnline] = useState(navigator.onLine);
  const [serverConnected, setServerConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();

    // Check connection status
    checkConnection();
    const interval = setInterval(checkConnection, 30000);

    return () => clearInterval(interval);
  }, []);

  async function loadData() {
    try {
      const [dbStats, screenings] = await Promise.all([
        getDbStats(),
        getAllScreenings(5)
      ]);

      setStats(dbStats);
      setRecentScreenings(screenings);
    } catch (error) {
      console.error('Load data error:', error);
    } finally {
      setLoading(false);
    }
  }

  async function checkConnection() {
    const online = await isOnline();
    setOnline(online);

    if (online) {
      const connected = await testConnection();
      setServerConnected(connected);
    } else {
      setServerConnected(false);
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview TB Screening Activity</p>
      </div>

      {/* Connection Status */}
      <div className={`connection-status ${online ? (serverConnected ? 'online' : 'warning') : 'offline'}`}>
        {online ? (
          serverConnected ? (
            <>
              <Wifi size={20} />
              <span>Online - Connected to server</span>
            </>
          ) : (
            <>
              <AlertTriangle size={20} />
              <span>Online - Cannot reach server</span>
            </>
          )
        ) : (
          <>
            <WifiOff size={20} />
            <span>Offline - Data saved locally</span>
          </>
        )}
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Activity />
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats?.screeningsCount || 0}</div>
            <div className="stat-label">Total Screenings</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Users />
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats?.patientsCount || 0}</div>
            <div className="stat-label">Patients</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <AlertTriangle />
          </div>
          <div className="stat-content">
            <div className="stat-number">{stats?.unsyncedCount || 0}</div>
            <div className="stat-label">Unsynced Data</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <Database />
          </div>
          <div className="stat-content">
            <div className="stat-number">{(stats?.audioCount || 0) + (stats?.imageCount || 0)}</div>
            <div className="stat-label">Media Files</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section">
        <h2>Quick Actions</h2>
        <div className="quick-actions">
          <Link to="/screening" className="action-card">
            <div className="action-icon">🎤</div>
            <h3>New Screening</h3>
            <p>Start TB screening with audio or X-ray</p>
          </Link>

          <Link to="/patients" className="action-card">
            <div className="action-icon">👥</div>
            <h3>Find Patient</h3>
            <p>Search and view patient records</p>
          </Link>

          <Link to="/sync" className="action-card">
            <div className="action-icon">🔄</div>
            <h3>Sync Data</h3>
            <p>Upload local data to server</p>
          </Link>
        </div>
      </div>

      {/* Recent Screenings */}
      <div className="section">
        <div className="section-header">
          <h2>Recent Screenings</h2>
          <Link to="/results" className="link">View All →</Link>
        </div>

        {recentScreenings.length === 0 ? (
          <div className="empty-state">
            <p>No screenings yet</p>
            <Link to="/screening" className="btn-primary">Start Screening</Link>
          </div>
        ) : (
          <div className="screenings-list">
            {recentScreenings.map(screening => (
              <div key={screening.id} className="screening-item">
                <div className="screening-header">
                  <div>
                    <div className="patient-name">{screening.patientName}</div>
                    <div className="patient-id">ID: {screening.patientId}</div>
                  </div>
                  <div className={`risk-badge ${screening.riskLevel}`}>
                    {screening.riskLevel?.toUpperCase()}
                  </div>
                </div>
                <div className="screening-details">
                  <span>Risk Score: {screening.riskScore}%</span>
                  <span>•</span>
                  <span>{new Date(screening.timestamp).toLocaleDateString('id-ID')}</span>
                  {!screening.synced && (
                    <>
                      <span>•</span>
                      <span className="unsynced">Not synced</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="tips-card">
        <h3>💡 Tips untuk Offline Mode</h3>
        <ul>
          <li>✅ Semua data disimpan otomatis di perangkat Anda</li>
          <li>✅ Upload audio dan X-ray tetap bisa dilakukan offline</li>
          <li>✅ Data akan otomatis tersinkronisasi saat online</li>
          <li>✅ Pastikan sinkronisasi sebelum tutup aplikasi</li>
        </ul>
      </div>
    </div>
  );
}

