const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  captureScreen: (options) => ipcRenderer.invoke('capture-screen', options),
  toggleProtection: () => ipcRenderer.invoke('toggle-protection'),
  getProtectionState: () => ipcRenderer.invoke('get-protection-state'),
  setOpacity: (val) => ipcRenderer.invoke('set-opacity', val),
  setAlwaysOnTop: (val) => ipcRenderer.invoke('set-always-on-top', val),
  setIgnoreMouse: (val) => ipcRenderer.invoke('set-ignore-mouse', val),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),
  hideWindow: () => ipcRenderer.invoke('hide-window'),
  getWindowState: () => ipcRenderer.invoke('get-window-state'),
  
  // Listeners from global shortcuts
  onGlobalCapture: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('trigger-global-capture', handler);
    return () => ipcRenderer.removeListener('trigger-global-capture', handler);
  },
  onGlobalToggle: (callback) => {
    const handler = () => callback();
    ipcRenderer.on('trigger-global-toggle', handler);
    return () => ipcRenderer.removeListener('trigger-global-toggle', handler);
  }
});
