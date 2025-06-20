import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, logEvent as firebaseLogEvent } from 'firebase/analytics';
import type { Analytics } from 'firebase/analytics';
import { processOfflineAnalytics } from '../utils/offline-analytics';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAmSXeWUwkyYKnL6ufxSDLqX8ZMLEWV3DQ",
  authDomain: "rusman-plat-d.firebaseapp.com",
  projectId: "rusman-plat-d",
  storageBucket: "rusman-plat-d.firebasestorage.app",
  messagingSenderId: "1057817416278",
  appId: "1:1057817416278:web:110af908845d7affb3a1f7",
  measurementId: "G-4K6YNV7N9X"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Analytics instance
let analyticsInstance: Analytics | null = null;

// Initialize Analytics and export it if supported
export const initAnalytics = async (): Promise<Analytics | null> => {
  try {
    const analyticsSupported = await isSupported();
    if (analyticsSupported) {
      analyticsInstance = getAnalytics(app);
      
      // Process any offline analytics when initializing
      await processOfflineAnalytics();
      
      return analyticsInstance;
    }
    return null;
  } catch (error) {
    console.error('Error initializing analytics:', error);
    return null;
  }
};

// Helper function to log events with offline support
export const logEvent = (eventName: string, eventParams: Record<string, unknown> = {}) => {
  if (analyticsInstance) {
    try {
      firebaseLogEvent(analyticsInstance, eventName, eventParams);
    } catch (error) {
      console.error('Error logging event:', error);
    }
  } else {
    console.warn('Analytics not initialized, event not logged:', eventName);
  }
}; 