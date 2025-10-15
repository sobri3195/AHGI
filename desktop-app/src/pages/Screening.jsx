import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Mic, Camera, FileText, Save, Loader } from 'lucide-react';
import { saveScreening, saveAudioFile, saveImageFile, savePatient } from '../lib/db';

export default function Screening() {
  const navigate = useNavigate();
  const audioInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Patient data
  const [patientId, setPatientId] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientAddress, setPatientAddress] = useState('');

  // Files
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Questionnaire
  const [questionnaire, setQuestionnaire] = useState({
    cough: null,
    fever: null,
    weight: null,
    contact: null,
    history: null
  });

  // Method selection
  const [method, setMethod] = useState('audio'); // 'audio', 'xray', 'questionnaire'

  async function handleAudioSelect(e) {
    const file = e.target.files[0];
    if (file) {
      setAudioFile(file);
    }
  }

  async function handleImageSelect(e) {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  }

  async function handleElectronAudioSelect() {
    if (!window.electron) return;
    
    const result = await window.electron.dialog.openAudioFile();
    if (!result.canceled && result.filePaths.length > 0) {
      const filePath = result.filePaths[0];
      // In production, you'd read the file and create blob
      console.log('Selected audio:', filePath);
    }
  }

  async function handleElectronImageSelect() {
    if (!window.electron) return;
    
    const result = await window.electron.dialog.openImageFile();
    if (!result.canceled && result.filePaths.length > 0) {
      const filePath = result.filePaths[0];
      // In production, you'd read the file and create blob
      console.log('Selected image:', filePath);
    }
  }

  function calculateRiskScore() {
    let score = 0;

    if (method === 'questionnaire') {
      if (questionnaire.cough === 'yes') score += 30;
      if (questionnaire.fever === 'yes') score += 20;
      if (questionnaire.weight === 'yes') score += 20;
      if (questionnaire.contact === 'yes') score += 20;
      if (questionnaire.history === 'yes') score += 10;
    } else {
      // Mock AI score for demo
      score = Math.floor(Math.random() * 100);
    }

    return score;
  }

  function getRiskLevel(score) {
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!patientId || !patientName) {
      alert('Please fill patient information');
      return;
    }

    if (method === 'audio' && !audioFile) {
      alert('Please upload audio file');
      return;
    }

    if (method === 'xray' && !imageFile) {
      alert('Please upload X-ray image');
      return;
    }

    if (method === 'questionnaire') {
      const allAnswered = Object.values(questionnaire).every(v => v !== null);
      if (!allAnswered) {
        alert('Please answer all questions');
        return;
      }
    }

    setLoading(true);

    try {
      // Calculate risk
      const riskScore = calculateRiskScore();
      const riskLevel = getRiskLevel(riskScore);

      // Save patient
      await savePatient({
        patientId,
        name: patientName,
        phone: patientPhone,
        address: patientAddress,
        lastScreening: new Date().toISOString()
      });

      // Save screening
      const screeningData = {
        patientId,
        patientName,
        riskScore,
        riskLevel,
        type: method,
        timestamp: new Date().toISOString(),
        synced: false
      };

      if (method === 'questionnaire') {
        screeningData.questionnaire = questionnaire;
      }

      const screeningId = await saveScreening(screeningData);

      // Save audio file if exists
      if (audioFile) {
        await saveAudioFile(screeningId, audioFile);
      }

      // Save image file if exists
      if (imageFile) {
        await saveImageFile(screeningId, imageFile);
      }

      // Show notification
      if (window.electron) {
        await window.electron.notification.show({
          title: 'Screening Saved',
          body: `Patient ${patientName} - Risk Level: ${riskLevel.toUpperCase()}`,
          urgency: riskLevel === 'high' ? 'critical' : 'normal'
        });
      }

      // Navigate to results
      navigate('/results');
    } catch (error) {
      console.error('Submit error:', error);
      alert('Failed to save screening. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>TB Screening</h1>
        <p>Input patient data and perform screening</p>
      </div>

      <form onSubmit={handleSubmit} className="screening-form">
        {/* Step 1: Patient Info */}
        {step === 1 && (
          <div className="form-section">
            <h2>Patient Information</h2>
            
            <div className="form-group">
              <label>Patient ID *</label>
              <input
                type="text"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="e.g., P001"
                required
              />
            </div>

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Patient full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                value={patientAddress}
                onChange={(e) => setPatientAddress(e.target.value)}
                placeholder="Patient address"
                rows={3}
              />
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => setStep(2)}
            >
              Next →
            </button>
          </div>
        )}

        {/* Step 2: Method Selection */}
        {step === 2 && (
          <div className="form-section">
            <h2>Screening Method</h2>
            
            <div className="method-grid">
              <div
                className={`method-card ${method === 'audio' ? 'selected' : ''}`}
                onClick={() => setMethod('audio')}
              >
                <Mic size={48} />
                <h3>Cough Audio</h3>
                <p>Record or upload cough audio</p>
              </div>

              <div
                className={`method-card ${method === 'xray' ? 'selected' : ''}`}
                onClick={() => setMethod('xray')}
              >
                <Camera size={48} />
                <h3>Chest X-Ray</h3>
                <p>Upload X-ray image</p>
              </div>

              <div
                className={`method-card ${method === 'questionnaire' ? 'selected' : ''}`}
                onClick={() => setMethod('questionnaire')}
              >
                <FileText size={48} />
                <h3>Questionnaire</h3>
                <p>TB screening questionnaire</p>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStep(1)}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStep(3)}
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Data Input */}
        {step === 3 && (
          <div className="form-section">
            <h2>
              {method === 'audio' && 'Upload Cough Audio'}
              {method === 'xray' && 'Upload Chest X-Ray'}
              {method === 'questionnaire' && 'TB Questionnaire'}
            </h2>

            {method === 'audio' && (
              <div className="upload-area">
                <input
                  type="file"
                  ref={audioInputRef}
                  accept="audio/*"
                  onChange={handleAudioSelect}
                  style={{ display: 'none' }}
                />
                
                {audioFile ? (
                  <div className="file-preview">
                    <Mic size={48} />
                    <p className="file-name">{audioFile.name}</p>
                    <p className="file-size">{(audioFile.size / 1024).toFixed(2)} KB</p>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setAudioFile(null)}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="upload-prompt">
                    <Upload size={48} />
                    <p>Click to upload or drag audio file</p>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => audioInputRef.current?.click()}
                    >
                      Select Audio File
                    </button>
                    {window.electron && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={handleElectronAudioSelect}
                      >
                        Browse Files
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {method === 'xray' && (
              <div className="upload-area">
                <input
                  type="file"
                  ref={imageInputRef}
                  accept="image/*"
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />
                
                {imageFile ? (
                  <div className="file-preview">
                    <img
                      src={URL.createObjectURL(imageFile)}
                      alt="X-ray preview"
                      className="image-preview"
                    />
                    <p className="file-name">{imageFile.name}</p>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setImageFile(null)}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="upload-prompt">
                    <Upload size={48} />
                    <p>Click to upload or drag X-ray image</p>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => imageInputRef.current?.click()}
                    >
                      Select Image File
                    </button>
                    {window.electron && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={handleElectronImageSelect}
                      >
                        Browse Files
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {method === 'questionnaire' && (
              <div className="questionnaire">
                {[
                  { key: 'cough', label: 'Batuk lebih dari 2 minggu?' },
                  { key: 'fever', label: 'Demam atau keringat malam?' },
                  { key: 'weight', label: 'Penurunan berat badan?' },
                  { key: 'contact', label: 'Kontak dengan pasien TB?' },
                  { key: 'history', label: 'Riwayat TB sebelumnya?' }
                ].map(q => (
                  <div key={q.key} className="question">
                    <label>{q.label}</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name={q.key}
                          value="yes"
                          checked={questionnaire[q.key] === 'yes'}
                          onChange={() => setQuestionnaire({ ...questionnaire, [q.key]: 'yes' })}
                        />
                        <span>Ya</span>
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name={q.key}
                          value="no"
                          checked={questionnaire[q.key] === 'no'}
                          onChange={() => setQuestionnaire({ ...questionnaire, [q.key]: 'no' })}
                        />
                        <span>Tidak</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStep(2)}
              >
                ← Back
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader className="spin" size={20} />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    <span>Save Screening</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

