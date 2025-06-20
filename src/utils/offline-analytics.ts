// Utility to handle offline analytics
// This will attempt to send stored analytics events when the user comes back online

interface StoredAnalyticsRequest {
  url: string;
  method: string;
  headers: [string, string][];
  body: string;
  timestamp: number;
}

// Function to open IndexedDB
const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('offline-analytics-db', 1);
    
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      db.createObjectStore('offline-analytics', { autoIncrement: true });
    };
    
    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };
    
    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
};

// Function to get all stored analytics requests
const getStoredRequests = async (): Promise<StoredAnalyticsRequest[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('offline-analytics', 'readonly');
      const store = transaction.objectStore('offline-analytics');
      const requests: StoredAnalyticsRequest[] = [];
      
      const cursorRequest = store.openCursor();
      
      cursorRequest.onsuccess = (event) => {
        const cursor = (event.target as IDBRequest<IDBCursorWithValue | null>).result;
        
        if (cursor) {
          requests.push(cursor.value);
          cursor.continue();
        } else {
          resolve(requests);
        }
      };
      
      cursorRequest.onerror = (event) => {
        reject((event.target as IDBRequest).error);
      };
    });
  } catch (error) {
    console.error('Failed to get stored requests', error);
    return [];
  }
};

// Function to clear all stored analytics requests
const clearStoredRequests = async (): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction('offline-analytics', 'readwrite');
    const store = transaction.objectStore('offline-analytics');
    
    await new Promise<void>((resolve, reject) => {
      const request = store.clear();
      
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = (event) => {
        reject((event.target as IDBRequest).error);
      };
    });
  } catch (error) {
    console.error('Failed to clear stored requests', error);
  }
};

// Function to send all stored analytics requests
export const processOfflineAnalytics = async (): Promise<void> => {
  if (!navigator.onLine) {
    return;
  }
  
  try {
    const storedRequests = await getStoredRequests();
    
    if (storedRequests.length === 0) {
      return;
    }
    
    console.log(`Processing ${storedRequests.length} offline analytics requests`);
    
    // Process each request
    const sendPromises = storedRequests.map(async (requestData) => {
      try {
        const headers = new Headers();
        requestData.headers.forEach(([key, value]) => {
          headers.append(key, value);
        });
        
        const request = new Request(requestData.url, {
          method: requestData.method,
          headers,
          body: requestData.method !== 'GET' ? requestData.body : undefined
        });
        
        await fetch(request);
        return true;
      } catch (error) {
        console.error('Failed to send stored request', error);
        return false;
      }
    });
    
    await Promise.all(sendPromises);
    
    // Clear all stored requests after processing
    await clearStoredRequests();
    
    console.log('Successfully processed offline analytics requests');
  } catch (error) {
    console.error('Error processing offline analytics', error);
  }
};

// Add event listener to process offline analytics when coming back online
if (typeof window !== 'undefined') {
  window.addEventListener('online', processOfflineAnalytics);
} 