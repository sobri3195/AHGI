import { useEffect, useState } from 'react';
import { Search, User, Phone, MapPin, Calendar } from 'lucide-react';
import { searchPatients, getScreeningsByPatient } from '../lib/db';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientScreenings, setPatientScreenings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchQuery) {
      handleSearch();
    } else {
      setPatients([]);
    }
  }, [searchQuery]);

  async function handleSearch() {
    if (!searchQuery.trim()) {
      setPatients([]);
      return;
    }

    setLoading(true);
    try {
      const results = await searchPatients(searchQuery);
      setPatients(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSelectPatient(patient) {
    setSelectedPatient(patient);
    
    try {
      const screenings = await getScreeningsByPatient(patient.patientId);
      setPatientScreenings(screenings);
    } catch (error) {
      console.error('Load screenings error:', error);
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Patient Records</h1>
        <p>Search and view patient information</p>
      </div>

      {/* Search */}
      <div className="search-section">
        <div className="search-box-large">
          <Search size={24} />
          <input
            type="text"
            placeholder="Search by patient name, ID, or phone number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      <div className="patients-layout">
        {/* Patients List */}
        <div className="patients-list-section">
          {loading ? (
            <div className="loading-small">
              <div className="spinner-small"></div>
              <p>Searching...</p>
            </div>
          ) : patients.length === 0 ? (
            <div className="empty-state-small">
              {searchQuery ? (
                <p>No patients found</p>
              ) : (
                <p>Enter name, ID, or phone to search</p>
              )}
            </div>
          ) : (
            <div className="patients-list">
              {patients.map(patient => (
                <div
                  key={patient.id}
                  className={`patient-item ${selectedPatient?.id === patient.id ? 'selected' : ''}`}
                  onClick={() => handleSelectPatient(patient)}
                >
                  <div className="patient-avatar">
                    <User size={24} />
                  </div>
                  <div className="patient-info">
                    <div className="patient-name">{patient.name}</div>
                    <div className="patient-id">ID: {patient.patientId}</div>
                    {patient.phone && (
                      <div className="patient-phone">📱 {patient.phone}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Patient Detail */}
        <div className="patient-detail-section">
          {selectedPatient ? (
            <>
              {/* Patient Info */}
              <div className="detail-card">
                <h3>Patient Information</h3>
                
                <div className="detail-grid">
                  <div className="detail-item">
                    <User size={18} />
                    <div>
                      <div className="detail-label">Full Name</div>
                      <div className="detail-value">{selectedPatient.name}</div>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="detail-icon">🆔</span>
                    <div>
                      <div className="detail-label">Patient ID</div>
                      <div className="detail-value">{selectedPatient.patientId}</div>
                    </div>
                  </div>

                  {selectedPatient.phone && (
                    <div className="detail-item">
                      <Phone size={18} />
                      <div>
                        <div className="detail-label">Phone</div>
                        <div className="detail-value">{selectedPatient.phone}</div>
                      </div>
                    </div>
                  )}

                  {selectedPatient.address && (
                    <div className="detail-item">
                      <MapPin size={18} />
                      <div>
                        <div className="detail-label">Address</div>
                        <div className="detail-value">{selectedPatient.address}</div>
                      </div>
                    </div>
                  )}

                  {selectedPatient.lastScreening && (
                    <div className="detail-item">
                      <Calendar size={18} />
                      <div>
                        <div className="detail-label">Last Screening</div>
                        <div className="detail-value">
                          {new Date(selectedPatient.lastScreening).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Screening History */}
              <div className="detail-card">
                <h3>Screening History ({patientScreenings.length})</h3>
                
                {patientScreenings.length === 0 ? (
                  <div className="empty-state-small">
                    <p>No screening records</p>
                  </div>
                ) : (
                  <div className="screenings-timeline">
                    {patientScreenings.map((screening, idx) => (
                      <div key={screening.id} className="timeline-item">
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                          <div className="timeline-header">
                            <span className="timeline-date">
                              {new Date(screening.timestamp).toLocaleDateString('id-ID')}
                            </span>
                            <span className={`risk-badge-small ${screening.riskLevel}`}>
                              {screening.riskLevel}
                            </span>
                          </div>
                          <div className="timeline-details">
                            <span>Risk Score: {screening.riskScore}%</span>
                            <span>•</span>
                            <span>Type: {screening.type || 'N/A'}</span>
                            {!screening.synced && (
                              <>
                                <span>•</span>
                                <span className="unsynced-text">Not synced</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <User size={64} />
              <p>Select a patient to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

