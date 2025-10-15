const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // Dialog APIs
  dialog: {
    openAudioFile: () => ipcRenderer.invoke('dialog:openAudioFile'),
    openImageFile: () => ipcRenderer.invoke('dialog:openImageFile')
  },
  
  // Notification APIs
  notification: {
    show: (options) => ipcRenderer.invoke('notification:show', options),
    onClicked: (callback) => {
      ipcRenderer.on('notification:clicked', (event, id) => callback(id));
    }
  },
  
  // App APIs
  app: {
    getVersion: () => ipcRenderer.invoke('app:getVersion'),
    getPath: (name) => ipcRenderer.invoke('app:getPath', name)
  },
  
  // Network APIs
  network: {
    checkConnection: () => ipcRenderer.invoke('network:checkConnection')
  },
  
  // Update APIs
  update: {
    onAvailable: (callback) => {
      ipcRenderer.on('update:available', callback);
    },
    onDownloaded: (callback) => {
      ipcRenderer.on('update:downloaded', callback);
    }
  },
  
  // Platform info
  platform: process.platform,
  isElectron: true
});

// Log preload script loaded
console.log('AHGI Desktop - Preload script loaded');

