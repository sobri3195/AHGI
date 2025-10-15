# AHGI Web Interface

Web interface untuk import dan analisis data pasien menggunakan AHGI (AI Healthcare Guidance & Integration).

## 🚀 Features

- 📤 Upload data via drag & drop
- 📊 Visualisasi hasil analisis
- 📑 Template Excel untuk format data
- 🔄 Real-time processing
- 📈 Interactive charts

## 📋 Format Data

Data harus memiliki kolom berikut:

| Kolom | Format | Deskripsi |
|-------|--------|-----------|
| in_date | YYYY-MM-DD | Tanggal masuk RS |
| out_date | YYYY-MM-DD | Tanggal keluar RS |
| prov | Text | Provinsi asal pasien |
| diag | Code;Code | Kode ICD-10 diagnosis |
| proc | Code;Code | Kode prosedur |
| out_status | 1/2/4 | Status keluar (1=Hidup, 2=Meninggal, 4=APS) |
| gender | 1/2 | Jenis kelamin (1=Laki-laki, 2=Perempuan) |
| birth_weight | Number | Berat lahir (0 jika dewasa) |
| age_year | Number | Umur dalam tahun |
| los_day | Number | Lama rawat (hari) |
| icu_flag | 0/1 | Flag ICU (0=Tidak, 1=Ya) |
| icu_los | Number | Lama di ICU (hari) |
| vent_hour | Number | Lama pakai ventilator (jam) |

## 🛠️ Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the app:
```bash
python app.py
```

3. Open browser:
```
http://localhost:5000
```

## 📊 Output

Hasil analisis mencakup:
- Total pasien
- Rata-rata Length of Stay
- Distribusi severity
- Distribusi risiko ICU
- Pasien risiko tinggi
- Kasus ventilator

## 💾 File Output

- `uploads/analysis_results.json` - Hasil analisis lengkap
- `uploads/template.xlsx` - Template format data

## 🔧 Development

- Frontend: HTML, Bootstrap 5, Chart.js
- Backend: Flask, Pandas
- AI: AHGI Core Modules

## 🤝 Integration

Web interface ini terintegrasi dengan AHGI Core yang memiliki 15 modul AI:
1. Diagnosis Pattern Analysis
2. Treatment Outcome Prediction
3. ICU Risk Assessment
4. Length of Stay Prediction
5. Ventilator Need Analysis
6. Patient Demographics Analysis
7. Geographic Distribution
8. Treatment Pattern Analysis
9. Mortality Risk Prediction
10. Resource Utilization
11. Complication Risk
12. Disease Progression
13. Treatment Response
14. Patient Flow Analysis
15. Quality Metrics

## 📝 Notes

- File size limit: 16MB
- Supported formats: CSV, Excel (.xlsx, .xls)
- Data validation dilakukan sebelum processing
- Hasil analisis disimpan di server

## 🔒 Security

- File validation
- Secure filename handling
- Max file size limit
- Input sanitization
