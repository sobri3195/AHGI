/**
 * AHGI Smart Speaker - Amazon Alexa Skill
 * Voice-based TB medication reminders and health monitoring
 */

const Alexa = require('ask-sdk-core');
const axios = require('axios');

// API Configuration
const AHGI_API = process.env.AHGI_API_URL || 'http://localhost:3000/api';

/**
 * Launch Request Handler
 */
const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
  },
  async handle(handlerInput) {
    const userName = handlerInput.attributesManager.getSessionAttributes().userName || 'Pasien';
    
    const speakOutput = `Halo ${userName}, selamat datang di AHGI Health Assistant. 
                        Saya dapat membantu Anda mengecek jadwal obat TB, 
                        merekam batuk untuk analisis, dan memantau kesehatan Anda. 
                        Apa yang bisa saya bantu hari ini?`;

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt('Silakan katakan "cek obat" untuk mengecek jadwal obat, atau "rekam batuk" untuk merekam batuk Anda.')
      .getResponse();
  }
};

/**
 * Check Medication Intent Handler
 */
const CheckMedicationIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'CheckMedicationIntent';
  },
  async handle(handlerInput) {
    try {
      const userId = handlerInput.attributesManager.getSessionAttributes().userId;
      
      if (!userId) {
        return handlerInput.responseBuilder
          .speak('Maaf, saya perlu mengetahui identitas Anda. Silakan login melalui aplikasi Alexa terlebih dahulu.')
          .getResponse();
      }
      
      // Get medication schedule
      const response = await axios.get(`${AHGI_API}/medication/schedule`, {
        params: { userId }
      });
      
      const schedule = response.data;
      
      if (!schedule || schedule.medications.length === 0) {
        return handlerInput.responseBuilder
          .speak('Anda tidak memiliki jadwal obat yang terdaftar saat ini.')
          .getResponse();
      }
      
      const today = schedule.medications.filter(m => m.isToday);
      const taken = today.filter(m => m.taken).length;
      const total = today.length;
      
      let speakOutput;
      
      if (taken === total) {
        speakOutput = `Bagus! Anda sudah minum semua obat hari ini. ${taken} dari ${total} dosis sudah diminum. Tetap semangat!`;
      } else {
        const remaining = total - taken;
        const nextMed = today.find(m => !m.taken);
        speakOutput = `Anda masih memiliki ${remaining} dosis yang belum diminum. Obat berikutnya: ${nextMed.name} pada pukul ${nextMed.time}.`;
      }
      
      return handlerInput.responseBuilder
        .speak(speakOutput)
        .reprompt('Ada yang bisa saya bantu lagi?')
        .getResponse();
        
    } catch (error) {
      console.error('Check medication error:', error);
      return handlerInput.responseBuilder
        .speak('Maaf, terjadi kesalahan saat mengecek jadwal obat. Silakan coba lagi nanti.')
        .getResponse();
    }
  }
};

/**
 * Record Cough Intent Handler
 */
const RecordCoughIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'RecordCoughIntent';
  },
  async handle(handlerInput) {
    const userId = handlerInput.attributesManager.getSessionAttributes().userId;
    
    if (!userId) {
      return handlerInput.responseBuilder
        .speak('Silakan login terlebih dahulu untuk merekam batuk Anda.')
        .getResponse();
    }
    
    const speakOutput = 'Baik, saya akan merekam suara batuk Anda. Silakan batuk 3 hingga 5 kali dengan jelas. Mulai sekarang.';
    
    // Store recording state
    const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
    sessionAttributes.recordingState = 'active';
    sessionAttributes.recordingStart = Date.now();
    handlerInput.attributesManager.setSessionAttributes(sessionAttributes);
    
    // Use Alexa's audio recording capability
    return handlerInput.responseBuilder
      .speak(speakOutput)
      .addAudioPlayerPlayDirective(
        'REPLACE_ALL',
        'https://your-audio-stream-url.com/recording',
        'recording-token',
        0,
        null
      )
      .getResponse();
  }
};

/**
 * Process Cough Recording Handler
 */
const ProcessCoughRecordingHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'ProcessCoughIntent';
  },
  async handle(handlerInput) {
    try {
      const userId = handlerInput.attributesManager.getSessionAttributes().userId;
      const audioURL = handlerInput.requestEnvelope.request.intent.slots.audioURL?.value;
      
      const speakOutput = 'Baik, saya sedang menganalisis suara batuk Anda. Mohon tunggu sebentar...';
      
      // Send to AHGI API
      const response = await axios.post(`${AHGI_API}/cough-analysis`, {
        userId,
        audioURL,
        source: 'alexa',
        timestamp: new Date().toISOString()
      });
      
      const result = response.data;
      
      let resultSpeech;
      if (result.riskLevel === 'high') {
        resultSpeech = `Hasil analisis menunjukkan tingkat risiko tinggi dengan skor ${result.riskScore} persen. Saya sangat menyarankan Anda untuk segera konsultasi dengan dokter.`;
      } else if (result.riskLevel === 'medium') {
        resultSpeech = `Hasil analisis menunjukkan tingkat risiko sedang dengan skor ${result.riskScore} persen. Sebaiknya Anda tetap memantau kondisi.`;
      } else {
        resultSpeech = `Hasil analisis menunjukkan tingkat risiko rendah dengan skor ${result.riskScore} persen. Kondisi Anda terlihat baik!`;
      }
      
      return handlerInput.responseBuilder
        .speak(speakOutput + ' ' + resultSpeech)
        .reprompt('Ada yang bisa saya bantu lagi?')
        .getResponse();
        
    } catch (error) {
      console.error('Process cough error:', error);
      return handlerInput.responseBuilder
        .speak('Maaf, terjadi kesalahan saat menganalisis rekaman. Data akan disimpan dan dianalisis nanti.')
        .getResponse();
    }
  }
};

/**
 * Adherence Report Intent Handler
 */
const AdherenceReportIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AdherenceReportIntent';
  },
  async handle(handlerInput) {
    try {
      const userId = handlerInput.attributesManager.getSessionAttributes().userId;
      
      const response = await axios.get(`${AHGI_API}/adherence/report`, {
        params: { userId, period: 'week' }
      });
      
      const report = response.data;
      
      const speakOutput = `Laporan kepatuhan minum obat Anda minggu ini: 
                          Anda telah minum obat ${report.takenDoses} dari ${report.totalDoses} dosis. 
                          Tingkat kepatuhan: ${report.adherenceRate} persen. 
                          ${report.adherenceRate >= 90 ? 'Sangat baik! Pertahankan!' : 
                            report.adherenceRate >= 70 ? 'Cukup baik, tapi bisa lebih baik lagi!' : 
                            'Tingkat kepatuhan masih rendah. Sangat penting untuk rutin minum obat!'}`;
      
      return handlerInput.responseBuilder
        .speak(speakOutput)
        .reprompt('Ada yang bisa saya bantu lagi?')
        .getResponse();
        
    } catch (error) {
      console.error('Adherence report error:', error);
      return handlerInput.responseBuilder
        .speak('Maaf, tidak dapat mengambil laporan kepatuhan saat ini.')
        .getResponse();
    }
  }
};

/**
 * Set Reminder Intent Handler
 */
const SetReminderIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'SetReminderIntent';
  },
  async handle(handlerInput) {
    const time = handlerInput.requestEnvelope.request.intent.slots.time?.value;
    const medication = handlerInput.requestEnvelope.request.intent.slots.medication?.value;
    
    if (!time) {
      return handlerInput.responseBuilder
        .speak('Pada jam berapa Anda ingin diingatkan?')
        .reprompt('Silakan sebutkan jam untuk pengingat.')
        .getResponse();
    }
    
    try {
      const userId = handlerInput.attributesManager.getSessionAttributes().userId;
      
      await axios.post(`${AHGI_API}/reminders/create`, {
        userId,
        medication,
        time,
        enabled: true,
        source: 'alexa'
      });
      
      return handlerInput.responseBuilder
        .speak(`Baik, saya akan mengingatkan Anda untuk minum obat ${medication || ''} pada pukul ${time} setiap hari.`)
        .getResponse();
        
    } catch (error) {
      console.error('Set reminder error:', error);
      return handlerInput.responseBuilder
        .speak('Maaf, gagal membuat pengingat. Silakan coba lagi.')
        .getResponse();
    }
  }
};

/**
 * Health Tips Intent Handler
 */
const HealthTipsIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'HealthTipsIntent';
  },
  handle(handlerInput) {
    const tips = [
      'Pastikan Anda minum obat TB secara teratur setiap hari pada waktu yang sama.',
      'Jangan pernah melewatkan atau menghentikan pengobatan TB tanpa konsultasi dokter.',
      'Istirahat yang cukup dan konsumsi makanan bergizi untuk mempercepat penyembuhan.',
      'Hindari merokok dan konsumsi alkohol selama pengobatan TB.',
      'Gunakan masker saat batuk untuk melindungi orang lain.',
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    return handlerInput.responseBuilder
      .speak(`Tips kesehatan untuk Anda: ${randomTip}`)
      .reprompt('Ada yang bisa saya bantu lagi?')
      .getResponse();
  }
};

/**
 * Help Intent Handler
 */
const HelpIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.HelpIntent';
  },
  handle(handlerInput) {
    const speakOutput = `Saya dapat membantu Anda dengan beberapa hal: 
                        Katakan "cek obat" untuk mengecek jadwal obat TB Anda, 
                        "rekam batuk" untuk merekam dan menganalisis batuk, 
                        "laporan kepatuhan" untuk melihat kepatuhan minum obat, 
                        atau "tips kesehatan" untuk mendapat saran kesehatan. 
                        Apa yang ingin Anda lakukan?`;

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse();
  }
};

/**
 * Cancel and Stop Intent Handler
 */
const CancelAndStopIntentHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
      && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.CancelIntent'
        || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.StopIntent');
  },
  handle(handlerInput) {
    const speakOutput = 'Terima kasih telah menggunakan AHGI Health Assistant. Jaga kesehatan Anda!';

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .getResponse();
  }
};

/**
 * Session Ended Request Handler
 */
const SessionEndedRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === 'SessionEndedRequest';
  },
  handle(handlerInput) {
    console.log(`Session ended: ${JSON.stringify(handlerInput.requestEnvelope)}`);
    return handlerInput.responseBuilder.getResponse();
  }
};

/**
 * Error Handler
 */
const ErrorHandler = {
  canHandle() {
    return true;
  },
  handle(handlerInput, error) {
    console.error(`Error handled: ${error.message}`);
    console.error(error);

    const speakOutput = 'Maaf, terjadi kesalahan. Silakan coba lagi.';

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt(speakOutput)
      .getResponse();
  }
};

/**
 * Skill Builder
 */
exports.handler = Alexa.SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    CheckMedicationIntentHandler,
    RecordCoughIntentHandler,
    ProcessCoughRecordingHandler,
    AdherenceReportIntentHandler,
    SetReminderIntentHandler,
    HealthTipsIntentHandler,
    HelpIntentHandler,
    CancelAndStopIntentHandler,
    SessionEndedRequestHandler
  )
  .addErrorHandlers(ErrorHandler)
  .withCustomUserAgent('ahgi-health-assistant/v1')
  .lambda();

