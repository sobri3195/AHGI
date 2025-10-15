"""
Configuration settings for AHGI IoT Backend
"""

from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # API Settings
    APP_NAME: str = "AHGI IoT Backend"
    APP_VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    DEBUG: bool = True
    
    # Server Settings
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    RELOAD: bool = True
    
    # CORS Settings
    ALLOWED_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
        "*"  # Remove in production
    ]
    
    # Database Settings (for future use)
    DATABASE_URL: Optional[str] = None
    REDIS_URL: Optional[str] = None
    
    # MQTT Settings (for IoT device communication)
    MQTT_BROKER: str = "localhost"
    MQTT_PORT: int = 1883
    MQTT_USERNAME: Optional[str] = None
    MQTT_PASSWORD: Optional[str] = None
    MQTT_TOPIC_PREFIX: str = "ahgi/iot"
    
    # WebSocket Settings
    WS_HEARTBEAT_INTERVAL: int = 30  # seconds
    WS_TIMEOUT: int = 300  # seconds
    
    # Device Settings
    DEVICE_SYNC_INTERVAL: int = 300  # 5 minutes
    DEVICE_OFFLINE_THRESHOLD: int = 3600  # 1 hour
    BATTERY_LOW_THRESHOLD: int = 20  # percentage
    BATTERY_CRITICAL_THRESHOLD: int = 10  # percentage
    
    # Alert Settings
    MAX_ALERTS_RETENTION: int = 1000  # max alerts to keep in memory
    ALERT_CLEANUP_INTERVAL: int = 86400  # 24 hours
    
    # Security Settings
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Logging
    LOG_LEVEL: str = "INFO"
    LOG_FILE: str = "iot_backend.log"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

# Initialize settings
settings = Settings()

