/**
 * Browser Service - Prepared for Backend Integration
 * 
 * This service handles all browser-related data.
 * When implementing the backend, ensure these endpoints match your controller routes.
 */

import axios from 'axios';

// Base API configuration
const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Change this to your backend URL
  timeout: 5000,
});

export interface BrowserHistory {
  id: string;
  title: string;
  url: string;
  timestamp: string;
  favicon?: string;
}

export interface DownloadItem {
  id: string;
  name: string;
  size: string;
  progress: number;
  status: 'downloading' | 'finished' | 'paused' | 'error';
  type: string;
}

/**
 * HISTORY API
 * GET /history - Fetch all browser history
 * POST /history - Add a new history entry
 * DELETE /history/:id - Remove a history entry
 */
export const historyService = {
  getHistory: async (): Promise<BrowserHistory[]> => {
    // COMMENT: Placeholder for Backend GET /history
    // try {
    //   const response = await api.get('/history');
    //   return response.data;
    // } catch (error) {
    //   console.error("Failed to fetch history", error);
    //   return [];
    // }
    
    // Mock data for development
    return [
      { id: '1', title: 'Google Search - Figma UI Design', url: 'https://google.com/figma', timestamp: '10:30 AM' },
      { id: '2', title: 'My Repositories - GitHub', url: 'https://github.com/prowser', timestamp: '10:15 AM' },
    ];
  },

  deleteEntry: async (id: string) => {
    // COMMENT: Placeholder for Backend DELETE /history/:id
    console.log(`Deleting history entry: ${id}`);
    // await api.delete(`/history/${id}`);
  }
};

/**
 * DOWNLOADS API
 * GET /downloads - Fetch all downloads
 * POST /downloads/cancel/:id - Cancel an active download
 */
export const downloadService = {
  getDownloads: async (): Promise<DownloadItem[]> => {
    // COMMENT: Placeholder for Backend GET /downloads
    return [
      { id: '1', name: 'Nexus_Launch_Event.mp4', size: '1.2 GB', progress: 78, status: 'downloading', type: 'MP4' },
      { id: '2', name: 'User_Guide_v3.pdf', size: '15.4 MB', progress: 100, status: 'finished', type: 'PDF' },
    ];
  }
};

/**
 * SETTINGS API
 * GET /settings - Fetch app settings
 * PATCH /settings - Update settings
 */
export const settingsService = {
  getSettings: async () => {
    // COMMENT: Placeholder for Backend GET /settings
    return {
      theme: 'dark',
      privacyMode: true,
      searchEngine: 'google'
    };
  }
};
