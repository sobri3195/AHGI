import { useEffect, useState } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { getAllScreenings, exportDatabase } from '../lib/db';

export default function Results() {
  const [screenings, setScreenings] = useState([]);
  const [filteredScreenings, setFilteredScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterSync, setFilterSync] = useState('all');

  useEffect(() => {
    loadScreenings();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchQuery, filterRisk, filterSync, screenings]);

  async function loadScreenings() {
    try {
      const data = await getAllScreenings(100);
      setScreenings(data);
      setFilteredScreenings(data);
    } catch (error) {
      console.error('Load screenings error:', error);
    } finally {
      setLoading(false);
    }
  }

  function applyFilters() {
    let filtered = [...screenings];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.patientName.toLowerCase().includes(query) ||
        s.patientId.toLowerCase().includes(query)
      );
    }

    // Risk level filter
    if (filterRisk !== 'all') {
      filtered = filtered.filter(s => s.riskLevel === filterRisk);
    }

    // Sync status filter
    if (filterSync === 'synced') {
      filtered = filtered.filter(s => s.synced);
    } else if (filterSync === 'unsynced') {
      filtered = filtered.filter(s => !s.synced);
    }

    setFilteredScreenings(filtered);
  }

  async function handleExport() {
    try {
      const data = await exportDatabase();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ahgi-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export data');
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading results...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Screening Results</h1>
          <p>{filteredScreenings.length} of {screenings.length} results</p>
        </div>
        <button className="btn-secondary" onClick={handleExport}>
          <Download size={20} />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by patient name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <Filter size={20} />
          <select value={filterRisk} onChange={(e) => setFilterRisk(e.target.value)}>
            <option value="all">All Risk Levels</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>

          <select value={filterSync} onChange={(e) => setFilterSync(e.target.value)}>
            <option value="all">All Status</option>
            <option value="synced">Synced</option>
            <option value="unsynced">Not Synced</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {filteredScreenings.length === 0 ? (
        <div className="empty-state">
          <p>No results found</p>
          {searchQuery && (
            <button className="btn-secondary" onClick={() => setSearchQuery('')}>
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <div className="results-list">
          {filteredScreenings.map(screening => (
            <div key={screening.id} className="result-card">
              <div className="result-header">
                <div>
                  <div className="patient-name">{screening.patientName}</div>
                  <div className="patient-id">ID: {screening.patientId}</div>
                </div>
                <div className={`risk-badge ${screening.riskLevel}`}>
                  {screening.riskLevel?.toUpperCase()} RISK
                </div>
              </div>

              <div className="result-details">
                <div className="detail-item">
                  <span className="label">Risk Score:</span>
                  <span className="value">{screening.riskScore}%</span>
                </div>
                <div className="detail-item">
                  <span className="label">Type:</span>
                  <span className="value">{screening.type || 'Unknown'}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Date:</span>
                  <span className="value">
                    {new Date(screening.timestamp).toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Status:</span>
                  <span className={`sync-status ${screening.synced ? 'synced' : 'unsynced'}`}>
                    {screening.synced ? '✓ Synced' : '⏳ Not Synced'}
                  </span>
                </div>
              </div>

              {screening.questionnaire && (
                <div className="questionnaire-summary">
                  <strong>Questionnaire:</strong>
                  <div className="answers">
                    {Object.entries(screening.questionnaire).map(([key, value]) => (
                      <span key={key} className={`answer ${value === 'yes' ? 'positive' : 'negative'}`}>
                        {key}: {value}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

