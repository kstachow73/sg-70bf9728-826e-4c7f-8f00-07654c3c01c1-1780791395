import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

interface OfflineManagerProps {
  onRetry?: () => void;
}

export default function OfflineManager({ onRetry }: OfflineManagerProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [pendingSync, setPendingSync] = useState(false);

  const syncOfflineData = useCallback(async () => {
    try {
      // Sync analytics data
      if (typeof window !== 'undefined') {
        const { customAnalytics } = await import('@/services/customAnalytics');
        await customAnalytics.syncOfflineData();
      }

      // Sync form submissions
      await syncFormSubmissions();
      
      // Sync other offline data
      await syncOtherData();
      
      setPendingSync(false);
    } catch (error) {
      console.error('Failed to sync offline data:', error);
      setPendingSync(false);
    }
  }, []);

  useEffect(() => {
    // Check initial online status
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      setPendingSync(true);
      
      // Auto-hide notification after 3 seconds
      setTimeout(() => setShowNotification(false), 3000);
      
      // Sync offline data
      syncOfflineData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
      
      // Auto-hide notification after 5 seconds
      setTimeout(() => setShowNotification(false), 5000);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [syncOfflineData]);

  const syncFormSubmissions = async () => {
    const pendingForms = JSON.parse(localStorage.getItem('pending_form_submissions') || '[]');
    
    for (const form of pendingForms) {
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
      } catch (error) {
        console.log('Form submission will retry later');
        break; // Stop trying if still offline
      }
    }
    
    if (pendingForms.length > 0) {
      localStorage.removeItem('pending_form_submissions');
    }
  };

  const syncOtherData = async () => {
    // Sync any other offline data here
    const pendingData = JSON.parse(localStorage.getItem('pending_data') || '[]');
    
    for (const data of pendingData) {
      try {
        await fetch(data.endpoint, {
          method: data.method,
          headers: data.headers,
          body: data.body
        });
      } catch (error) {
        console.log('Data sync will retry later');
        break;
      }
    }
    
    if (pendingData.length > 0) {
      localStorage.removeItem('pending_data');
    }
  };

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <>
      {/* Connection Status Indicator */}
      <div className="fixed top-4 left-4 z-50">
        <motion.div
          className={`flex items-center px-3 py-2 rounded-full text-sm font-medium ${
            isOnline 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOnline ? (
            <Wifi className="w-4 h-4 mr-2" />
          ) : (
            <WifiOff className="w-4 h-4 mr-2" />
          )}
          {isOnline ? 'Online' : 'Offline'}
          
          {pendingSync && (
            <RefreshCw className="w-4 h-4 ml-2 animate-spin" />
          )}
        </motion.div>
      </div>

      {/* Offline/Online Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`px-6 py-4 rounded-lg shadow-lg border ${
              isOnline 
                ? 'bg-green-50 border-green-200 text-green-800' 
                : 'bg-yellow-50 border-yellow-200 text-yellow-800'
            }`}>
              <div className="flex items-center">
                {isOnline ? (
                  <CheckCircle className="w-5 h-5 mr-3" />
                ) : (
                  <AlertCircle className="w-5 h-5 mr-3" />
                )}
                <div>
                  <p className="font-medium">
                    {isOnline ? 'Back Online!' : 'You\'re Offline'}
                  </p>
                  <p className="text-sm mt-1">
                    {isOnline 
                      ? 'Syncing your data...' 
                      : 'Some features may be limited. Your data will sync when you\'re back online.'
                    }
                  </p>
                </div>
                {!isOnline && (
                  <button
                    onClick={handleRetry}
                    className="ml-4 px-3 py-1 bg-yellow-200 text-yellow-800 rounded text-sm hover:bg-yellow-300 transition-colors"
                  >
                    Retry
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offline Mode Banner */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 bg-yellow-500 text-white p-4 z-40"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto flex items-center justify-between">
              <div className="flex items-center">
                <WifiOff className="w-5 h-5 mr-3" />
                <div>
                  <p className="font-medium">Offline Mode</p>
                  <p className="text-sm opacity-90">
                    You can still browse cached content. Forms will be saved and submitted when you're back online.
                  </p>
                </div>
              </div>
              <button
                onClick={handleRetry}
                className="px-4 py-2 bg-white text-yellow-600 rounded font-medium hover:bg-gray-100 transition-colors"
              >
                Try Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Hook for offline functionality
export const useOfflineManager = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [hasPendingData, setHasPendingData] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check for pending data
    const checkPendingData = () => {
      const pendingForms = localStorage.getItem('pending_form_submissions');
      const pendingAnalytics = localStorage.getItem('pending_analytics_events');
      const pendingData = localStorage.getItem('pending_data');
      
      setHasPendingData(!!(pendingForms || pendingAnalytics || pendingData));
    };

    checkPendingData();
    const interval = setInterval(checkPendingData, 5000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, []);

  const storeForOfflineSync = (endpoint: string, method: string, data: any) => {
    if (typeof window === 'undefined') return;

    const pendingData = JSON.parse(localStorage.getItem('pending_data') || '[]');
    pendingData.push({
      endpoint,
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      timestamp: Date.now()
    });
    localStorage.setItem('pending_data', JSON.stringify(pendingData));
  };

  const storeFormSubmission = (formData: any) => {
    if (typeof window === 'undefined') return;

    const pendingForms = JSON.parse(localStorage.getItem('pending_form_submissions') || '[]');
    pendingForms.push({
      ...formData,
      timestamp: Date.now()
    });
    localStorage.setItem('pending_form_submissions', JSON.stringify(pendingForms));
  };

  return {
    isOnline,
    hasPendingData,
    storeForOfflineSync,
    storeFormSubmission
  };
};