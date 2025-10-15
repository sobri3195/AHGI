"""
Local Storage Manager untuk WhatsApp Bot
Menyimpan session, chat history, dan data lainnya
"""

import os
import json
from datetime import datetime
from typing import Dict, List, Optional
from pathlib import Path


class LocalStorage:
    """Manages local storage for the WhatsApp bot"""
    
    def __init__(self, storage_dir: str = "./storage"):
        """
        Initialize storage
        
        Args:
            storage_dir: Directory untuk menyimpan data
        """
        self.storage_dir = Path(storage_dir)
        self.storage_dir.mkdir(parents=True, exist_ok=True)
        
        # File paths
        self.session_file = self.storage_dir / "session.json"
        self.chat_history_file = self.storage_dir / "chat_history.json"
        self.contacts_file = self.storage_dir / "contacts.json"
        
        # Initialize storage files
        self._init_storage()
    
    def _init_storage(self):
        """Initialize storage files if they don't exist"""
        if not self.session_file.exists():
            self._save_json(self.session_file, {})
        
        if not self.chat_history_file.exists():
            self._save_json(self.chat_history_file, {})
        
        if not self.contacts_file.exists():
            self._save_json(self.contacts_file, {})
    
    def _load_json(self, file_path: Path) -> Dict:
        """Load JSON file"""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"⚠️ Error loading {file_path}: {e}")
            return {}
    
    def _save_json(self, file_path: Path, data: Dict):
        """Save data to JSON file"""
        try:
            with open(file_path, 'w', encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
        except Exception as e:
            print(f"⚠️ Error saving {file_path}: {e}")
    
    def save_session(self, session_data: Dict):
        """Save WhatsApp session data"""
        self._save_json(self.session_file, session_data)
    
    def load_session(self) -> Dict:
        """Load WhatsApp session data"""
        return self._load_json(self.session_file)
    
    def save_chat_history(self, contact: str, messages: List[Dict]):
        """
        Save chat history for a contact
        
        Args:
            contact: Contact number/name
            messages: List of message dictionaries
        """
        history = self._load_json(self.chat_history_file)
        history[contact] = messages
        self._save_json(self.chat_history_file, history)
    
    def load_chat_history(self, contact: str) -> List[Dict]:
        """
        Load chat history for a contact
        
        Args:
            contact: Contact number/name
            
        Returns:
            List of message dictionaries
        """
        history = self._load_json(self.chat_history_file)
        return history.get(contact, [])
    
    def add_message(self, contact: str, message: str, is_bot: bool = False):
        """
        Add new message to chat history
        
        Args:
            contact: Contact number/name
            message: Message content
            is_bot: True if message is from bot
        """
        history = self._load_json(self.chat_history_file)
        
        if contact not in history:
            history[contact] = []
        
        history[contact].append({
            'timestamp': datetime.now().isoformat(),
            'message': message,
            'is_bot': is_bot
        })
        
        self._save_json(self.chat_history_file, history)
    
    def save_contact(self, number: str, name: str, info: Dict = None):
        """Save contact information"""
        contacts = self._load_json(self.contacts_file)
        
        contacts[number] = {
            'name': name,
            'info': info or {},
            'last_updated': datetime.now().isoformat()
        }
        
        self._save_json(self.contacts_file, contacts)
    
    def get_contact(self, number: str) -> Optional[Dict]:
        """Get contact information"""
        contacts = self._load_json(self.contacts_file)
        return contacts.get(number)
    
    def get_all_contacts(self) -> Dict:
        """Get all contacts"""
        return self._load_json(self.contacts_file)
    
    def clear_chat_history(self, contact: str = None):
        """
        Clear chat history
        
        Args:
            contact: If provided, only clear history for this contact
        """
        if contact:
            history = self._load_json(self.chat_history_file)
            if contact in history:
                del history[contact]
                self._save_json(self.chat_history_file, history)
        else:
            self._save_json(self.chat_history_file, {})
    
    def clear_session(self):
        """Clear session data"""
        self._save_json(self.session_file, {})
    
    def clear_all(self):
        """Clear all stored data"""
        self.clear_session()
        self.clear_chat_history()
        self._save_json(self.contacts_file, {})
