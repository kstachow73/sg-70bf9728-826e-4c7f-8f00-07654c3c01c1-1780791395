
/**
 * Vanilla JavaScript Lazy Loading with IntersectionObserver
 * WordPress-compatible implementation that replaces React dynamic imports
 */

interface LazyLoadOptions {
  rootMargin?: string;
  threshold?: number | number[];
  loadingClass?: string;
  loadedClass?: string;
  errorClass?: string;
  retryAttempts?: number;
  retryDelay?: number;
}

interface LazyElement extends HTMLElement {
  dataset: DOMStringMap & {
    src?: string;
    srcset?: string;
    background?: string;
    component?: string;
    loaded?: string;
    retryCount?: string;
  };
}

class VanillaLazyLoader {
  private observer: IntersectionObserver | null = null;
  private options: Required<LazyLoadOptions>;
  private loadedComponents: Map<string, any> = new Map();

  constructor(options: LazyLoadOptions = {}) {
    this.options = {
      rootMargin: '50px 0px',
      threshold: 0.01,
      loadingClass: 'lazy-loading',
      loadedClass: 'lazy-loaded',
      errorClass: 'lazy-error',
      retryAttempts: 3,
      retryDelay: 1000,
      ...options
    };

    this.init();
  }

  private init(): void {
    if (!('IntersectionObserver' in window)) {
      // Fallback for browsers without IntersectionObserver support
      this.loadAllElements();
      return;
    }

    this.observer = new IntersectionObserver(
      this.handleIntersection.bind(this),
      {
        rootMargin: this.options.rootMargin,
        threshold: this.options.threshold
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

  private async loadElement(element: LazyElement): Promise<void> {
    element.classList.add(this.options.loadingClass);

    try {
      // Handle different types of lazy loading
      if (element.dataset.src || element.dataset.srcset) {
        await this.loadImage(element);
      } else if (element.dataset.background) {
        await this.loadBackgroundImage(element);
      } else if (element.dataset.component) {
        await this.loadComponent(element);
      } else {
        // Generic content loading
        await this.loadContent(element);
      }

      element.classList.remove(this.options.loadingClass);
      element.classList.add(this.options.loadedClass);
      element.dataset.loaded = 'true';

      // Dispatch custom event
      element.dispatchEvent(new CustomEvent('lazyLoaded', {
        detail: { element }
      }));

    } catch (error) {
      this.handleLoadError(element, error);
    }
  }

  private loadImage(element: LazyElement): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = element as HTMLImageElement;
      
      const onLoad = () => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        resolve();
      };

      const onError = () => {
        img.removeEventListener('load', onLoad);
        img.removeEventListener('error', onError);
        reject(new Error('Image failed to load'));
      };

      img.addEventListener('load', onLoad);
      img.addEventListener('error', onError);

      // Set the actual src
      if (element.dataset.srcset) {
        img.srcset = element.dataset.srcset;
      }
      if (element.dataset.src) {
        img.src = element.dataset.src;
      }
    });
  }

  private loadBackgroundImage(element: LazyElement): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => {
        element.style.backgroundImage = `url(${element.dataset.background})`;
        resolve();
      };

      img.onerror = () => {
        reject(new Error('Background image failed to load'));
      };

      img.src = element.dataset.background!;
    });
  }

  private async loadComponent(element: LazyElement): Promise<void> {
    const componentName = element.dataset.component!;
    
    // Check if component is already loaded
    if (this.loadedComponents.has(componentName)) {
      const component = this.loadedComponents.get(componentName);
      this.renderComponent(element, component);
      return;
    }

    try {
      // Dynamic import for component (Next.js specific)
      if (typeof window !== 'undefined' && 'import' in window) {
        const module = await import(`@/components/${componentName}`);
        const Component = module.default || module[componentName];
        this.loadedComponents.set(componentName, Component);
        this.renderComponent(element, Component);
      } else {
        // WordPress fallback - load via AJAX or predefined components
        await this.loadWordPressComponent(element, componentName);
      }
    } catch (error) {
      throw new Error(`Failed to load component: ${componentName}`);
    }
  }

  private async loadWordPressComponent(element: LazyElement, componentName: string): Promise<void> {
    // WordPress-specific component loading
    // This would typically involve AJAX calls to load HTML content
    
    try {
      const response = await fetch(`/wp-admin/admin-ajax.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          action: 'load_lazy_component',
          component: componentName,
          nonce: (window as any).wpNonce || ''
        })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const html = await response.text();
      element.innerHTML = html;

      // Execute any scripts in the loaded content
      this.executeScripts(element);

    } catch (error) {
      // Fallback to static content or placeholder
      element.innerHTML = `<div class="lazy-component-placeholder">Component ${componentName} could not be loaded</div>`;
    }
  }

  private renderComponent(element: LazyElement, Component: any): void {
    // This is Next.js/React specific rendering
    // In WordPress, this would be replaced with HTML insertion
    if (typeof Component === 'function') {
      // For React components in Next.js
      const React = require('react');
      const ReactDOM = require('react-dom');
      ReactDOM.render(React.createElement(Component), element);
    }
  }

  private loadContent(element: LazyElement): Promise<void> {
    return new Promise((resolve) => {
      // Generic content loading - could be used for any deferred content
      const content = element.querySelector('.lazy-content');
      if (content) {
        content.classList.remove('hidden');
      }
      resolve();
    });
  }

  private executeScripts(container: Element): void {
    const scripts = container.querySelectorAll('script');
    scripts.forEach(script => {
      const newScript = document.createElement('script');
      
      // Copy attributes
      Array.from(script.attributes).forEach(attr => {
        newScript.setAttribute(attr.name, attr.value);
      });
      
      // Copy content
      newScript.textContent = script.textContent;
      
      // Replace old script with new one
      script.parentNode?.replaceChild(newScript, script);
    });
  }

  private handleLoadError(element: LazyElement, error: any): void {
    const retryCount = parseInt(element.dataset.retryCount || '0');
    
    if (retryCount < this.options.retryAttempts) {
      // Retry loading after delay
      element.dataset.retryCount = (retryCount + 1).toString();
      
      setTimeout(() => {
        element.classList.remove(this.options.loadingClass);
        this.loadElement(element);
      }, this.options.retryDelay * (retryCount + 1));
      
    } else {
      // Max retries reached
      element.classList.remove(this.options.loadingClass);
      element.classList.add(this.options.errorClass);
      
      // Dispatch error event
      element.dispatchEvent(new CustomEvent('lazyLoadError', {
        detail: { element, error }
      }));
      
      console.warn('Lazy loading failed for element:', element, error);
    }
  }

  private observeElements(): void {
    if (!this.observer) return;

    // Observe images with data-src
    const lazyImages = document.querySelectorAll('img[data-src], img[data-srcset]');
    lazyImages.forEach(img => this.observer!.observe(img));

    // Observe elements with background images
    const lazyBackgrounds = document.querySelectorAll('[data-background]');
    lazyBackgrounds.forEach(el => this.observer!.observe(el));

    // Observe lazy components
    const lazyComponents = document.querySelectorAll('[data-component]');
    lazyComponents.forEach(el => this.observer!.observe(el));

    // Observe generic lazy content
    const lazyContent = document.querySelectorAll('.lazy-load');
    lazyContent.forEach(el => this.observer!.observe(el));
  }

  private loadAllElements(): void {
    // Fallback for browsers without IntersectionObserver
    const allLazyElements = document.querySelectorAll(
      'img[data-src], img[data-srcset], [data-background], [data-component], .lazy-load'
    );
    
    allLazyElements.forEach(element => {
      this.loadElement(element as LazyElement);
    });
  }

  public observe(element: Element): void {
    if (this.observer) {
      this.observer.observe(element);
    } else {
      this.loadElement(element as LazyElement);
    }
  }

  public unobserve(element: Element): void {
    if (this.observer) {
      this.observer.unobserve(element);
    }
  }

  public disconnect(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  public refresh(): void {
    // Re-observe new elements that may have been added to the DOM
    this.observeElements();
  }
}

// WordPress-compatible initialization
export function initLazyLoading(options?: LazyLoadOptions): VanillaLazyLoader {
  return new VanillaLazyLoader(options);
}

// Auto-initialize when DOM is ready
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      (window as any).lazyLoader = initLazyLoading();
    });
  } else {
    (window as any).lazyLoader = initLazyLoading();
  }
}

export default VanillaLazyLoader;
