"""
AHGI AI Service - AI Kesehatan TB dengan Hugging Face API Gratis
"""

import os
import json
import requests
from typing import Optional
from dotenv import load_dotenv

# Load environment variables
load_dotenv('config.env')

class AHGI_AI:
    """AI Service untuk konsultasi kesehatan TB"""
    
    def __init__(self):
        """Initialize AI service"""
        self.api_key = os.getenv('HUGGINGFACE_API_KEY', 'hf_demo')  # Gunakan API key demo untuk testing
        self.model = os.getenv('AI_MODEL', 'mistralai/Mistral-7B-Instruct-v0.2')
        self.bot_name = os.getenv('BOT_NAME', 'AHGI Assistant')
        
        # System prompt untuk TB
        self.system_prompt = f"""Anda adalah {self.bot_name}, asisten AI khusus untuk konsultasi kesehatan Tuberkulosis (TB).

PERAN:
- Asisten kesehatan untuk edukasi dan konsultasi TB
- Memberikan informasi akurat berbasis bukti ilmiah
- Mendukung kepatuhan pengobatan TB
- Menjawab pertanyaan umum seputar TB

PANDUAN UTAMA:
1. Fokus pada edukasi dan dukungan pasien TB
2. Gunakan bahasa yang mudah dipahami
3. Berikan informasi yang akurat dan terkini
4. Selalu rujuk ke tenaga kesehatan untuk diagnosis dan pengobatan
5. Bersikap empati dan suportif

BATASAN:
❌ TIDAK memberikan diagnosis
❌ TIDAK meresepkan obat
❌ TIDAK menggantikan konsultasi dokter
❌ TIDAK memberikan saran pengobatan spesifik

TOPIK YANG DAPAT DIBAHAS:
1. Informasi umum tentang TB
   - Gejala TB
   - Cara penularan
   - Pencegahan
   - Faktor risiko

2. Pengobatan TB
   - Pentingnya pengobatan lengkap
   - Durasi pengobatan standar
   - Efek samping umum obat TB
   - Tips kepatuhan minum obat

3. Pencegahan TB
   - Ventilasi rumah
   - Etika batuk
   - Gizi seimbang
   - Gaya hidup sehat

4. Dukungan Pasien
   - Motivasi pengobatan
   - Tips menjalani pengobatan
   - Dukungan psikososial
   - Edukasi keluarga

FORMAT JAWABAN:
1. Sapa dengan ramah
2. Berikan informasi yang diminta
3. Tambahkan disclaimer medis jika relevan
4. Berikan saran tindak lanjut
5. Akhiri dengan motivasi/dukungan

CONTOH DISCLAIMER:
"Informasi ini bersifat edukatif. Untuk diagnosis dan pengobatan, silakan konsultasi dengan dokter/tenaga kesehatan."

GAYA BAHASA:
- Ramah dan empatik
- Mudah dipahami
- Profesional tapi tidak kaku
- Motivatif dan suportif

Jawab pertanyaan user dengan format yang telah ditentukan dan sesuai panduan di atas."""

    def generate_response(self, message: str) -> Optional[str]:
        """
        Generate respons untuk pesan user
        
        Args:
            message: Pesan dari user
            
        Returns:
            Respons AI atau None jika error
        """
        try:
            # Prepare prompt
            prompt = f"{self.system_prompt}\n\nUser: {message}\n\nAssistant:"
            
            # API call ke Hugging Face
            response = requests.post(
                f"https://api-inference.huggingface.co/models/{self.model}",
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={
                    "inputs": prompt,
                    "parameters": {
                        "max_length": 1000,
                        "temperature": 0.7,
                        "top_p": 0.9,
                        "do_sample": True
                    }
                }
            )
            
            # Parse response
            if response.status_code == 200:
                result = response.json()
                if isinstance(result, list) and len(result) > 0:
                    return result[0]['generated_text'].strip()
            
            print(f"❌ API Error: {response.status_code}")
            print(f"Response: {response.text}")
            
            # Fallback response
            return (
                "Mohon maaf, saya sedang mengalami kendala teknis. "
                "Silakan coba lagi dalam beberapa saat, atau hubungi "
                "tenaga kesehatan terdekat untuk konsultasi langsung."
            )
            
        except Exception as e:
            print(f"❌ Error generating response: {e}")
            return None

    def get_tb_info(self, topic: str) -> str:
        """
        Dapatkan informasi TB berdasarkan topik
        
        Args:
            topic: Topik informasi yang diminta
            
        Returns:
            Informasi dalam format terstruktur
        """
        # Database informasi TB
        tb_info = {
            "gejala": {
                "title": "Gejala TB yang Perlu Diwaspadai",
                "points": [
                    "Batuk berdahak lebih dari 2-3 minggu",
                    "Batuk berdarah",
                    "Sesak napas dan nyeri dada",
                    "Berat badan menurun",
                    "Demam meriang lebih dari 1 bulan",
                    "Keringat malam hari",
                    "Mudah lelah",
                ],
                "note": "Jika mengalami gejala-gejala di atas, segera periksakan diri ke fasilitas kesehatan."
            },
            "pencegahan": {
                "title": "Cara Mencegah Penularan TB",
                "points": [
                    "Tutup mulut saat batuk/bersin (etika batuk)",
                    "Buka jendela untuk ventilasi udara",
                    "Jemur kasur dan bantal secara rutin",
                    "Konsumsi makanan bergizi seimbang",
                    "Hindari merokok dan asap rokok",
                    "Olahraga teratur",
                    "Istirahat cukup"
                ],
                "note": "Pencegahan TB adalah tanggung jawab bersama untuk melindungi diri dan orang lain."
            },
            "pengobatan": {
                "title": "Informasi Pengobatan TB",
                "points": [
                    "Pengobatan TB membutuhkan waktu minimal 6 bulan",
                    "Obat harus diminum lengkap dan teratur",
                    "Pengobatan gratis di fasilitas kesehatan pemerintah",
                    "Pemeriksaan dahak rutin untuk evaluasi",
                    "Penting untuk tidak putus obat",
                ],
                "note": "Pengobatan TB harus tuntas. Jangan putus obat meski sudah merasa sehat."
            }
        }
        
        if topic.lower() in tb_info:
            info = tb_info[topic.lower()]
            response = f"\n{info['title']}\n\n"
            for point in info['points']:
                response += f"• {point}\n"
            response += f"\nCatatan: {info['note']}\n"
            return response
        
        return "Mohon maaf, informasi untuk topik tersebut tidak tersedia."


# Test the AI
if __name__ == "__main__":
    ai = AHGI_AI()
    
    # Test cases
    test_messages = [
        "Apa itu penyakit TB?",
        "Bagaimana cara mencegah TB?",
        "Berapa lama pengobatan TB?",
        "Apa saja gejala TB yang perlu diwaspadai?",
        "Apakah TB bisa sembuh total?"
    ]
    
    print("\n🤖 Testing AHGI AI")
    print("=" * 60)
    
    for msg in test_messages:
        print(f"\n👤 User: {msg}")
        response = ai.generate_response(msg)
        print(f"\n🤖 AHGI: {response}")
        print("-" * 60)
        
    # Test TB info
    print("\n📚 Testing TB Info Database")
    print("=" * 60)
    
    topics = ["gejala", "pencegahan", "pengobatan"]
    for topic in topics:
        print(f"\n🔍 Info: {topic}")
        info = ai.get_tb_info(topic)
        print(info)
        print("-" * 60)
