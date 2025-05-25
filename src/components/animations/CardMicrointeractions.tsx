// START: card-button-microinteractions
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverScale?: number;
  tapScale?: number;
}

export function InteractiveCard({ 
  children, 
  className = "", 
  onClick,
  hoverScale = 1.02,
  tapScale = 0.98
}: InteractiveCardProps) {
  return (
    <motion.div
      className={`cursor-pointer ${className}`}
      whileHover={{ 
        scale: hoverScale,
        y: -4,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      whileTap={{ scale: tapScale }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function InteractiveButton({ 
  children, 
  className = "", 
  onClick,
  variant = "primary",
  size = "md"
}: InteractiveButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: "bg-sage-600 text-white hover:bg-sage-700 focus:ring-sage-500",
    secondary: "bg-sage-100 text-sage-900 hover:bg-sage-200 focus:ring-sage-500",
    ghost: "text-sage-600 hover:bg-sage-100 focus:ring-sage-500"
  };

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
    >
      <motion.span
        initial={{ opacity: 1 }}
        whileHover={{ opacity: 0.9 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}

interface FloatingActionButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function FloatingActionButton({ 
  children, 
  className = "", 
  onClick 
}: FloatingActionButtonProps) {
  return (
    <motion.button
      className={`fixed bottom-6 right-6 w-14 h-14 bg-sage-600 text-white rounded-full shadow-lg flex items-center justify-center z-50 ${className}`}
      whileHover={{ 
        scale: 1.1,
        rotate: 5,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      whileTap={{ scale: 0.9, rotate: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

interface PulsingBadgeProps {
  children: ReactNode;
  className?: string;
  pulseColor?: string;
}

export function PulsingBadge({ 
  children, 
  className = "", 
  pulseColor = "bg-sage-400" 
}: PulsingBadgeProps) {
  return (
    <motion.div className={`relative inline-flex ${className}`}>
      <span className="flex h-3 w-3 absolute -top-1 -right-1">
        <motion.span 
          className={`animate-ping absolute inline-flex h-full w-full rounded-full ${pulseColor} opacity-75`}
          animate={{ scale: [1, 2, 1], opacity: [0.75, 0, 0.75] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.span 
          className={`relative inline-flex rounded-full h-3 w-3 ${pulseColor}`}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </span>
      {children}
    </motion.div>
  );
}

interface HoverRevealCardProps {
  children: ReactNode;
  hoverContent: ReactNode;
  className?: string;
}

export function HoverRevealCard({ 
  children, 
  hoverContent, 
  className = "" 
}: HoverRevealCardProps) {
  return (
    <motion.div 
      className={`relative overflow-hidden ${className}`}
      whileHover="hover"
      initial="rest"
    >
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: -20 }
        }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
      
      <motion.div
        className="absolute inset-x-0 bottom-0"
        variants={{
          rest: { y: "100%" },
          hover: { y: 0 }
        }}
        transition={{ duration: 0.3 }}
      >
        {hoverContent}
      </motion.div>
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  magnetStrength?: number;
}

export function MagneticButton({ 
  children, 
  className = "", 
  onClick,
  magnetStrength = 0.3
}: MagneticButtonProps) {
  return (
    <motion.button
      className={className}
      whileHover={(_, info) => {
        const { point, target } = info;
        const rect = (target as Element).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        return {
          x: (point.x - centerX) * magnetStrength,
          y: (point.y - centerY) * magnetStrength,
          scale: 1.05
        };
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
