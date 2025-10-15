import { Outlet, NavLink } from 'react-router-dom';
import { Home, Stethoscope, Users, FileText, RefreshCw, Settings as SettingsIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getDbStats } from '../lib/db';

export default function Layout() {
  const [stats, setStats] = useState(null);
  const [isElectron, setIsElectron] = useState(false);

  useEffect(() => {
    // Check if running in Electron
    setIsElectron(!!window.electron);

    // Load stats
    loadStats();

    // Refresh stats periodically
    const interval = setInterval(loadStats, 30000);
    return () => clearInterval(interval);
  }, []);

  async function loadStats() {
    const dbStats = await getDbStats();
    setStats(dbStats);
  }

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="app-logo">
            <div className="logo-icon">🏥</div>
            <div className="logo-text">
              <h1>AHGI Desktop</h1>
              <p>TB Screening</p>
            </div>
          </div>
          {isElectron && (
            <div className="app-badge">
              Desktop App
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Home size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/screening" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Stethoscope size={20} />
            <span>Screening</span>
          </NavLink>

          <NavLink to="/patients" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={20} />
            <span>Patients</span>
          </NavLink>

          <NavLink to="/results" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FileText size={20} />
            <span>Results</span>
            {stats && stats.unsyncedCount > 0 && (
              <span className="badge">{stats.unsyncedCount}</span>
            )}
          </NavLink>

          <NavLink to="/sync" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <RefreshCw size={20} />
            <span>Sync</span>
            {stats && stats.syncQueueCount > 0 && (
              <span className="badge">{stats.syncQueueCount}</span>
            )}
          </NavLink>

          <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <SettingsIcon size={20} />
            <span>Settings</span>
          </NavLink>
        </nav>

        {/* Stats Footer */}
        {stats && (
          <div className="sidebar-footer">
            <div className="stat-item">
              <span className="stat-label">Total Screenings</span>
              <span className="stat-value">{stats.screeningsCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Patients</span>
              <span className="stat-value">{stats.patientsCount}</span>
            </div>
            {stats.unsyncedCount > 0 && (
              <div className="stat-item warning">
                <span className="stat-label">Unsynced</span>
                <span className="stat-value">{stats.unsyncedCount}</span>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

