// This file is used for custom service worker logic
// Most of the functionality is handled by the Vite PWA plugin
// But you can add custom functionality here

self.addEventListener('install', (event) => {
  console.log('Custom service worker installing...');
  // Skip waiting forces the waiting service worker to become the active service worker
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Custom service worker activating...');
  // Claim clients forces the service worker to take control of all clients
  event.waitUntil(clients.claim());
});

// Listen for messages from the client
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Custom fetch handler for analytics when offline
self.addEventListener('fetch', (event) => {
  // Let the browser handle the request normally
  // The Vite PWA plugin handles most of the caching
  
  // You can add custom fetch handling here if needed
  // For example, queuing analytics requests when offline
  if (event.request.url.includes('google-analytics.com/collect') || 
      event.request.url.includes('firebase-analytics')) {
    
    const promiseChain = fetch(event.request.clone())
      .catch(() => {
        // If the request fails (offline), you could store it to send later
        return storeAnalyticsRequest(event.request.clone());
      });
      
    event.waitUntil(promiseChain);
  }
});

// Function to store analytics requests when offline
const storeAnalyticsRequest = async (request) => {
  try {
    // Clone the request to a JSON object we can store
    const requestData = {
      url: request.url,
      method: request.method,
      headers: Array.from(request.headers.entries()),
      body: await request.text(),
      timestamp: Date.now()
    };
    
    // Open the IndexedDB
    const db = await openDB();
    
    // Store the request
    const tx = db.transaction('offline-analytics', 'readwrite');
    await tx.store.add(requestData);
    await tx.done;
    
    console.log('Stored offline analytics request');
  } catch (error) {
    console.error('Failed to store offline request', error);
  }
};

// Function to open IndexedDB
const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('offline-analytics-db', 1);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      db.createObjectStore('offline-analytics', { autoIncrement: true });
    };
    
    request.onsuccess = (event) => {
      resolve(event.target.result);
    };
    
    request.onerror = (event) => {
      reject(event.target.error);
    };
  });
}; 