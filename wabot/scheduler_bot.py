"""
AHGI WhatsApp Bot with Scheduler
Bot dengan fitur pengingat obat otomatis
"""

import schedule
import time
from datetime import datetime
from whatsapp_bot import AHGIWhatsAppBot
from ai_service import AHGIAIService
import threading

class AHGIScheduledBot(AHGIWhatsAppBot):
    def __init__(self):
        super().__init__()
        self.ai_service = AHGIAIService()
        self.patient_contacts = {}  # Format: {"contact_name": {"medication": "name", "times": ["08:00", "20:00"]}}
        
    def add_patient_schedule(self, contact_name: str, medication: str, times: list):
        """Tambah jadwal reminder untuk pasien"""
        self.patient_contacts[contact_name] = {
            "medication": medication,
            "times": times
        }
        print(f"✅ Jadwal ditambahkan untuk {contact_name}: {medication} pada {times}")
    
    def send_medication_reminder(self, contact_name: str, medication: str):
        """Kirim pengingat obat"""
        try:
            message = self.ai_service.get_medication_reminder(medication)
            if self.send_message(contact_name, message):
                print(f"✅ Reminder terkirim ke {contact_name} - {datetime.now().strftime('%H:%M:%S')}")
            else:
                print(f"❌ Gagal kirim reminder ke {contact_name}")
        except Exception as e:
            print(f"❌ Error sending reminder: {e}")
    
    def send_daily_tips(self, contact_name: str):
        """Kirim tips kesehatan harian"""
        try:
            tips = self.ai_service.get_health_tips()
            if self.send_message(contact_name, tips):
                print(f"✅ Daily tips terkirim ke {contact_name}")
            else:
                print(f"❌ Gagal kirim tips ke {contact_name}")
        except Exception as e:
            print(f"❌ Error sending tips: {e}")
    
    def setup_schedules(self):
        """Setup semua schedule"""
        print("\n📅 Setting up schedules...")
        
        # Schedule untuk setiap pasien
        for contact, data in self.patient_contacts.items():
            medication = data["medication"]
            for reminder_time in data["times"]:
                schedule.every().day.at(reminder_time).do(
                    self.send_medication_reminder,
                    contact_name=contact,
                    medication=medication
                )
                print(f"   ⏰ {contact}: {medication} at {reminder_time}")
        
        # Schedule daily tips (setiap pagi jam 07:00)
        for contact in self.patient_contacts.keys():
            schedule.every().day.at("07:00").do(
                self.send_daily_tips,
                contact_name=contact
            )
        
        print("✅ All schedules set!\n")
    
    def run_scheduler(self):
        """Run scheduler di background thread"""
        while True:
            schedule.run_pending()
            time.sleep(30)  # Check setiap 30 detik
    
    def run_with_scheduler(self):
        """Jalankan bot dengan scheduler"""
        print("\n" + "="*60)
        print("🤖 AHGI WhatsApp Bot with Scheduler Starting...")
        print("="*60 + "\n")
        
        try:
            # Setup driver dan login
            self.setup_driver()
            if not self.open_whatsapp_web():
                print("❌ Gagal login ke WhatsApp Web")
                return
            
            # Setup patient schedules
            print("\n📋 Setup Patient Schedules:")
            print("="*60)
            
            while True:
                print("\n1. Tambah jadwal pasien")
                print("2. Mulai bot")
                print("3. Exit")
                
                choice = input("\nPilihan: ").strip()
                
                if choice == "1":
                    contact = input("Nama kontak pasien: ").strip()
                    medication = input("Nama obat: ").strip()
                    times_input = input("Waktu reminder (pisah dengan koma, format HH:MM): ").strip()
                    times = [t.strip() for t in times_input.split(",")]
                    
                    self.add_patient_schedule(contact, medication, times)
                    
                elif choice == "2":
                    if not self.patient_contacts:
                        print("⚠️  Belum ada jadwal pasien!")
                        continue
                    
                    # Setup schedules
                    self.setup_schedules()
                    
                    # Start scheduler thread
                    scheduler_thread = threading.Thread(target=self.run_scheduler, daemon=True)
                    scheduler_thread.start()
                    print("✅ Scheduler started!")
                    
                    # Send welcome messages
                    for contact in self.patient_contacts.keys():
                        self.send_welcome_message(contact)
                    
                    print("\n" + "="*60)
                    print("✅ Bot Aktif dengan Scheduler!")
                    print("="*60)
                    print("\n💡 Features:")
                    print("   - Auto reply pesan masuk")
                    print("   - Auto reminder obat sesuai jadwal")
                    print("   - Daily health tips (07:00)")
                    print("\n⚠️  Tekan Ctrl+C untuk stop\n")
                    
                    # Main loop - monitoring messages
                    while True:
                        try:
                            messages = self.get_unread_messages()
                            for msg in messages:
                                self.process_message(msg['contact'], msg['message'])
                            time.sleep(5)
                        except KeyboardInterrupt:
                            print("\n\n⚠️  Bot dihentikan oleh user")
                            break
                        except Exception as e:
                            print(f"⚠️  Error: {e}")
                            time.sleep(5)
                    break
                    
                elif choice == "3":
                    print("\n👋 Bye!")
                    break
                else:
                    print("❌ Pilihan tidak valid!")
            
        except Exception as e:
            print(f"❌ Fatal Error: {e}")
        finally:
            if self.driver:
                print("\n🔄 Menutup browser...")
                self.driver.quit()
                print("✅ Bot stopped\n")

# Quick setup untuk testing
def quick_setup():
    """Setup cepat dengan contoh data"""
    print("""
    ╔════════════════════════════════════════════════════════╗
    ║                                                        ║
    ║          🏥 AHGI Scheduled Bot v1.0                   ║
    ║          Quick Setup Mode                              ║
    ║                                                        ║
    ╚════════════════════════════════════════════════════════╝
    """)
    
    bot = AHGIScheduledBot()
    
    print("\n📋 Contoh Setup:")
    print("="*60)
    
    # Example data
    contact = input("\nMasukkan nama kontak untuk testing: ").strip()
    
    if contact:
        # Add example schedule
        bot.add_patient_schedule(
            contact_name=contact,
            medication="Isoniazid (INH) 300mg + Rifampicin (RIF) 600mg",
            times=["08:00", "20:00"]  # Pagi dan malam
        )
        
        print("\n✅ Example schedule ditambahkan!")
        print(f"   Reminder: 08:00 & 20:00 setiap hari")
        print(f"   Daily tips: 07:00 setiap hari")
        
        input("\nTekan Enter untuk memulai bot...")
        
        # Setup dan jalankan
        bot.setup_driver()
        if bot.open_whatsapp_web():
            bot.setup_schedules()
            
            # Start scheduler
            scheduler_thread = threading.Thread(target=bot.run_scheduler, daemon=True)
            scheduler_thread.start()
            
            # Send welcome
            bot.send_welcome_message(contact)
            
            print("\n✅ Bot running dengan scheduler!\n")
            
            # Main loop
            try:
                while True:
                    messages = bot.get_unread_messages()
                    for msg in messages:
                        bot.process_message(msg['contact'], msg['message'])
                    time.sleep(5)
            except KeyboardInterrupt:
                print("\n\n⚠️  Bot stopped")
        
        if bot.driver:
            bot.driver.quit()
    else:
        print("❌ Kontak tidak diisi!")

if __name__ == "__main__":
    import sys
    
    print("Mode:")
    print("1. Manual Setup (tambah banyak pasien)")
    print("2. Quick Setup (testing dengan 1 kontak)")
    
    choice = input("\nPilihan (1/2): ").strip()
    
    if choice == "1":
        bot = AHGIScheduledBot()
        bot.run_with_scheduler()
    elif choice == "2":
        quick_setup()
    else:
        print("❌ Pilihan tidak valid!")

