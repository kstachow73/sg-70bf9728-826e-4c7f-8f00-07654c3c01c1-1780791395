
import React, { useRef, useEffect, useCallback, ReactNode } from 'react';
import VanillaLazyLoad from '@/utils/vanillaLazyLoading';

interface LazyLoadingWrapperProps {
  children: ReactNode;
  options?: any;
  placeholder?: ReactNode;
}

const LazyLoadingWrapper: React.FC<LazyLoadingWrapperProps> = ({ children, options, placeholder }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lazyLoaderRef = useRef<VanillaLazyLoad | null>(null);
  const isInitialized = useRef(false);

  const defaultOptions = {
    elements_selector: '.lazy',
    threshold: 300,
    // Add other default options from vanilla-lazyload if needed
  };

  const finalOptions = { ...defaultOptions, ...options };

  const initializeLazyLoader = useCallback(() => {
    if (containerRef.current && !isInitialized.current) {
      lazyLoaderRef.current = new VanillaLazyLoad(finalOptions);
      isInitialized.current = true;
    }
  }, [finalOptions]);

  const updateLazyLoader = useCallback(() => {
    if (lazyLoaderRef.current) {
      lazyLoaderRef.current.update();
    }
  }, []);

  useEffect(() => {
    initializeLazyLoader();

    // Re-run update when children change
    updateLazyLoader();

    // Cleanup on unmount
    return () => {
      if (lazyLoaderRef.current) {
        lazyLoaderRef.current.destroy();
        isInitialized.current = false;
      }
    };
  }, [children, initializeLazyLoader, updateLazyLoader]);
  
  // Expose methods to parent components if needed
  // useImperativeHandle(ref, () => ({
  //   update: updateLazyLoader
  // }));

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
};

export default LazyLoadingWrapper;
