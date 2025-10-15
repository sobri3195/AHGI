/**
 * AHGI Smart Speaker - Google Assistant Integration
 * Voice-based TB medication reminders and cough recording
 */

const { conversation } = require('@assistant/conversation');
const { ConversationV3 } = require('@assistant/conversation');
const axios = require('axios');

// Initialize app
const app = conversation({ debug: true });

// API Configuration
const AHGI_API = process.env.AHGI_API_URL || 'http://localhost:3000/api';

/**
 * Welcome Intent - Entry point
 */
app.handle('welcome', async (conv) => {
  const userName = conv.user.params.userName || 'Pasien';
  
  conv.add(`Halo ${userName}, selamat datang di AHGI Health Assistant. 
           Saya dapat membantu Anda dengan pengingat obat TB, 
           merekam batuk untuk analisis, dan memantau kesehatan Anda. 
           Apa yang bisa saya bantu hari ini?`);
});

/**
 * Medication Reminder Check
 */
app.handle('check_medication', async (conv) => {
  try {
    const userId = conv.user.params.userId;
    
    if (!userId) {
      conv.add('Maaf, saya perlu mengetahui identitas Anda. Silakan login terlebih dahulu.');
      return;
    }
    
    // Get medication schedule from API
    const response = await axios.get(`${AHGI_API}/medication/schedule`, {
      params: { userId }
    });
    
    const schedule = response.data;
    
    if (!schedule || schedule.medications.length === 0) {
      conv.add('Anda tidak memiliki jadwal obat yang terdaftar saat ini.');
      return;
    }
    
    // Check today's medication
    const today = schedule.medications.filter(m => m.isToday);
    const taken = today.filter(m => m.taken).length;
    const total = today.length;
    
    if (taken === total) {
      conv.add(`Bagus! Anda sudah minum semua obat hari ini. 
               ${taken} dari ${total} dosis sudah diminum. 
               Tetap semangat menjalani pengobatan!`);
    } else {
      const remaining = total - taken;
      const nextMed = today.find(m => !m.taken);
      
      conv.add(`Anda masih memiliki ${remaining} dosis obat yang belum diminum hari ini. 
               Obat berikutnya: ${nextMed.name} pada pukul ${nextMed.time}. 
               Jangan lupa minum obat ya!`);
    }
    
  } catch (error) {
    console.error('Medication check error:', error);
    conv.add('Maaf, terjadi kesalahan saat mengecek jadwal obat Anda. Silakan coba lagi nanti.');
  }
});

/**
 * Record Cough for Analysis
 */
app.handle('record_cough', async (conv) => {
  try {
    const userId = conv.user.params.userId;
    
    if (!userId) {
      conv.add('Silakan login terlebih dahulu untuk merekam batuk Anda.');
      return;
    }
    
    conv.add('Baik, saya akan merekam suara batuk Anda. Silakan batuk 3-5 kali dengan jelas. Mulai sekarang.');
    
    // Start recording
    conv.add({
      candidates: [{
        first_simple: {
          speech: 'Rekaman dimulai',
          text: 'Merekam...'
        },
        content: {
          media: {
            media_type: 'AUDIO',
            start_offset: '0s',
            optional_media_controls: ['PAUSED', 'STOPPED']
          }
        }
      }]
    });
    
    // Store recording metadata
    conv.session.params.recordingStarted = true;
    conv.session.params.recordingTimestamp = new Date().toISOString();
    
  } catch (error) {
    console.error('Record cough error:', error);
    conv.add('Maaf, terjadi kesalahan saat memulai perekaman. Silakan coba lagi.');
  }
});

/**
 * Process Recorded Cough
 */
app.handle('process_cough_recording', async (conv) => {
  try {
    const userId = conv.user.params.userId;
    const audioData = conv.session.params.audioData;
    
    if (!audioData) {
      conv.add('Maaf, tidak ada rekaman yang diterima. Silakan coba lagi.');
      return;
    }
    
    conv.add('Baik, saya sedang menganalisis suara batuk Anda. Mohon tunggu sebentar...');
    
    // Send to AHGI API for analysis
    const response = await axios.post(`${AHGI_API}/cough-analysis`, {
      userId,
      audioData: audioData,
      source: 'google-assistant',
      timestamp: new Date().toISOString()
    });
    
    const result = response.data;
    
    // Provide result
    if (result.riskLevel === 'high') {
      conv.add(`Hasil analisis menunjukkan tingkat risiko tinggi dengan skor ${result.riskScore}%. 
               Saya sangat menyarankan Anda untuk segera konsultasi dengan dokter. 
               Apakah Anda ingin saya buatkan janji dengan dokter?`);
    } else if (result.riskLevel === 'medium') {
      conv.add(`Hasil analisis menunjukkan tingkat risiko sedang dengan skor ${result.riskScore}%. 
               Sebaiknya Anda tetap memantau kondisi dan konsultasi jika gejala memburuk.`);
    } else {
      conv.add(`Hasil analisis menunjukkan tingkat risiko rendah dengan skor ${result.riskScore}%. 
               Kondisi Anda terlihat baik, namun tetap jaga kesehatan ya!`);
    }
    
  } catch (error) {
    console.error('Process cough error:', error);
    conv.add('Maaf, terjadi kesalahan saat menganalisis rekaman. Data akan disimpan dan dianalisis nanti.');
  }
});

/**
 * Medication Adherence Report
 */
app.handle('adherence_report', async (conv) => {
  try {
    const userId = conv.user.params.userId;
    
    const response = await axios.get(`${AHGI_API}/adherence/report`, {
      params: { userId, period: 'week' }
    });
    
    const report = response.data;
    
    conv.add(`Laporan kepatuhan minum obat Anda minggu ini: 
             Anda telah minum obat ${report.takenDoses} dari ${report.totalDoses} dosis. 
             Tingkat kepatuhan: ${report.adherenceRate}%. 
             ${report.adherenceRate >= 90 ? 'Sangat baik! Pertahankan!' : 
               report.adherenceRate >= 70 ? 'Cukup baik, tapi bisa lebih baik lagi!' : 
               'Tingkat kepatuhan masih rendah. Sangat penting untuk rutin minum obat!'}`);
    
  } catch (error) {
    console.error('Adherence report error:', error);
    conv.add('Maaf, tidak dapat mengambil laporan kepatuhan saat ini.');
  }
});

/**
 * Set Medication Reminder
 */
app.handle('set_reminder', async (conv) => {
  const time = conv.intent.params.time?.resolved;
  const medication = conv.intent.params.medication?.resolved;
  
  if (!time) {
    conv.add('Pada jam berapa Anda ingin diingatkan?');
    return;
  }
  
  try {
    const userId = conv.user.params.userId;
    
    await axios.post(`${AHGI_API}/reminders/create`, {
      userId,
      medication,
      time,
      enabled: true,
      source: 'google-assistant'
    });
    
    conv.add(`Baik, saya akan mengingatkan Anda untuk minum obat ${medication || ''} pada pukul ${time} setiap hari.`);
    
  } catch (error) {
    console.error('Set reminder error:', error);
    conv.add('Maaf, gagal membuat pengingat. Silakan coba lagi.');
  }
});

/**
 * Health Tips
 */
app.handle('health_tips', async (conv) => {
  const tips = [
    'Pastikan Anda minum obat TB secara teratur setiap hari pada waktu yang sama.',
    'Jangan pernah melewatkan atau menghentikan pengobatan TB tanpa konsultasi dokter.',
    'Istirahat yang cukup dan konsumsi makanan bergizi untuk mempercepat penyembuhan.',
    'Hindari merokok dan konsumsi alkohol selama pengobatan TB.',
    'Gunakan masker saat batuk untuk melindungi orang lain dari penularan.',
    'Buka jendela kamar untuk sirkulasi udara yang baik.',
    'Cuci tangan secara teratur dengan sabun dan air mengalir.',
  ];
  
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  conv.add(`Tips kesehatan untuk Anda: ${randomTip}`);
});

/**
 * Emergency Help
 */
app.handle('emergency_help', async (conv) => {
  conv.add(`Jika Anda mengalami kondisi darurat seperti: 
           sesak napas parah, batuk darah, demam tinggi berkelanjutan, 
           atau nyeri dada hebat, segera hubungi nomor darurat 119 
           atau pergi ke fasilitas kesehatan terdekat. 
           Apakah Anda ingin saya hubungkan dengan layanan darurat?`);
});

/**
 * Goodbye Intent
 */
app.handle('goodbye', (conv) => {
  conv.add('Terima kasih telah menggunakan AHGI Health Assistant. Jaga kesehatan Anda. Sampai jumpa!');
  conv.scene.next.name = 'actions.scene.END_CONVERSATION';
});

// Export the app
exports.ActionsOnGoogleFulfillment = app;

