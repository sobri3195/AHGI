const { app, BrowserWindow, ipcMain, dialog, Notification } = require('electron');
const path = require('path');
const isDev = process.env.NODE_ENV === 'development';

let mainWindow;

// Create main window
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png'),
    title: 'AHGI Desktop - TB Screening',
    backgroundColor: '#ffffff',
    show: false
  });

  // Load app
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Check for updates
    if (!isDev) {
      checkForUpdates();
    }
  });

  // Window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App ready
app.whenReady().then(() => {
  createWindow();
  
  // Show notification on startup
  if (Notification.isSupported()) {
    new Notification({
      title: 'AHGI Desktop',
      body: 'Aplikasi siap digunakan. Mode offline aktif.',
      icon: path.join(__dirname, '../public/icon.png')
    }).show();
  }
  
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers

// File dialog - Select audio file
ipcMain.handle('dialog:openAudioFile', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Audio Files', extensions: ['mp3', 'wav', 'm4a', 'ogg', 'aac'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  
  return result;
});

// File dialog - Select image file
ipcMain.handle('dialog:openImageFile', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'Image Files', extensions: ['jpg', 'jpeg', 'png', 'dcm', 'dicom'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  
  return result;
});

// Show notification
ipcMain.handle('notification:show', async (event, options) => {
  if (Notification.isSupported()) {
    const notification = new Notification({
      title: options.title || 'AHGI Desktop',
      body: options.body || '',
      icon: path.join(__dirname, '../public/icon.png'),
      urgency: options.urgency || 'normal'
    });
    
    notification.show();
    
    if (options.onClick) {
      notification.on('click', () => {
        mainWindow.webContents.send('notification:clicked', options.id);
      });
    }
  }
});

// Get app version
ipcMain.handle('app:getVersion', () => {
  return app.getVersion();
});

// Get app path
ipcMain.handle('app:getPath', (event, name) => {
  return app.getPath(name);
});

// Check internet connection
ipcMain.handle('network:checkConnection', async () => {
  const { net } = require('electron');
  return net.isOnline();
});

// Auto-updater (optional)
function checkForUpdates() {
  // Implement auto-updater logic here
  // Example using electron-updater
  /*
  const { autoUpdater } = require('electron-updater');
  
  autoUpdater.checkForUpdatesAndNotify();
  
  autoUpdater.on('update-available', () => {
    mainWindow.webContents.send('update:available');
  });
  
  autoUpdater.on('update-downloaded', () => {
    mainWindow.webContents.send('update:downloaded');
  });
  */
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  
  dialog.showErrorBox(
    'Error',
    `An error occurred: ${error.message}\n\nPlease restart the application.`
  );
});

// Log app info
console.log('AHGI Desktop');
console.log('Version:', app.getVersion());
console.log('Electron:', process.versions.electron);
console.log('Chrome:', process.versions.chrome);
console.log('Node:', process.versions.node);
console.log('Platform:', process.platform);

