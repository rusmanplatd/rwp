import { usePWA } from "../../hooks/usePWA";
import { WifiOff, RefreshCw } from "lucide-react";

export function PWAStatus() {
  const { isOnline, updateAvailable, updateServiceWorker } = usePWA();

  if (!isOnline) {
    return (
      <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-md bg-yellow-100 px-3 py-2 text-sm text-yellow-800 shadow-md dark:bg-yellow-900 dark:text-yellow-200">
        <WifiOff size={16} />
        <span>You are offline</span>
      </div>
    );
  }

  if (updateAvailable) {
    return (
      <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-md bg-blue-100 px-3 py-2 text-sm text-blue-800 shadow-md dark:bg-blue-900 dark:text-blue-200">
        <RefreshCw size={16} />
        <span>Update available</span>
        <button
          onClick={() => updateServiceWorker()}
          className="ml-2 rounded-md bg-blue-500 px-2 py-1 text-xs text-white hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600"
        >
          Refresh
        </button>
      </div>
    );
  }

  return null;
} 