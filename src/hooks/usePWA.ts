import { useState, useEffect } from 'react';

interface PWAStatus {
  isOnline: boolean;
  updateAvailable: boolean;
  registration: ServiceWorkerRegistration | null;
}

export function usePWA(): PWAStatus & { updateServiceWorker: () => Promise<void> } {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [updateAvailable, setUpdateAvailable] = useState<boolean>(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    // Check online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check for service worker updates
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        setRegistration(reg);

        // Check for updates when the page loads
        reg.update().catch((error) => {
          console.error('Service worker update failed:', error);
        });
      });

      // Listen for new service workers
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        // The service worker has switched
        console.log('Service worker controller changed');
      });

      // Listen for update events
      const handleUpdate = (reg: ServiceWorkerRegistration) => {
        const installingWorker = reg.installing;
        
        if (installingWorker) {
          installingWorker.addEventListener('statechange', () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New content is available
              setUpdateAvailable(true);
            }
          });
        }
      };

      // Check if a new service worker is waiting to activate
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg) {
          handleUpdate(reg);
        }
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Function to update the service worker
  const updateServiceWorker = async () => {
    if (!registration) {
      throw new Error('Service worker registration not found');
    }

    if (registration.waiting) {
      // Send a message to the waiting service worker to activate
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      setUpdateAvailable(false);
      
      // Reload the page to ensure the new service worker takes control
      window.location.reload();
    }
  };

  return { isOnline, updateAvailable, registration, updateServiceWorker };
} 