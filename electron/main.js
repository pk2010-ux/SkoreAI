const { app, BrowserWindow, ipcMain, desktopCapturer, screen, globalShortcut, dialog } = require('electron');
const path = require('path');

let mainWindow = null;
let isProtected = true; // Stealth mode (Content Protection) enabled by default
let isAlwaysOnTop = true;
let windowOpacity = 0.95;

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;

  mainWindow = new BrowserWindow({
    title: 'SkoreAI',
    icon: path.join(__dirname, '../assets/icon.png'),
    width: 440,
    height: 680,
    x: Math.max(0, screenWidth - 470),
    y: Math.max(0, Math.floor((screenHeight - 680) / 2)),
    frame: false,
    transparent: true,
    alwaysOnTop: isAlwaysOnTop,
    hasShadow: true,
    resizable: true,
    minWidth: 340,
    minHeight: 480,
    maxWidth: 800,
    maxHeight: 1000,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      backgroundThrottling: false,
    },
  });

  // Enable content protection (Invisible to Screen Share/Recording like Zoom/Teams/OBS)
  try {
    mainWindow.setContentProtection(isProtected);
  } catch (err) {
    console.error('Failed to set content protection:', err);
  }

  // Set initial opacity
  mainWindow.setOpacity(windowOpacity);

  // Load URL or local build
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
  if (isDev && process.env.ELECTRON_START_URL) {
    mainWindow.loadURL(process.env.ELECTRON_START_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  registerShortcuts();
}

function registerShortcuts() {
  // Shortcut: Ctrl+Alt+S / Cmd+Alt+S -> Toggle Show/Hide
  globalShortcut.register('CommandOrControl+Alt+S', () => {
    if (!mainWindow) return;
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
    mainWindow.webContents.send('trigger-global-toggle');
  });

  // Shortcut: Ctrl+Alt+C / Cmd+Alt+C -> Quick Snap & Ask
  globalShortcut.register('CommandOrControl+Alt+C', () => {
    if (!mainWindow) return;
    if (!mainWindow.isVisible()) {
      mainWindow.show();
    }
    mainWindow.focus();
    mainWindow.webContents.send('trigger-global-capture');
  });

  // Shortcut: Ctrl+Alt+H / Cmd+Alt+H -> Panic Boss Key (Instantly hide)
  globalShortcut.register('CommandOrControl+Alt+H', () => {
    if (mainWindow && mainWindow.isVisible()) {
      mainWindow.hide();
    }
  });
}

// IPC Handlers
ipcMain.handle('capture-screen', async (event, options = {}) => {
  if (!mainWindow) return null;

  try {
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.size;
    const scaleFactor = primaryDisplay.scaleFactor || 1;

    // Temporarily hide window if we want a pristine screenshot without self-capture,
    // though setContentProtection(true) already hides it from OS capture
    const wasVisible = mainWindow.isVisible();
    mainWindow.hide();
    await new Promise((r) => setTimeout(r, 60)); // allow OS compositor to refresh

    const sources = await desktopCapturer.getSources({
      types: ['screen'],
      thumbnailSize: {
        width: Math.floor(width * scaleFactor),
        height: Math.floor(height * scaleFactor),
      },
    });

    if (wasVisible) {
      mainWindow.show();
      mainWindow.focus();
    }

    if (!sources || sources.length === 0) {
      throw new Error('No display found for capture');
    }

    const primarySource = sources[0];
    const dataUrl = primarySource.thumbnail.toDataURL();

    return {
      success: true,
      image: dataUrl,
      width: Math.floor(width * scaleFactor),
      height: Math.floor(height * scaleFactor),
      timestamp: Date.now(),
    };
  } catch (err) {
    if (mainWindow && !mainWindow.isVisible()) {
      mainWindow.show();
    }
    console.error('Screen capture error:', err);
    return { success: false, error: err.message };
  }
});

ipcMain.handle('toggle-protection', () => {
  if (!mainWindow) return isProtected;
  isProtected = !isProtected;
  mainWindow.setContentProtection(isProtected);
  return isProtected;
});

ipcMain.handle('get-protection-state', () => {
  return isProtected;
});

ipcMain.handle('set-opacity', (event, val) => {
  if (!mainWindow) return;
  const clamped = Math.max(0.15, Math.min(1.0, Number(val) || 0.95));
  windowOpacity = clamped;
  mainWindow.setOpacity(clamped);
  return windowOpacity;
});

ipcMain.handle('set-always-on-top', (event, val) => {
  if (!mainWindow) return;
  isAlwaysOnTop = Boolean(val);
  mainWindow.setAlwaysOnTop(isAlwaysOnTop, isAlwaysOnTop ? 'screen-saver' : 'normal');
  return isAlwaysOnTop;
});

ipcMain.handle('set-ignore-mouse', (event, ignore) => {
  if (!mainWindow) return;
  mainWindow.setIgnoreMouseEvents(Boolean(ignore), { forward: true });
});

ipcMain.handle('minimize-window', () => {
  if (mainWindow) mainWindow.minimize();
});

ipcMain.handle('maximize-window', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) {
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.handle('close-window', () => {
  if (mainWindow) mainWindow.close();
});

ipcMain.handle('hide-window', () => {
  if (mainWindow) mainWindow.hide();
});

ipcMain.handle('get-window-state', () => {
  return {
    isProtected,
    isAlwaysOnTop,
    opacity: windowOpacity,
  };
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
