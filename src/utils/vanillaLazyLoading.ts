
/**
 * Vanilla JavaScript lazy loading utilities
 * Dependency-free implementation for optimal performance
 */

interface LazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  enableAutoplay?: boolean;
}

interface LazyElement extends HTMLElement {
  dataset: DOMStringMap & {
    src?: string;
    srcset?: string;
    background?: string;
  };
}

class VanillaLazyLoader {
  private observer: IntersectionObserver | null = null;
  private options: LazyLoadOptions;

  constructor(options: LazyLoadOptions = {}) {
    this.options = {
      threshold: 0.1,
      rootMargin: '50px',
      enableAutoplay: false,
      ...options
    };
    
    this.init();
  }

  private init(): void {
    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      this.loadAllImages();
      return;
    }

    this.observer = new IntersectionObserver(
      this.handleIntersection.bind(this),
      {
        threshold: this.options.threshold,
        rootMargin: this.options.rootMargin
      }
    );

    this.observeElements();
  }

  private handleIntersection(entries: IntersectionObserverEntry[]): void {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target as LazyElement;
        this.loadElement(element);
        this.observer?.unobserve(element);
      }
    });
  }

  private loadElement(element: LazyElement): void {
    const { dataset } = element;

    if (element.tagName === 'IMG') {
      const img = element as HTMLImageElement;
      if (dataset.src) {
        img.src = dataset.src;
      }
      if (dataset.srcset) {
        img.srcset = dataset.srcset;
      }
    } else if (dataset.background) {
      element.style.backgroundImage = `url(${dataset.background})`;
    }

    element.classList.add('loaded');
    element.classList.remove('lazy');
  }

  private observeElements(): void {
    const lazyElements = document.querySelectorAll('[data-src], [data-background]');
    lazyElements.forEach(element => {
      this.observer?.observe(element);
    });
  }

  private loadAllImages(): void {
    const lazyElements = document.querySelectorAll('[data-src], [data-background]') as NodeListOf<LazyElement>;
    lazyElements.forEach(element => {
      this.loadElement(element);
    });
  }

  public update(): void {
    this.observeElements();
  }

  public refresh(): void {
    this.observeElements();
  }

  public destroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

// Performance monitoring utilities
class PerformanceMonitor {
  private metrics: { [key: string]: number } = {};

  public startTiming(label: string): void {
    this.metrics[`${label}_start`] = performance.now();
  }

  public endTiming(label: string): number {
    const startTime = this.metrics[`${label}_start`];
    if (startTime) {
      const duration = performance.now() - startTime;
      this.metrics[label] = duration;
      return duration;
    }
    return 0;
  }

  public getMetrics(): { [key: string]: number } {
    return { ...this.metrics };
  }

  public logMetrics(): void {
    console.table(this.metrics);
  }
}

// Image optimization utilities
class ImageOptimizer {
  public static createWebPVersion(canvas: HTMLCanvasElement, quality: number = 0.8): string {
    return canvas.toDataURL('image/webp', quality);
  }

  public static resizeImage(
    img: HTMLImageElement, 
    maxWidth: number, 
    maxHeight: number
  ): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Canvas context not available');
    }

    const { width, height } = this.calculateDimensions(
      img.naturalWidth, 
      img.naturalHeight, 
      maxWidth, 
      maxHeight
    );

    canvas.width = width;
    canvas.height = height;
    
    ctx.drawImage(img, 0, 0, width, height);
    return canvas;
  }

  private static calculateDimensions(
    originalWidth: number,
    originalHeight: number,
    maxWidth: number,
    maxHeight: number
  ): { width: number; height: number } {
    const aspectRatio = originalWidth / originalHeight;
    
    let width = originalWidth;
    let height = originalHeight;

    if (width > maxWidth) {
      width = maxWidth;
      height = width / aspectRatio;
    }

    if (height > maxHeight) {
      height = maxHeight;
      width = height * aspectRatio;
    }

    return { width: Math.round(width), height: Math.round(height) };
  }
}

// Export utilities
const lazyLoader = new VanillaLazyLoader();
const performanceMonitor = new PerformanceMonitor();

export {
  VanillaLazyLoader,
  PerformanceMonitor,
  ImageOptimizer,
  lazyLoader,
  performanceMonitor
};

export default VanillaLazyLoader;