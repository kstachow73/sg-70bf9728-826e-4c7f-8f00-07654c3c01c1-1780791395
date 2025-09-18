import React, { forwardRef, HTMLAttributes, ButtonHTMLAttributes } from 'react';
import { motion, MotionProps } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Base types for micro-interactions
export type MicroInteractionType = 'hover' | 'scroll' | 'click' | 'focus';
export type MicroInteractionEffect = 'float' | 'pulse' | 'glow' | 'bounce' | 'slideUp' | 'fadeIn' | 'scale';
export type MicroInteractionIntensity = 'subtle' | 'medium' | 'strong';

interface MicroInteractionProps {
  type: MicroInteractionType;
  effect: MicroInteractionEffect;
  intensity: MicroInteractionIntensity;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// Animation variants based on effect and intensity
const getAnimationVariants = (effect: MicroInteractionEffect, intensity: MicroInteractionIntensity) => {
  const intensityMultipliers = {
    subtle: 0.5,
    medium: 1,
    strong: 1.5
  };

  const multiplier = intensityMultipliers[intensity];

  switch (effect) {
    case 'float':
      return {
        initial: { y: 0 },
        animate: { y: -5 * multiplier },
        transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' as const }
      };
    
    case 'pulse':
      return {
        initial: { scale: 1 },
        animate: { scale: 1 + (0.05 * multiplier) },
        transition: { duration: 1.5, repeat: Infinity, repeatType: 'reverse' as const }
      };
    
    case 'glow':
      return {
        initial: { boxShadow: '0 0 0 rgba(34, 197, 94, 0)' },
        animate: { boxShadow: `0 0 ${20 * multiplier}px rgba(34, 197, 94, 0.3)` },
        transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' as const }
      };
    
    case 'bounce':
      return {
        initial: { y: 0 },
        animate: { y: -10 * multiplier },
        transition: { duration: 0.6, repeat: Infinity, repeatType: 'reverse' as const }
      };
    
    case 'slideUp':
      return {
        initial: { y: 20 * multiplier, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { duration: 0.6, ease: 'easeOut' }
      };
    
    case 'fadeIn':
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.8 * multiplier }
      };
    
    case 'scale':
      return {
        initial: { scale: 0.95, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 0.4, ease: 'easeOut' }
      };
    
    default:
      return {
        initial: {},
        animate: {},
        transition: {}
      };
  }
};

// Hover-specific variants
const getHoverVariants = (effect: MicroInteractionEffect, intensity: MicroInteractionIntensity) => {
  const multiplier = intensity === 'subtle' ? 0.7 : intensity === 'medium' ? 1 : 1.3;

  switch (effect) {
    case 'float':
      return {
        whileHover: { y: -8 * multiplier, transition: { duration: 0.3 } }
      };
    
    case 'pulse':
      return {
        whileHover: { scale: 1 + (0.05 * multiplier), transition: { duration: 0.2 } }
      };
    
    case 'glow':
      return {
        whileHover: { 
          boxShadow: `0 0 ${25 * multiplier}px rgba(34, 197, 94, 0.4)`,
          transition: { duration: 0.3 }
        }
      };
    
    case 'bounce':
      return {
        whileHover: { y: -5 * multiplier, transition: { duration: 0.2, ease: 'easeOut' } }
      };
    
    case 'scale':
      return {
        whileHover: { scale: 1 + (0.03 * multiplier), transition: { duration: 0.2 } }
      };
    
    default:
      return {};
  }
};

// Main MicroInteraction component
export const MicroInteraction: React.FC<MicroInteractionProps> = ({
  type,
  effect,
  intensity,
  children,
  className,
  delay = 0
}) => {
  const variants = getAnimationVariants(effect, intensity);
  const hoverVariants = type === 'hover' ? getHoverVariants(effect, intensity) : {};

  const motionProps: MotionProps = {
    ...variants,
    ...hoverVariants,
    className: cn(className),
    style: { transformOrigin: 'center' }
  };

  // Add delay if specified
  if (delay > 0) {
    motionProps.transition = {
      ...motionProps.transition,
      delay
    };
  }

  return (
    <motion.div {...motionProps}>
      {children}
    </motion.div>
  );
};

// Enhanced Interactive Button
interface InteractiveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  effect?: MicroInteractionEffect;
  intensity?: MicroInteractionIntensity;
  children: React.ReactNode;
}

export const InteractiveButton = forwardRef<HTMLButtonElement, InteractiveButtonProps>(
  ({ variant = 'default', size = 'default', effect = 'scale', intensity = 'medium', className, children, ...props }, ref) => {
    return (
      <MicroInteraction type="hover" effect={effect} intensity={intensity}>
        <Button
          ref={ref}
          variant={variant}
          size={size}
          className={cn('transition-all duration-300', className)}
          {...props}
        >
          {children}
        </Button>
      </MicroInteraction>
    );
  }
);

InteractiveButton.displayName = "InteractiveButton";

// Enhanced Interactive Card
interface InteractiveCardProps extends HTMLAttributes<HTMLDivElement> {
  effect?: MicroInteractionEffect;
  intensity?: MicroInteractionIntensity;
  children: React.ReactNode;
}

export const InteractiveCard = forwardRef<HTMLDivElement, InteractiveCardProps>(
  ({ effect = 'float', intensity = 'subtle', className, children, ...props }, ref) => {
    return (
      <MicroInteraction type="hover" effect={effect} intensity={intensity}>
        <Card
          ref={ref}
          className={cn(
            'transition-all duration-300 cursor-pointer will-change-transform',
            'hover:shadow-lg focus-within:shadow-lg',
            className
          )}
          {...props}
        >
          {children}
        </Card>
      </MicroInteraction>
    );
  }
);

InteractiveCard.displayName = "InteractiveCard";

// Scroll-triggered animation hook
export const useScrollAnimation = (threshold: number = 0.1) => {
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: threshold },
    transition: { duration: 0.6, ease: 'easeOut' }
  };
};

// Stagger animation for lists
export const StaggerContainer: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className 
}) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className 
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default MicroInteraction;