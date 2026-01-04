const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  navigate: (page) => ipcRenderer.send('navigate', page),
  getCurrentPage: () => ipcRenderer.invoke('get-current-page'),
  apiCall: (method, endpoint, data = null) => {
    return ipcRenderer.invoke('api-call', { method, endpoint, data });
  }
});

contextBridge.exposeInMainWorld('api', {
  baseURL: process.env.API_URL || 'http://localhost:8000/api'
});
