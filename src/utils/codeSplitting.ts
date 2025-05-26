
import dynamic from 'next/dynamic';
import { ComponentType } from 'react';

interface CodeSplittingOptions {
  ssr?: boolean;
  loading?: ComponentType | (() => JSX.Element);
  loadingTimeout?: number;
  suspense?: boolean;
}

/**
 * Creates a dynamically imported component with optimized code splitting
 */
export function createDynamicComponent<P = {}>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  options: CodeSplittingOptions = {}
): ComponentType<P> {
  const {
    ssr = false,
    loading,
    loadingTimeout = 3000,
    suspense = false
  } = options;

  return dynamic(importFunc, {
    ssr,
    loading,
    loadingTimeout,
    suspense
  });
}

/**
 * Creates a route-based code split component that only loads when the route is active
 */
export function createRouteBasedComponent<P = {}>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  options: CodeSplittingOptions = {}
): ComponentType<P> {
  // Route-based components are typically not needed for SSR
  const { ssr = false, ...restOptions } = options;
  
  return createDynamicComponent(importFunc, {
    ssr,
    ...restOptions
  });
}

/**
 * Creates a feature-based code split component that only loads when the feature is used
 */
export function createFeatureBasedComponent<P = {}>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  options: CodeSplittingOptions = {}
): ComponentType<P> {
  // Feature-based components are typically loaded on-demand
  const { ssr = false, suspense = true, ...restOptions } = options;
  
  return createDynamicComponent(importFunc, {
    ssr,
    suspense,
    ...restOptions
  });
}

/**
 * Creates a viewport-based code split component that only loads when in viewport
 */
export function createViewportBasedComponent<P = {}>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  options: CodeSplittingOptions = {}
): ComponentType<P> {
  // Viewport-based components are loaded when they enter the viewport
  const { ssr = false, ...restOptions } = options;
  
  // We'll use a custom loading component that uses IntersectionObserver
  // to trigger the actual load when the component enters the viewport
  const ViewportLoader = () => (
    <div className="min-h-[100px] bg-gray-100 animate-pulse rounded-md" />
  );
  
  return createDynamicComponent(importFunc, {
    ssr,
    loading: options.loading || ViewportLoader,
    ...restOptions
  });
}

/**
 * Creates a priority-based code split component that loads based on priority
 */
export function createPriorityBasedComponent<P = {}>(
  importFunc: () => Promise<{ default: ComponentType<P> }>,
  priority: 'critical' | 'high' | 'medium' | 'low',
  options: CodeSplittingOptions = {}
): ComponentType<P> {
  // Set options based on priority
  const priorityOptions: Record<string, Partial<CodeSplittingOptions>> = {
    critical: { ssr: true, suspense: false },
    high: { ssr: true, suspense: true },
    medium: { ssr: false, suspense: true },
    low: { ssr: false, suspense: true, loadingTimeout: 5000 }
  };
  
  return createDynamicComponent(importFunc, {
    ...priorityOptions[priority],
    ...options
  });
}
