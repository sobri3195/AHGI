"""
Web Interface untuk AHGI Data Import & Analysis
"""

from flask import Flask, render_template, request, jsonify, send_file
import pandas as pd
import json
import os
from werkzeug.utils import secure_filename
import sys

# Add parent directory to path untuk import AHGI modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from hackathon.ahgi_modules import AHGI_Core

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Initialize AHGI
ahgi = AHGI_Core()

@app.route('/')
def index():
    """Render halaman utama"""
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """Handle file upload"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not file.filename.endswith(('.csv', '.xlsx', '.xls')):
            return jsonify({'error': 'Invalid file type. Please upload CSV or Excel file'}), 400
        
        # Save file
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Process file
        if filename.endswith('.csv'):
            df = pd.read_csv(filepath)
        else:
            df = pd.read_excel(filepath)
        
        # Validate columns
        required_columns = [
            'in_date', 'out_date', 'prov', 'diag', 'proc', 'out_status',
            'gender', 'birth_weight', 'age_year', 'los_day', 'icu_flag',
            'icu_los', 'vent_hour'
        ]
        
        missing_columns = [col for col in required_columns if col not in df.columns]
        if missing_columns:
            return jsonify({
                'error': f'Missing columns: {", ".join(missing_columns)}'
            }), 400
        
        # Analyze data
        results = []
        for _, row in df.iterrows():
            patient_data = row.to_dict()
            analysis = ahgi.analyze_patient(patient_data)
            results.append({
                'patient_data': patient_data,
                'analysis': analysis
            })
        
        # Save results
        result_file = os.path.join(app.config['UPLOAD_FOLDER'], 'analysis_results.json')
        with open(result_file, 'w', encoding='utf-8') as f:
            json.dump(results, f, indent=2, ensure_ascii=False)
        
        # Generate summary
        summary = generate_summary(results)
        
        return jsonify({
            'message': 'File processed successfully',
            'summary': summary,
            'total_patients': len(results)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/template')
def download_template():
    """Download template file"""
    try:
        # Create template DataFrame
        template_data = {
            'in_date': ['2024-01-01'],
            'out_date': ['2024-02-01'],
            'prov': ['DKI Jakarta'],
            'diag': ['A41.9;R57.2'],
            'proc': ['96.6;33.22'],
            'out_status': [1],
            'gender': [1],
            'birth_weight': [0],
            'age_year': [45],
            'los_day': [30],
            'icu_flag': [1],
            'icu_los': [15],
            'vent_hour': [120]
        }
        
        df = pd.DataFrame(template_data)
        
        # Save to Excel with formatting
        template_file = os.path.join(app.config['UPLOAD_FOLDER'], 'template.xlsx')
        with pd.ExcelWriter(template_file, engine='xlsxwriter') as writer:
            df.to_excel(writer, index=False, sheet_name='Data')
            
            # Get workbook and worksheet
            workbook = writer.book
            worksheet = writer.sheets['Data']
            
            # Add formats
            header_format = workbook.add_format({
                'bold': True,
                'bg_color': '#D9EAD3',
                'border': 1
            })
            
            cell_format = workbook.add_format({
                'border': 1
            })
            
            # Format headers
            for col_num, value in enumerate(df.columns.values):
                worksheet.write(0, col_num, value, header_format)
            
            # Format cells
            for row_num in range(1, len(df) + 1):
                for col_num in range(len(df.columns)):
                    worksheet.write(row_num, col_num, df.iloc[row_num-1, col_num], cell_format)
            
            # Add instructions sheet
            worksheet2 = workbook.add_worksheet('Instructions')
            instructions = [
                ['Column', 'Format', 'Description'],
                ['in_date', 'YYYY-MM-DD', 'Tanggal masuk RS'],
                ['out_date', 'YYYY-MM-DD', 'Tanggal keluar RS'],
                ['prov', 'Text', 'Provinsi asal pasien'],
                ['diag', 'Code;Code', 'Kode ICD-10 diagnosis (dipisah ;)'],
                ['proc', 'Code;Code', 'Kode prosedur (dipisah ;)'],
                ['out_status', '1/2/4', '1=Hidup, 2=Meninggal, 4=APS'],
                ['gender', '1/2', '1=Laki-laki, 2=Perempuan'],
                ['birth_weight', 'Number', 'Berat lahir (0 jika dewasa)'],
                ['age_year', 'Number', 'Umur dalam tahun'],
                ['los_day', 'Number', 'Lama rawat (hari)'],
                ['icu_flag', '0/1', '0=Tidak, 1=Ya'],
                ['icu_los', 'Number', 'Lama di ICU (hari)'],
                ['vent_hour', 'Number', 'Lama pakai ventilator (jam)']
            ]
            
            # Write instructions
            header_format2 = workbook.add_format({
                'bold': True,
                'bg_color': '#BDD7EE',
                'border': 1
            })
            
            for row_num, row_data in enumerate(instructions):
                for col_num, value in enumerate(row_data):
                    if row_num == 0:
                        worksheet2.write(row_num, col_num, value, header_format2)
                    else:
                        worksheet2.write(row_num, col_num, value, cell_format)
            
            # Set column widths
            worksheet2.set_column('A:A', 15)
            worksheet2.set_column('B:B', 15)
            worksheet2.set_column('C:C', 40)
        
        return send_file(
            template_file,
            as_attachment=True,
            download_name='ahgi_data_template.xlsx'
        )
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_summary(results):
    """Generate summary dari hasil analisis"""
    summary = {
        'severity_distribution': {},
        'icu_risk_distribution': {},
        'avg_los': 0,
        'high_risk_patients': 0,
        'ventilator_cases': 0
    }
    
    for r in results:
        # Count severity levels
        severity = r['analysis']['diagnosis']['severity_level']
        summary['severity_distribution'][severity] = summary['severity_distribution'].get(severity, 0) + 1
        
        # Count ICU risk levels
        icu_risk = r['analysis']['icu_risk']['risk_assessment']['risk_level']
        summary['icu_risk_distribution'][icu_risk] = summary['icu_risk_distribution'].get(icu_risk, 0) + 1
        
        # Calculate average LOS
        summary['avg_los'] += r['analysis']['los']['predicted_total']
        
        # Count high risk patients
        if r['analysis']['outcome']['prediction']['risk_level'] == 'High':
            summary['high_risk_patients'] += 1
        
        # Count ventilator cases
        if r['patient_data']['vent_hour'] > 0:
            summary['ventilator_cases'] += 1
    
    # Calculate final average
    if results:
        summary['avg_los'] /= len(results)
    
    return summary

if __name__ == '__main__':
    app.run(debug=True, port=5000)
