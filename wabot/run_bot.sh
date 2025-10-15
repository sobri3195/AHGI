#!/bin/bash

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║                                                        ║"
echo "║          🏥 AHGI WhatsApp Bot v1.0                    ║"
echo "║          Starting Bot...                               ║"
echo "║                                                        ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python tidak terinstall!"
    echo "📥 Install Python dengan: sudo apt install python3 python3-pip"
    exit 1
fi

echo "✅ Python ditemukan"
echo ""

# Check if requirements are installed
echo "📦 Mengecek dependencies..."
if ! python3 -c "import selenium" &> /dev/null; then
    echo "⚠️  Dependencies belum terinstall"
    echo "📥 Installing dependencies..."
    pip3 install -r requirements.txt
fi

echo "✅ Dependencies ready"
echo ""

# Run the bot
echo "🚀 Menjalankan AHGI WhatsApp Bot..."
echo ""
python3 whatsapp_bot.py

