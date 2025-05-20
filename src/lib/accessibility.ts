
// Accessibility utility functions and constants

// Minimum contrast ratios for WCAG compliance
export const WCAG_AA_NORMAL_TEXT = 4.5; // Minimum contrast for normal text (AA)
export const WCAG_AA_LARGE_TEXT = 3.0; // Minimum contrast for large text (AA)
export const WCAG_AAA_NORMAL_TEXT = 7.0; // Minimum contrast for normal text (AAA)
export const WCAG_AAA_LARGE_TEXT = 4.5; // Minimum contrast for large text (AAA)

// Function to calculate contrast ratio between two colors
// Colors should be in RGB format: [r, g, b] where r, g, b are 0-255
export function calculateContrastRatio(foreground: number[], background: number[]): number {
  // Convert RGB to relative luminance
  const getLuminance = (rgb: number[]): number => {
    const [r, g, b] = rgb.map(val => {
      const sRGB = val / 255;
      return sRGB <= 0.03928
        ? sRGB / 12.92
        : Math.pow((sRGB + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const luminance1 = getLuminance(foreground);
  const luminance2 = getLuminance(background);

  // Calculate contrast ratio
  const lighter = Math.max(luminance1, luminance2);
  const darker = Math.min(luminance1, luminance2);
  return (lighter + 0.05) / (darker + 0.05);
}

// Keyboard navigation helpers
export const keyboardNavigation = {
  // Focus trap for modals and dialogs
  trapFocus: (element: HTMLElement): (() => void) => {
    const focusableElements = element.querySelectorAll(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return () => {};
    
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };
    
    element.addEventListener('keydown', handleKeyDown);
    firstElement.focus();
    
    return () => {
      element.removeEventListener('keydown', handleKeyDown);
    };
  },
  
  // Handle arrow key navigation for components like tabs, menus, etc.
  arrowKeyNavigation: (
    elements: HTMLElement[],
    options: { vertical?: boolean; horizontal?: boolean; loop?: boolean } = {}
  ): ((e: KeyboardEvent) => void) => {
    const { vertical = true, horizontal = true, loop = true } = options;
    
    return (e: KeyboardEvent) => {
      const currentIndex = elements.findIndex(el => el === document.activeElement);
      if (currentIndex === -1) return;
      
      let nextIndex = currentIndex;
      
      if (horizontal && e.key === 'ArrowRight') {
        nextIndex = currentIndex + 1;
      } else if (horizontal && e.key === 'ArrowLeft') {
        nextIndex = currentIndex - 1;
      } else if (vertical && e.key === 'ArrowDown') {
        nextIndex = currentIndex + 1;
      } else if (vertical && e.key === 'ArrowUp') {
        nextIndex = currentIndex - 1;
      } else {
        return;
      }
      
      if (loop) {
        nextIndex = (nextIndex + elements.length) % elements.length;
      } else {
        nextIndex = Math.max(0, Math.min(nextIndex, elements.length - 1));
      }
      
      elements[nextIndex].focus();
      e.preventDefault();
    };
  }
};

// ARIA live region announcement
export function announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
  // Create or get existing live region
  let liveRegion = document.getElementById('a11y-live-region');
  
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'a11y-live-region';
    liveRegion.setAttribute('aria-live', priority);
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.setAttribute('role', 'status');
    liveRegion.style.position = 'absolute';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.padding = '0';
    liveRegion.style.margin = '-1px';
    liveRegion.style.overflow = 'hidden';
    liveRegion.style.clip = 'rect(0, 0, 0, 0)';
    liveRegion.style.whiteSpace = 'nowrap';
    liveRegion.style.border = '0';
    document.body.appendChild(liveRegion);
  }
  
  // Set the priority
  liveRegion.setAttribute('aria-live', priority);
  
  // Update the content to trigger announcement
  liveRegion.textContent = '';
  setTimeout(() => {
    liveRegion.textContent = message;
  }, 50);
}

// Accessible hide/show content
export function visuallyHidden(): React.CSSProperties {
  return {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    borderWidth: '0'
  };
}
