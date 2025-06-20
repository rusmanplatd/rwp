import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './lib/i18n'
import { initAnalytics } from './lib/firebase'
import { processOfflineAnalytics } from './utils/offline-analytics'

// Initialize Firebase Analytics
initAnalytics()
  .then(analytics => {
    if (analytics) {
      console.log('Firebase Analytics initialized successfully');
    }
  })
  .catch(error => {
    console.error('Failed to initialize Firebase Analytics:', error);
  });

// Handle offline/online events for analytics
window.addEventListener('online', () => {
  console.log('App is back online');
  processOfflineAnalytics().catch(error => {
    console.error('Failed to process offline analytics:', error);
  });
});

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker registered with scope:', registration.scope);
      })
      .catch(error => {
        console.error('Service Worker registration failed:', error);
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
