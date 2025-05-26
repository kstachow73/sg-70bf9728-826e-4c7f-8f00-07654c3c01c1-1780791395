
/**
 * Advanced optimization utilities for maximum performance
 */

// Advanced caching strategies
export const cacheStrategies = {
  // Cache with stale-while-revalidate pattern
  staleWhileRevalidate: <T>(
    key: string,
    fetcher: () => Promise<T>,
    maxAge: number = 5 * 60 * 1000 // 5 minutes
  ) => {
    const cache = new Map<string, { data: T; timestamp: number; promise?: Promise<T> }>();
    
    return async (): Promise<T> => {
      const cached = cache.get(key);
      const now = Date.now();
      
      // Return cached data if available and not too old
      if (cached && now - cached.timestamp < maxAge) {
        return cached.data;
      }
      
      // If we have stale data, return it while fetching fresh data
      if (cached && !cached.promise) {
        cached.promise = fetcher().then(data => {
          cache.set(key, { data, timestamp: now });
          return data;
        }).catch(() => cached.data); // Fallback to stale data on error
        
        // Return stale data immediately
        return cached.data;
      }
      
      // No cached data, fetch fresh
      if (!cached?.promise) {
        const promise = fetcher();
        cache.set(key, { data: cached?.data as T, timestamp: 0, promise });
        
        const data = await promise;
        cache.set(key, { data, timestamp: now });
        return data;
      }
      
      return cached.promise;
    };
  },

  // LRU Cache implementation
  createLRUCache: <K, V>(maxSize: number = 100) => {
    const cache = new Map<K, V>();
    
    return {
      get: (key: K): V | undefined => {
        if (cache.has(key)) {
          const value = cache.get(key)!;
          cache.delete(key);
          cache.set(key, value);
          return value;
        }
        return undefined;
      },
      
      set: (key: K, value: V): void => {
        if (cache.has(key)) {
          cache.delete(key);
        } else if (cache.size >= maxSize) {
          const firstKey = cache.keys().next().value;
          cache.delete(firstKey);
        }
        cache.set(key, value);
      },
      
      clear: (): void => cache.clear(),
      size: (): number => cache.size
    };
  },

  // Memory-aware caching
  memoryAwareCache: <T>(maxMemoryMB: number = 50) => {
    const cache = new Map<string, { data: T; size: number; timestamp: number }>();
    let totalSize = 0;
    
    const estimateSize = (obj: any): number => {
      return JSON.stringify(obj).length * 2; // Rough estimate in bytes
    };
    
    const cleanup = () => {
      const entries = Array.from(cache.entries())
        .sort(([, a], [, b]) => a.timestamp - b.timestamp);
      
      while (totalSize > maxMemoryMB * 1024 * 1024 && entries.length > 0) {
        const [key, entry] = entries.shift()!;
        cache.delete(key);
        totalSize -= entry.size;
      }
    };
    
    return {
      set: (key: string, data: T) => {
        const size = estimateSize(data);
        const existing = cache.get(key);
        
        if (existing) {
          totalSize -= existing.size;
        }
        
        cache.set(key, { data, size, timestamp: Date.now() });
        totalSize += size;
        
        if (totalSize > maxMemoryMB * 1024 * 1024) {
          cleanup();
        }
      },
      
      get: (key: string): T | undefined => {
        const entry = cache.get(key);
        if (entry) {
          entry.timestamp = Date.now();
          return entry.data;
        }
        return undefined;
      },
      
      getStats: () => ({
        totalSize: totalSize / (1024 * 1024), // MB
        entryCount: cache.size,
        maxMemoryMB
      })
    };
  }
};

// Advanced performance monitoring
export const performanceMonitoring = {
  // Resource timing analysis
  analyzeResourceTiming: () => {
    if (typeof performance === 'undefined') return null;
    
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    
    const analysis = {
      totalResources: resources.length,
      totalSize: 0,
      totalDuration: 0,
      slowestResources: [] as Array<{ name: string; duration: number; size: number }>,
      resourceTypes: {} as Record<string, { count: number; totalDuration: number; totalSize: number }>
    };
    
    resources.forEach(resource => {
      const duration = resource.responseEnd - resource.startTime;
      const size = resource.transferSize || 0;
      
      analysis.totalDuration += duration;
      analysis.totalSize += size;
      
      // Categorize by resource type
      const extension = resource.name.split('.').pop()?.toLowerCase() || 'other';
      if (!analysis.resourceTypes[extension]) {
        analysis.resourceTypes[extension] = { count: 0, totalDuration: 0, totalSize: 0 };
      }
      
      analysis.resourceTypes[extension].count++;
      analysis.resourceTypes[extension].totalDuration += duration;
      analysis.resourceTypes[extension].totalSize += size;
      
      // Track slowest resources
      analysis.slowestResources.push({
        name: resource.name.split('/').pop() || resource.name,
        duration,
        size
      });
    });
    
    // Sort slowest resources
    analysis.slowestResources.sort((a, b) => b.duration - a.duration);
    analysis.slowestResources = analysis.slowestResources.slice(0, 10);
    
    return analysis;
  },

  // Memory usage monitoring
  monitorMemoryUsage: () => {
    if (typeof performance === 'undefined' || !('memory' in performance)) {
      return null;
    }
    
    const memory = (performance as any).memory;
    return {
      usedJSHeapSize: memory.usedJSHeapSize / (1024 * 1024), // MB
      totalJSHeapSize: memory.totalJSHeapSize / (1024 * 1024), // MB
      jsHeapSizeLimit: memory.jsHeapSizeLimit / (1024 * 1024), // MB
      memoryPressure: memory.usedJSHeapSize / memory.jsHeapSizeLimit
    };
  },

  // Frame rate monitoring
  monitorFrameRate: (callback: (fps: number) => void, duration: number = 5000) => {
    let frames = 0;
    let lastTime = performance.now();
    let animationId: number;
    
    const countFrame = (currentTime: number) => {
      frames++;
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frames * 1000) / (currentTime - lastTime));
        callback(fps);
        frames = 0;
        lastTime = currentTime;
      }
      
      if (currentTime - lastTime < duration) {
        animationId = requestAnimationFrame(countFrame);
      }
    };
    
    animationId = requestAnimationFrame(countFrame);
    
    return () => cancelAnimationFrame(animationId);
  }
};

// Advanced image optimization
export const imageOptimizations = {
  // WebP support detection
  supportsWebP: (): Promise<boolean> => {
    return new Promise(resolve => {
      const webP = new Image();
      webP.onload = webP.onerror = () => resolve(webP.height === 2);
      webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    });
  },

  // AVIF support detection
  supportsAVIF: (): Promise<boolean> => {
    return new Promise(resolve => {
      const avif = new Image();
      avif.onload = avif.onerror = () => resolve(avif.height === 2);
      avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
    });
  },

  // Optimal format selection
  getOptimalImageFormat: async (originalFormat: string): Promise<string> => {
    if (originalFormat === 'svg') return 'svg';
    
    const [supportsWebP, supportsAVIF] = await Promise.all([
      imageOptimizations.supportsWebP(),
      imageOptimizations.supportsAVIF()
    ]);
    
    if (supportsAVIF) return 'avif';
    if (supportsWebP) return 'webp';
    return originalFormat;
  },

  // Responsive image sizes calculation
  calculateResponsiveSizes: (
    containerWidth: number,
    breakpoints: number[] = [640, 768, 1024, 1280, 1536]
  ): string => {
    const sizes = breakpoints.map((bp, index) => {
      if (index === breakpoints.length - 1) {
        return `${containerWidth}px`;
      }
      return `(max-width: ${bp}px) ${Math.min(containerWidth, bp)}px`;
    });
    
    return sizes.join(', ');
  }
};

// Network optimization
export const networkOptimizations = {
  // Connection quality detection
  getConnectionQuality: (): 'slow' | 'medium' | 'fast' => {
    if (typeof navigator === 'undefined' || !('connection' in navigator)) {
      return 'medium';
    }
    
    const connection = (navigator as any).connection;
    const effectiveType = connection?.effectiveType;
    
    switch (effectiveType) {
      case 'slow-2g':
      case '2g':
        return 'slow';
      case '3g':
        return 'medium';
      case '4g':
      default:
        return 'fast';
    }
  },

  // Adaptive loading based on connection
  adaptiveLoad: <T>(
    slowLoader: () => Promise<T>,
    mediumLoader: () => Promise<T>,
    fastLoader: () => Promise<T>
  ): Promise<T> => {
    const quality = networkOptimizations.getConnectionQuality();
    
    switch (quality) {
      case 'slow':
        return slowLoader();
      case 'medium':
        return mediumLoader();
      case 'fast':
      default:
        return fastLoader();
    }
  },

  // Preload critical resources based on connection
  preloadCriticalResources: (resources: string[]) => {
    const quality = networkOptimizations.getConnectionQuality();
    
    // Only preload on fast connections
    if (quality !== 'fast') return;
    
    resources.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = url;
      
      if (url.match(/\.(jpg|jpeg|png|webp|avif)$/i)) {
        link.as = 'image';
      } else if (url.match(/\.(js)$/i)) {
        link.as = 'script';
      } else if (url.match(/\.(css)$/i)) {
        link.as = 'style';
      }
      
      document.head.appendChild(link);
    });
  }
};

// Bundle optimization utilities
export const bundleOptimizations = {
  // Dynamic import with retry logic
  dynamicImportWithRetry: async <T>(
    importFn: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> => {
    let lastError: Error;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await importFn();
      } catch (error) {
        lastError = error as Error;
        
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
        }
      }
    }
    
    throw lastError!;
  },

  // Module federation helper
  loadFederatedModule: async <T>(
    remoteUrl: string,
    moduleName: string
  ): Promise<T> => {
    const script = document.createElement('script');
    script.src = remoteUrl;
    script.type = 'text/javascript';
    
    return new Promise((resolve, reject) => {
      script.onload = () => {
        try {
          const module = (window as any)[moduleName];
          resolve(module);
        } catch (error) {
          reject(error);
        }
      };
      
      script.onerror = reject;
      document.head.appendChild(script);
    });
  },

  // Tree shaking analyzer
  analyzeUnusedCode: () => {
    if (typeof window === 'undefined') return null;
    
    const scripts = Array.from(document.scripts);
    const analysis = {
      totalScripts: scripts.length,
      externalScripts: scripts.filter(s => s.src).length,
      inlineScripts: scripts.filter(s => !s.src).length,
      totalSize: 0,
      recommendations: [] as string[]
    };
    
    // Analyze script sizes (rough estimation)
    scripts.forEach(script => {
      if (script.src) {
        // External script - would need actual size from network
        analysis.recommendations.push(`Consider code splitting for: ${script.src}`);
      } else {
        // Inline script
        analysis.totalSize += script.textContent?.length || 0;
      }
    });
    
    return analysis;
  }
};

export default {
  cacheStrategies,
  performanceMonitoring,
  imageOptimizations,
  networkOptimizations,
  bundleOptimizations
};
