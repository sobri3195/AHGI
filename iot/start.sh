#!/bin/bash
# AHGI IoT Backend - Unix Starter
# Quick start script untuk Linux/Mac

echo ""
echo "========================================"
echo "   AHGI IoT Backend Starter"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python 3 is not installed"
    echo "Please install Python 3.8+ first"
    exit 1
fi

echo "[INFO] Python detected: $(python3 --version)"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "[INFO] Creating virtual environment..."
    python3 -m venv venv
    echo "[SUCCESS] Virtual environment created"
    echo ""
fi

# Activate virtual environment
echo "[INFO] Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "[INFO] Installing dependencies..."
pip install -r requirements.txt --quiet
echo "[SUCCESS] Dependencies installed"
echo ""

# Run server
echo "[INFO] Starting AHGI IoT Backend..."
echo ""
python run.py

