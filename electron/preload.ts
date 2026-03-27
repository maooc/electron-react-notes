import { contextBridge, ipcRenderer } from 'electron';

export interface ElectronAPI {
  getNotes: () => Promise<unknown[]>;
  saveNotes: (notes: unknown[]) => Promise<boolean>;
  minimizeWindow: () => Promise<void>;
  closeWindow: () => Promise<void>;
}

contextBridge.exposeInMainWorld('electronAPI', {
  getNotes: () => ipcRenderer.invoke('get-notes'),
  saveNotes: (notes: unknown[]) => ipcRenderer.invoke('save-notes', notes),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),
});
