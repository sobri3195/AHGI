# AHGI AI Modules Dataset Collection

Dataset untuk 15 modul AI AHGI dalam 4 kategori utama.

## 🔍 Early Detection (5 Modules)

1. **AI Cough Analyzer**
   - Dataset: `early_detection/1_cough_analyzer.csv`
   - Features: Pattern, frequency, duration, intensity
   - Purpose: Deteksi dini TB melalui analisis batuk

2. **AI Chest X-ray**
   - Dataset: `early_detection/2_chest_xray.csv`
   - Features: Image analysis, patterns, abnormalities
   - Purpose: Screening awal melalui X-ray

3. **AI Breath Pattern**
   - Dataset: `early_detection/3_breath_pattern.csv`
   - Features: Breathing rate, sound, pattern
   - Purpose: Analisis pola pernapasan

4. **AI Voice Biomarker**
   - Dataset: `early_detection/4_voice_biomarker.csv`
   - Features: Voice quality, patterns, changes
   - Purpose: Deteksi melalui biomarker suara

5. **Adaptive Questionnaire**
   - Dataset: `early_detection/5_adaptive_questionnaire.csv`
   - Features: Symptoms, risk factors, history
   - Purpose: Screening adaptif

## 🔬 Diagnosis (3 Modules)

1. **AI Sputum Classifier**
   - Dataset: `diagnosis/1_sputum_classifier.csv`
   - Features: Sample analysis, bacilli count
   - Purpose: Analisis dahak

2. **AI Lung Sound Fusion**
   - Dataset: `diagnosis/2_lung_sound_fusion.csv`
   - Features: Breath sounds, patterns
   - Purpose: Analisis suara paru

3. **AI Decision Support**
   - Dataset: `diagnosis/3_decision_support.csv`
   - Features: Clinical scores, confidence
   - Purpose: Dukungan keputusan diagnosis

## 💊 Treatment (3 Modules)

1. **AI Adherence Tracker**
   - Dataset: `treatment/1_adherence_tracker.csv`
   - Features: Medication compliance, schedule
   - Purpose: Monitor kepatuhan pengobatan

2. **AI Side-Effect Detector**
   - Dataset: `treatment/2_side_effect_detector.csv`
   - Features: Side effects, severity, management
   - Purpose: Deteksi efek samping

3. **AI Nutrition Predictor**
   - Dataset: `treatment/3_nutrition_predictor.csv`
   - Features: Nutrition status, needs
   - Purpose: Prediksi kebutuhan nutrisi

## 📊 Analytics (4 Modules)

1. **AI Risk Index**
   - Dataset: `analytics/1_risk_index.csv`
   - Features: Risk factors, scores
   - Purpose: Kalkulasi indeks risiko

2. **AI Predictive Engine**
   - Dataset: `analytics/2_predictive_engine.csv`
   - Features: Success probability, risks
   - Purpose: Prediksi outcome

3. **AI Behavior Model**
   - Dataset: `analytics/3_behavior_model.csv`
   - Features: Behavioral patterns, compliance
   - Purpose: Analisis perilaku

4. **AI Chatbot**
   - Dataset: `analytics/4_chatbot_interactions.csv`
   - Features: Interactions, queries, responses
   - Purpose: Interaksi pasien

## 📋 Format Data

Setiap dataset memiliki format yang disesuaikan dengan kebutuhan modulnya, namun tetap memiliki elemen dasar:
- Patient ID
- Timestamp/Date
- Relevant Features
- Outcome/Results

## 🔄 Penggunaan

1. Import dataset:
```python
import pandas as pd
df = pd.read_csv('early_detection/1_cough_analyzer.csv')
```

2. Analisis dengan modul AHGI:
```python
from ahgi_modules import AHGI_Core
ahgi = AHGI_Core()
results = ahgi.analyze_module('cough_analyzer', df)
```

## 📊 Visualisasi

Gunakan web interface untuk:
1. Upload dataset
2. Analisis visual per modul
3. Generate report terintegrasi