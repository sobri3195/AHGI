import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Screening from './pages/Screening';
import Patients from './pages/Patients';
import Results from './pages/Results';
import Sync from './pages/Sync';
import Settings from './pages/Settings';
import { setupPeriodicSync, isOnline } from './lib/sync';
import { getSetting } from './lib/db';

function App() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [syncInterval, setSyncInterval] = useState(15);

  useEffect(() => {
    // Setup online/offline listeners
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load sync interval from settings
    getSetting('syncInterval', 15).then(interval => {
      setSyncInterval(interval);
      setupPeriodicSync(interval);
    });

    // Cleanup
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        {/* Offline Banner */}
        {isOffline && (
          <div className="offline-banner">
            <div className="container">
              ⚠️ Offline Mode - Data will be saved locally and synced when online
            </div>
          </div>
        )}

        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="screening" element={<Screening />} />
            <Route path="patients" element={<Patients />} />
            <Route path="results" element={<Results />} />
            <Route path="sync" element={<Sync />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

