
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, ThumbsUp, Sparkles, Zap, Target } from "lucide-react";

interface MicroInteractionProps {
  children: React.ReactNode;
  type?: "hover" | "click" | "focus" | "scroll";
  effect?: "pulse" | "bounce" | "glow" | "shake" | "float" | "ripple";
  intensity?: "subtle" | "medium" | "strong";
  color?: string;
  disabled?: boolean;
}

interface InteractionState {
  isHovered: boolean;
  isClicked: boolean;
  isFocused: boolean;
  clickCount: number;
  lastInteraction: number;
}

const MicroInteraction = ({ 
  children, 
  type = "hover", 
  effect = "pulse", 
  intensity = "medium",
  color = "#10b981",
  disabled = false 
}: MicroInteractionProps) => {
  const [state, setState] = useState<InteractionState>({
    isHovered: false,
    isClicked: false,
    isFocused: false,
    clickCount: 0,
    lastInteraction: 0
  });

  const controls = useAnimation();
  const elementRef = useRef<HTMLDivElement>(null);

  const getAnimationVariants = useCallback(() => {
    const intensityMap = {
      subtle: { scale: 1.02, duration: 0.2 },
      medium: { scale: 1.05, duration: 0.3 },
      strong: { scale: 1.1, duration: 0.4 }
    };

    const current = intensityMap[intensity];

    switch (effect) {
      case "pulse":
        return {
          initial: { scale: 1 },
          animate: { 
            scale: state.isHovered ? current.scale : 1,
            transition: { duration: current.duration, ease: "easeOut" }
          }
        };
      
      case "bounce":
        return {
          initial: { y: 0 },
          animate: { 
            y: state.isHovered ? -5 : 0,
            transition: { 
              duration: current.duration, 
              type: "spring", 
              stiffness: 300 
            }
          }
        };
      
      case "glow":
        return {
          initial: { boxShadow: "0 0 0 rgba(16, 185, 129, 0)" },
          animate: { 
            boxShadow: state.isHovered 
              ? `0 0 20px rgba(16, 185, 129, 0.4)` 
              : "0 0 0 rgba(16, 185, 129, 0)",
            transition: { duration: current.duration }
          }
        };
      
      case "shake":
        return {
          initial: { x: 0 },
          animate: state.isClicked ? {
            x: [-2, 2, -2, 2, 0],
            transition: { duration: 0.4 }
          } : { x: 0 }
        };
      
      case "float":
        return {
          initial: { y: 0 },
          animate: {
            y: state.isHovered ? [-2, 2, -2] : 0,
            transition: {
              duration: 2,
              repeat: state.isHovered ? Infinity : 0,
              ease: "easeInOut"
            }
          }
        };
      
      case "ripple":
        return {
          initial: { scale: 1, opacity: 1 },
          animate: state.isClicked ? {
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
            transition: { duration: 0.6 }
          } : { scale: 1, opacity: 1 }
        };
      
      default:
        return {
          initial: { scale: 1 },
          animate: { scale: state.isHovered ? current.scale : 1 }
        };
    }
  }, [effect, intensity, state.isHovered, state.isClicked]);

  const handleInteraction = useCallback((interactionType: keyof InteractionState) => {
    if (disabled) return;

    const now = Date.now();
    setState(prev => ({
      ...prev,
      [interactionType]: !prev[interactionType],
      lastInteraction: now,
      clickCount: interactionType === "isClicked" ? prev.clickCount + 1 : prev.clickCount
    }));
  }, [disabled]);

  const variants = getAnimationVariants();

  return (
    <motion.div
      ref={elementRef}
      variants={variants}
      initial="initial"
      animate="animate"
      onHoverStart={() => type === "hover" && handleInteraction("isHovered")}
      onHoverEnd={() => type === "hover" && setState(prev => ({ ...prev, isHovered: false }))}
      onClick={() => type === "click" && handleInteraction("isClicked")}
      onFocus={() => type === "focus" && handleInteraction("isFocused")}
      onBlur={() => type === "focus" && setState(prev => ({ ...prev, isFocused: false }))}
      className={`transition-all duration-300 ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      style={{ 
        filter: state.isHovered ? `hue-rotate(10deg) brightness(1.1)` : "none",
        transformOrigin: "center"
      }}
    >
      {children}
    </motion.div>
  );
};

const InteractiveButton = ({ 
  children, 
  onClick, 
  variant = "default",
  size = "default",
  disabled = false,
  ...props 
}: any) => {
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (disabled) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { id: Date.now(), x, y };
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    onClick?.(e);
  }, [onClick, disabled]);

  return (
    <MicroInteraction type="hover" effect="pulse" intensity="medium">
      <Button
        {...props}
        variant={variant}
        size={size}
        disabled={disabled}
        onClick={handleClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={`relative overflow-hidden transition-all duration-200 ${
          isPressed ? "scale-95" : ""
        } ${props.className || ""}`}
      >
        {children}
        
        <AnimatePresence>
          {ripples.map(ripple => (
            <motion.div
              key={ripple.id}
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute bg-white rounded-full pointer-events-none"
              style={{
                left: ripple.x - 10,
                top: ripple.y - 10,
                width: 20,
                height: 20,
              }}
            />
          ))}
        </AnimatePresence>
      </Button>
    </MicroInteraction>
  );
};

const InteractiveCard = ({ children, className = "", ...props }: any) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <MicroInteraction type="hover" effect="float" intensity="subtle">
      <Card
        {...props}
        className={`transition-all duration-300 hover:shadow-lg ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          animate={{
            background: isHovered 
              ? "linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(34, 197, 94, 0.05) 100%)"
              : "transparent"
          }}
          transition={{ duration: 0.3 }}
          className="h-full w-full"
        >
          {children}
        </motion.div>
      </Card>
    </MicroInteraction>
  );
};

const InteractiveBadge = ({ children, variant = "default", ...props }: any) => {
  return (
    <MicroInteraction type="hover" effect="bounce" intensity="subtle">
      <Badge {...props} variant={variant} className="transition-all duration-200">
        {children}
      </Badge>
    </MicroInteraction>
  );
};

const FeedbackAnimation = ({ type, onComplete }: { type: "success" | "error" | "info"; onComplete?: () => void }) => {
  const icons = {
    success: <ThumbsUp className="w-6 h-6 text-green-600" />,
    error: <Zap className="w-6 h-6 text-red-600" />,
    info: <Sparkles className="w-6 h-6 text-blue-600" />
  };

  const colors = {
    success: "bg-green-100 border-green-300",
    error: "bg-red-100 border-red-300", 
    info: "bg-blue-100 border-blue-300"
  };

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`fixed top-4 right-4 p-4 rounded-lg border-2 ${colors[type]} z-50`}
      onAnimationComplete={onComplete}
    >
      <div className="flex items-center gap-2">
        {icons[type]}
        <span className="font-medium">
          {type === "success" && "Action completed successfully!"}
          {type === "error" && "Something went wrong. Please try again."}
          {type === "info" && "Information updated."}
        </span>
      </div>
    </motion.div>
  );
};

const ProgressiveLoader = ({ progress, label }: { progress: number; label?: string }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label || "Loading..."}</span>
        <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full"
        />
      </div>
    </div>
  );
};

export default function MicroInteractionSystem() {
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | "info" | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  const showFeedback = (type: "success" | "error" | "info") => {
    setFeedbackType(type);
    setTimeout(() => setFeedbackType(null), 3000);
  };

  return (
    <div className="space-y-8 p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Interactive Components Showcase</h2>
        <p className="text-gray-600 mb-8">Experience enhanced user interactions with micro-animations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InteractiveCard className="p-6">
          <h3 className="font-semibold mb-2">Interactive Card</h3>
          <p className="text-sm text-gray-600 mb-4">Hover to see floating animation</p>
          <InteractiveBadge variant="secondary">Hover me</InteractiveBadge>
        </InteractiveCard>

        <InteractiveCard className="p-6">
          <h3 className="font-semibold mb-2">Feedback Buttons</h3>
          <div className="space-y-2">
            <InteractiveButton 
              onClick={() => showFeedback("success")}
              className="w-full"
            >
              Success Action
            </InteractiveButton>
            <InteractiveButton 
              onClick={() => showFeedback("error")}
              variant="destructive"
              className="w-full"
            >
              Error Action
            </InteractiveButton>
          </div>
        </InteractiveCard>

        <InteractiveCard className="p-6">
          <h3 className="font-semibold mb-2">Progress Loader</h3>
          <ProgressiveLoader 
            progress={loadingProgress} 
            label="Processing request"
          />
        </InteractiveCard>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MicroInteraction type="hover" effect="pulse">
          <div className="p-4 bg-emerald-100 rounded-lg text-center">
            <Heart className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
            <span className="text-sm font-medium">Pulse Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="hover" effect="bounce">
          <div className="p-4 bg-blue-100 rounded-lg text-center">
            <Star className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <span className="text-sm font-medium">Bounce Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="hover" effect="glow">
          <div className="p-4 bg-purple-100 rounded-lg text-center">
            <Sparkles className="w-6 h-6 mx-auto mb-2 text-purple-600" />
            <span className="text-sm font-medium">Glow Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="click" effect="shake">
          <div className="p-4 bg-orange-100 rounded-lg text-center cursor-pointer">
            <Target className="w-6 h-6 mx-auto mb-2 text-orange-600" />
            <span className="text-sm font-medium">Click to Shake</span>
          </div>
        </MicroInteraction>
      </div>

      <AnimatePresence>
        {feedbackType && (
          <FeedbackAnimation 
            type={feedbackType} 
            onComplete={() => setFeedbackType(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export { 
  MicroInteraction, 
  InteractiveButton, 
  InteractiveCard, 
  InteractiveBadge,
  FeedbackAnimation,
  ProgressiveLoader
};
