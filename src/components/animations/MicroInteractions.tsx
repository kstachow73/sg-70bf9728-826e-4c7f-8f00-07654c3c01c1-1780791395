
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Button hover micro-interactions
export const AnimatedButton = ({ 
  children, 
  className = '', 
  onClick,
  variant = 'primary',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  [key: string]: any;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const variants = {
    primary: {
      base: 'bg-sage-600 text-white',
      hover: 'bg-sage-700',
      pressed: 'bg-sage-800'
    },
    secondary: {
      base: 'bg-gray-100 text-gray-900',
      hover: 'bg-gray-200',
      pressed: 'bg-gray-300'
    },
    outline: {
      base: 'border-2 border-sage-600 text-sage-600 bg-transparent',
      hover: 'bg-sage-50',
      pressed: 'bg-sage-100'
    }
  };

  return (
    <motion.button
      className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${variants[variant].base} ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onTapStart={() => setIsPressed(true)}
      onTapEnd={() => setIsPressed(false)}
      onClick={onClick}
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
      }}
      whileTap={{ 
        scale: 0.98,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 400, 
        damping: 17 
      }}
      {...props}
    >
      <motion.span
        animate={{
          x: isHovered ? 2 : 0
        }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

// Card hover effects
export const AnimatedCard = ({ 
  children, 
  className = '',
  delay = 0 
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-sm border border-sage-100 overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        y: -8,
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        transition: { duration: 0.3 }
      }}
    >
      {children}
    </motion.div>
  );
};

// Loading spinner with micro-interactions
export const LoadingSpinner = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <motion.div
      className={`${sizes[size]} border-2 border-sage-200 border-t-sage-600 rounded-full`}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }}
    />
  );
};

// Form input focus animations
export const AnimatedInput = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  error,
  ...props 
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  [key: string]: any;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  useEffect(() => {
    setHasValue(value.length > 0);
  }, [value]);

  return (
    <div className="relative">
      <motion.div
        className="relative"
        animate={{
          scale: isFocused ? 1.02 : 1
        }}
        transition={{ duration: 0.2 }}
      >
        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 ${
            error 
              ? 'border-red-300 focus:border-red-500' 
              : isFocused 
                ? 'border-sage-500 focus:border-sage-600' 
                : 'border-gray-200 hover:border-gray-300'
          } focus:outline-none focus:ring-0`}
          {...props}
        />
        <motion.label
          className={`absolute left-4 pointer-events-none transition-all duration-200 ${
            isFocused || hasValue 
              ? 'top-0 -translate-y-1/2 text-xs bg-white px-2 text-sage-600' 
              : 'top-1/2 -translate-y-1/2 text-gray-500'
          }`}
          animate={{
            fontSize: isFocused || hasValue ? '0.75rem' : '1rem',
            color: error ? '#ef4444' : isFocused ? '#6d8a6d' : '#6b7280'
          }}
        >
          {label}
        </motion.label>
      </motion.div>
      
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-500 text-sm mt-1"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Success/Error toast notifications
export const Toast = ({ 
  message, 
  type = 'success', 
  isVisible, 
  onClose 
}: {
  message: string;
  type?: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
}) => {
  const colors = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white'
  };

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className={`fixed top-4 right-4 px-6 py-4 rounded-lg shadow-lg z-50 ${colors[type]}`}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="flex items-center justify-between">
            <span>{message}</span>
            <button
              onClick={onClose}
              className="ml-4 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Scroll-triggered animations
export const ScrollReveal = ({ 
  children, 
  direction = 'up',
  delay = 0 
}: {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`scroll-reveal-${delay}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [delay]);

  const directions = {
    up: { y: 50 },
    down: { y: -50 },
    left: { x: 50 },
    right: { x: -50 }
  };

  return (
    <motion.div
      id={`scroll-reveal-${delay}`}
      initial={{ 
        opacity: 0, 
        ...directions[direction]
      }}
      animate={isVisible ? { 
        opacity: 1, 
        x: 0, 
        y: 0 
      } : {}}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      {children}
    </motion.div>
  );
};

// Floating action button
export const FloatingActionButton = ({ 
  onClick, 
  icon, 
  label 
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      className="fixed bottom-6 right-6 bg-sage-600 text-white p-4 rounded-full shadow-lg z-40"
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.1,
        boxShadow: '0 8px 25px rgba(109, 138, 109, 0.3)'
      }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      aria-label={label}
    >
      <motion.div
        animate={{ rotate: isHovered ? 15 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {icon}
      </motion.div>
    </motion.button>
  );
};
