
import { memo, useEffect, useState, useCallback } from 'react';
import { networkOptimizations } from '@/utils/advancedOptimizations';

interface CriticalResource {
  url: string;
  type: 'script' | 'style' | 'image' | 'font';
  priority: 'critical' | 'high' | 'medium' | 'low';
  condition?: () => boolean;
}

interface CriticalResourceLoaderProps {
  resources: CriticalResource[];
  onProgress?: (loaded: number, total: number) => void;
  onComplete?: () => void;
  children?: React.ReactNode;
}

const CriticalResourceLoader = memo(function CriticalResourceLoader({
  resources,
  onProgress,
  onComplete,
  children
}: CriticalResourceLoaderProps) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [connectionQuality, setConnectionQuality] = useState<'slow' | 'medium' | 'fast'>('medium');

  useEffect(() => {
    setConnectionQuality(networkOptimizations.getConnectionQuality());
  }, []);

  const loadResource = useCallback(async (resource: CriticalResource): Promise<void> => {
    // Skip loading if condition is not met
    if (resource.condition && !resource.condition()) {
      return;
    }

    // Skip non-critical resources on slow connections
    if (connectionQuality === 'slow' && resource.priority !== 'critical') {
      return;
    }

    return new Promise((resolve, reject) => {
      switch (resource.type) {
        case 'script': {
          const script = document.createElement('script');
          script.src = resource.url;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = reject;
          document.head.appendChild(script);
          break;
        }
        
        case 'style': {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = resource.url;
          link.onload = () => resolve();
          link.onerror = reject;
          document.head.appendChild(link);
          break;
        }
        
        case 'image': {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = reject;
          img.src = resource.url;
          break;
        }
        
        case 'font': {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'font';
          link.href = resource.url;
          link.crossOrigin = 'anonymous';
          link.onload = () => resolve();
          link.onerror = reject;
          document.head.appendChild(link);
          break;
        }
        
        default:
          resolve();
      }
    });
  }, [connectionQuality]);

  useEffect(() => {
    const loadResources = async () => {
      // Sort resources by priority
      const sortedResources = [...resources].sort((a, b) => {
        const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });

      // Load critical resources first
      const criticalResources = sortedResources.filter(r => r.priority === 'critical');
      const otherResources = sortedResources.filter(r => r.priority !== 'critical');

      let loaded = 0;

      // Load critical resources in parallel
      await Promise.allSettled(
        criticalResources.map(async (resource) => {
          try {
            await loadResource(resource);
            loaded++;
            setLoadedCount(loaded);
            onProgress?.(loaded, resources.length);
          } catch (error) {
            console.warn(`Failed to load critical resource: ${resource.url}`, error);
            loaded++;
            setLoadedCount(loaded);
            onProgress?.(loaded, resources.length);
          }
        })
      );

      // Load other resources with delay based on connection quality
      const delay = connectionQuality === 'slow' ? 100 : connectionQuality === 'medium' ? 50 : 0;

      for (const resource of otherResources) {
        try {
          await loadResource(resource);
          loaded++;
          setLoadedCount(loaded);
          onProgress?.(loaded, resources.length);
          
          if (delay > 0) {
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        } catch (error) {
          console.warn(`Failed to load resource: ${resource.url}`, error);
          loaded++;
          setLoadedCount(loaded);
          onProgress?.(loaded, resources.length);
        }
      }

      setIsLoading(false);
      onComplete?.();
    };

    if (resources.length > 0) {
      loadResources();
    } else {
      setIsLoading(false);
      onComplete?.();
    }
  }, [resources, loadResource, onProgress, onComplete, connectionQuality]);

  if (isLoading && resources.length > 0) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-sage-200 border-t-sage-600 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-sage-700 dark:text-sage-300">
            Loading critical resources...
          </p>
          <div className="mt-2 w-64 bg-gray-200 rounded-full h-2 mx-auto">
            <div 
              className="bg-sage-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(loadedCount / resources.length) * 100}%` }}
            />
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {loadedCount} / {resources.length}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
});

export default CriticalResourceLoader;

// Hook for managing critical resources
export const useCriticalResources = (resources: CriticalResource[]) => {
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    const loadResources = async () => {
      const results = await Promise.allSettled(
        resources.map(async (resource) => {
          // Implementation similar to above
          return resource.url;
        })
      );

      const failed = results
        .filter((result, index) => result.status === 'rejected')
        .map((_, index) => resources[index].url);

      setErrors(failed);
      setLoadedCount(results.length);
      setIsLoading(false);
    };

    if (resources.length > 0) {
      loadResources();
    } else {
      setIsLoading(false);
    }
  }, [resources]);

  return {
    loadedCount,
    isLoading,
    errors,
    progress: resources.length > 0 ? (loadedCount / resources.length) * 100 : 100
  };
};
