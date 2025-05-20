
/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBoundary from '@/components/ErrorBoundary';

// Create a component that throws an error
const ErrorThrowingComponent = ({ shouldThrow = true }: { shouldThrow?: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>Component rendered successfully</div>;
};

describe('ErrorBoundary', () => {
  // Suppress console.error during tests
  const originalConsoleError = console.error;
  beforeAll(() => {
    console.error = jest.fn();
  });
  
  afterAll(() => {
    console.error = originalConsoleError;
  });

  it('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Test Child</div>
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Test Child')).toBeInTheDocument();
  });

  it('renders fallback UI when an error occurs', () => {
    render(
      <ErrorBoundary>
        <ErrorThrowingComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    expect(screen.getByText(/Try Again/i)).toBeInTheDocument();
  });

  it('renders custom fallback when provided', () => {
    const customFallback = <div>Custom Error UI</div>;
    
    render(
      <ErrorBoundary fallback={customFallback}>
        <ErrorThrowingComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Custom Error UI')).toBeInTheDocument();
  });

  it('shows component name in error message when provided', () => {
    render(
      <ErrorBoundary componentName="TestComponent">
        <ErrorThrowingComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/There was an error loading the TestComponent component/i)).toBeInTheDocument();
  });

  it('calls onError callback when an error occurs', () => {
    const handleError = jest.fn();
    
    render(
      <ErrorBoundary onError={handleError}>
        <ErrorThrowingComponent />
      </ErrorBoundary>
    );
    
    expect(handleError).toHaveBeenCalled();
  });

  it('resets error state when Try Again button is clicked', () => {
    const TestComponent = ({ shouldThrow }: { shouldThrow: boolean }) => (
      <ErrorBoundary>
        {shouldThrow ? <ErrorThrowingComponent /> : <div>Recovered</div>}
      </ErrorBoundary>
    );
    
    const { rerender } = render(<TestComponent shouldThrow={true} />);
    
    expect(screen.getByText(/Something went wrong/i)).toBeInTheDocument();
    
    // Click the Try Again button
    fireEvent.click(screen.getByText('Try Again'));
    
    // Rerender with shouldThrow=false to simulate a fixed component
    rerender(<TestComponent shouldThrow={false} />);
    
    expect(screen.getByText('Recovered')).toBeInTheDocument();
  });
});
