"""
AI Service untuk WhatsApp Bot
Menggunakan Hugging Face API untuk generate responses
"""

import os
import json
import requests
from typing import Optional
from dotenv import load_dotenv

# Load environment variables
load_dotenv('config.env')

class AIService:
    """Service untuk generate AI responses"""
    
    def __init__(self):
        """Initialize AI service"""
        self.api_key = os.getenv('HUGGINGFACE_API_KEY', 'hf_demo')
        self.model = os.getenv('AI_MODEL', 'mistralai/Mistral-7B-Instruct-v0.2')
        self.bot_name = os.getenv('BOT_NAME', 'AHGI Assistant')
        
        # System prompt
        self.system_prompt = f"""Anda adalah {self.bot_name}, asisten AI untuk konsultasi kesehatan TB (Tuberkulosis).

TUGAS:
- Memberikan informasi akurat tentang TB
- Menjawab pertanyaan seputar gejala, pengobatan, dan pencegahan TB
- Memberikan saran dan dukungan untuk pasien TB
- Mengedukasi tentang pentingnya kepatuhan minum obat

BATASAN:
- TIDAK memberikan diagnosis
- TIDAK meresepkan obat
- TIDAK menggantikan konsultasi dokter
- Selalu sarankan konsultasi ke dokter/faskes untuk diagnosis dan pengobatan

GAYA KOMUNIKASI:
- Ramah dan empatik
- Gunakan bahasa yang mudah dipahami
- Berikan informasi yang akurat dan evidence-based
- Selalu beri disclaimer medis yang sesuai

Jawab pertanyaan user dengan format:
1. Sapaan ramah
2. Jawaban/informasi
3. Disclaimer medis (jika relevan)
4. Saran tindak lanjut (jika perlu)"""

    def generate_response(self, message: str) -> Optional[str]:
        """
        Generate response untuk message
        
        Args:
            message: Pesan dari user
            
        Returns:
            Response dari AI atau None jika error
        """
        try:
            # Prepare prompt
            prompt = f"{self.system_prompt}\n\nUser: {message}\n\nAssistant:"
            
            # API call
            response = requests.post(
                f"https://api-inference.huggingface.co/models/{self.model}",
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={"inputs": prompt, "parameters": {"max_length": 500}}
            )
            
            # Parse response
            if response.status_code == 200:
                result = response.json()
                if isinstance(result, list) and len(result) > 0:
                    return result[0]['generated_text'].strip()
            
            print(f"❌ API Error: {response.status_code}")
            print(f"Response: {response.text}")
            
            # Fallback response
            return ("Mohon maaf, saya sedang mengalami kendala teknis. "
                   "Silakan coba lagi dalam beberapa saat.")
            
        except Exception as e:
            print(f"❌ Error generating response: {e}")
            return None


# Test the service
if __name__ == "__main__":
    ai = AIService()
    
    # Test cases
    test_messages = [
        "Apa itu TB?",
        "Bagaimana cara mencegah TB?",
        "Berapa lama pengobatan TB?",
        "Apa efek samping obat TB?",
        "Apakah TB bisa sembuh?"
    ]
    
    print("\n🤖 Testing AI Service")
    print("=" * 60)
    
    for msg in test_messages:
        print(f"\n📝 User: {msg}")
        response = ai.generate_response(msg)
        print(f"\n🤖 Bot: {response}")
        print("-" * 60)