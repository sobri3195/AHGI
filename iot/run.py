"""
AHGI IoT Backend - Easy Runner
Quick start script dengan ASCII art banner
"""

import uvicorn
import sys

def print_banner():
    """Print cool ASCII banner"""
    banner = """
    ╔════════════════════════════════════════════════════════════════╗
    ║                                                                ║
    ║          🏥 AHGI IoT Backend v1.0.0                           ║
    ║          Real-time IoT Device Management                       ║
    ║                                                                ║
    ║          📡 REST API + WebSocket Server                       ║
    ║          🔌 6 Device Types Supported                          ║
    ║          ⚡ Live Monitoring & Alerts                          ║
    ║                                                                ║
    ╚════════════════════════════════════════════════════════════════╝
    
    🚀 Starting server...
    
    📊 Access Points:
       • API: http://localhost:8000
       • Docs: http://localhost:8000/docs
       • WebSocket: ws://localhost:8000/ws
    
    💡 Tips:
       • Use Ctrl+C to stop
       • Check /docs for API documentation
       • Run device_simulator.py for testing
    
    ════════════════════════════════════════════════════════════════
    """
    print(banner)

def main():
    """Main entry point"""
    print_banner()
    
    try:
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info",
            access_log=True
        )
    except KeyboardInterrupt:
        print("\n\n⚠️  Shutting down server...")
        print("✅ Server stopped successfully\n")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ Error starting server: {e}\n")
        sys.exit(1)

if __name__ == "__main__":
    main()

