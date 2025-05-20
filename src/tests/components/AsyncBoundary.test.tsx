
/**
 * @jest-environment jsdom
 */
import React, { useEffect, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import AsyncBoundary from '@/components/AsyncBoundary';

// Mock component that simulates async loading
const AsyncComponent = ({ shouldFail = false, delay = 100 }: { shouldFail?: boolean; delay?: number }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (shouldFail) {
        setHasError(true);
      } else {
        setIsLoaded(true);
      }
    }, delay);
    
    return () => clearTimeout(timer);
  }, [shouldFail, delay]);
  
  if (hasError) {
    throw new Error('Async operation failed');
  }
  
  if (!isLoaded) {
    return null; // This will be replaced by the loading fallback
  }
  
  return <div>Async content loaded</div>;
};

describe('AsyncBoundary', () => {
  // Suppress console.error during tests
  const originalConsoleError = console.error;
  beforeAll(() => {
    console.error = jest.fn();
  });
  
  afterAll(() => {
    console.error = originalConsoleError;
  });

  it('shows loading state initially', () => {
    render(
      <AsyncBoundary loadingFallback={<div>Custom loading...</div>}>
        <AsyncComponent delay={500} />
      </AsyncBoundary>
    );
    
    expect(screen.getByText('Custom loading...')).toBeInTheDocument();
  });

  it('renders children after loading completes', async () => {
    render(
      <AsyncBoundary>
        <AsyncComponent delay={100} />
      </AsyncBoundary>
    );
    
    // Initially shows loading state
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
    
    // After loading completes, shows the content
    await waitFor(() => {
      expect(screen.getByText('Async content loaded')).toBeInTheDocument();
    });
  });

  it('shows error fallback when async operation fails', async () => {
    render(
      <AsyncBoundary errorFallback={<div>Custom error state</div>}>
        <AsyncComponent shouldFail={true} delay={100} />
      </AsyncBoundary>
    );
    
    // After error occurs, shows the error fallback
    await waitFor(() => {
      expect(screen.getByText('Custom error state')).toBeInTheDocument();
    });
  });

  it('calls onError when async operation fails', async () => {
    const handleError = jest.fn();
    
    render(
      <AsyncBoundary onError={handleError}>
        <AsyncComponent shouldFail={true} delay={100} />
      </AsyncBoundary>
    );
    
    // After error occurs, onError should be called
    await waitFor(() => {
      expect(handleError).toHaveBeenCalled();
    });
  });

  it('uses default loading fallback when none provided', () => {
    render(
      <AsyncBoundary>
        <AsyncComponent delay={500} />
      </AsyncBoundary>
    );
    
    // Should show the default loading spinner
    expect(document.querySelector('.animate-spin')).toBeInTheDocument();
  });
});
