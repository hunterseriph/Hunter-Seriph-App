// Gives the app page a safe way to ask the PC wrapper to update itself.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('hsDesktop', {
  canUpdate: () => ipcRenderer.invoke('update:can'),
  install: (url) => ipcRenderer.invoke('update:install', url),
  update: (build) => ipcRenderer.invoke('update:files', build), // just the files that changed
  onProgress: (cb) => ipcRenderer.on('update:progress', (e, p) => cb(p)),
  twitchStatus: () => ipcRenderer.invoke('twitch:status'), // update 275: Twitch sign-in inside the app
  twitchSignIn: () => ipcRenderer.invoke('twitch:signin')
});
