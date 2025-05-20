
/**
 * Safely access window object to prevent hydration errors
 * @returns window object or undefined if not available
 */
export const safeWindow = () => {
  return typeof window !== "undefined" ? window : undefined;
};

/**
 * Safely access document object to prevent hydration errors
 * @returns document object or undefined if not available
 */
export const safeDocument = () => {
  return typeof document !== "undefined" ? document : undefined;
};

/**
 * Safely access navigator object to prevent hydration errors
 * @returns navigator object or undefined if not available
 */
export const safeNavigator = () => {
  return typeof navigator !== "undefined" ? navigator : undefined;
};

/**
 * Safely access localStorage to prevent hydration errors
 * @returns localStorage object or a mock implementation if not available
 */
export const safeLocalStorage = () => {
  if (typeof window !== "undefined") {
    try {
      return window.localStorage;
    } catch (e) {
      // In case localStorage is disabled
      console.warn("localStorage is not available:", e);
    }
  }
  
  // Return a mock implementation
  return {
    getItem: () => null,
    setItem: () => null,
    removeItem: () => null,
    clear: () => null,
    key: () => null,
    length: 0
  };
};

/**
 * Safely execute a function only on the client side
 * @param callback Function to execute on the client
 */
export const onClient = (callback: () => void) => {
  if (typeof window !== "undefined") {
    callback();
  }
};

/**
 * Generate a consistent key for server and client
 * Useful for lists that need stable keys during hydration
 * @param prefix Prefix for the key
 * @param id Identifier for the item
 */
export const stableKey = (prefix: string, id: string | number) => {
  return `${prefix}-${id}`;
};

/**
 * Check if code is running on the client side
 * @returns boolean indicating if code is running in browser
 */
export const isClient = typeof window !== "undefined";

/**
 * Create a stable date string that won't cause hydration mismatches
 * @param date Date to format (defaults to current date)
 * @returns A date string in ISO format without time component
 */
export const stableDate = (date = new Date()) => {
  return date.toISOString().split("T")[0];
};
