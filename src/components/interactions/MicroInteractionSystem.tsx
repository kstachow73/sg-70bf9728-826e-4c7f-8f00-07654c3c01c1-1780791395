
import { useState, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconSystem, CSSAnimations } from "@/components/optimization/DependencyReducer";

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

  const elementRef = useRef<HTMLDivElement>(null);

  const getAnimationClass = useCallback(() => {
    if (disabled) return "";
    
    switch (effect) {
      case "pulse":
        return state.isHovered ? CSSAnimations.pulse : "";
      case "bounce":
        return state.isHovered ? CSSAnimations.bounce : "";
      case "glow":
        return state.isHovered ? CSSAnimations.glow : "";
      case "shake":
        return state.isClicked ? CSSAnimations.shake : "";
      case "float":
        return state.isHovered ? CSSAnimations.float : "";
      case "ripple":
        return state.isClicked ? CSSAnimations.scale : "";
      default:
        return state.isHovered ? CSSAnimations.pulse : "";
    }
  }, [effect, state.isHovered, state.isClicked, disabled]);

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

  const animationClass = getAnimationClass();

  return (
    <div
      ref={elementRef}
      onMouseEnter={() => type === "hover" && handleInteraction("isHovered")}
      onMouseLeave={() => type === "hover" && setState(prev => ({ ...prev, isHovered: false }))}
      onClick={() => type === "click" && handleInteraction("isClicked")}
      onFocus={() => type === "focus" && handleInteraction("isFocused")}
      onBlur={() => type === "focus" && setState(prev => ({ ...prev, isFocused: false }))}
      className={`transition-all duration-300 ${animationClass} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      style={{ 
        filter: state.isHovered ? `hue-rotate(10deg) brightness(1.1)` : "none",
        transformOrigin: "center"
      }}
    >
      {children}
    </div>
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
        
        {/* CSS-based ripple effect */}
        {ripples.map(ripple => (
          <div
            key={ripple.id}
            className="absolute bg-white rounded-full pointer-events-none animate-scale opacity-60"
            style={{
              left: ripple.x - 10,
              top: ripple.y - 10,
              width: 20,
              height: 20,
              animation: "scaleIn 0.6s ease-out forwards"
            }}
          />
        ))}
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
        <div
          className={`h-full w-full transition-all duration-300 ${
            isHovered 
              ? "bg-gradient-to-br from-emerald-50/50 to-green-50/50" 
              : "bg-transparent"
          }`}
        >
          {children}
        </div>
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
  const [visible, setVisible] = useState(true);

  const icons = {
    success: <IconSystem.CheckCircle className="w-6 h-6 text-green-600" />,
    error: <IconSystem.AlertCircle className="w-6 h-6 text-red-600" />,
    info: <IconSystem.Activity className="w-6 h-6 text-blue-600" />
  };

  const colors = {
    success: "bg-green-100 border-green-300",
    error: "bg-red-100 border-red-300", 
    info: "bg-blue-100 border-blue-300"
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed top-4 right-4 p-4 rounded-lg border-2 ${colors[type]} z-50 ${CSSAnimations.slideDown}`}
    >
      <div className="flex items-center gap-2">
        {icons[type]}
        <span className="font-medium">
          {type === "success" && "Action completed successfully!"}
          {type === "error" && "Something went wrong. Please try again."}
          {type === "info" && "Information updated."}
        </span>
      </div>
    </div>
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
        <div
          className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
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
        <h2 className="text-2xl font-bold mb-4">Self-Contained Interactive Components</h2>
        <p className="text-gray-600 mb-8">Experience enhanced user interactions with CSS-based animations (No external dependencies)</p>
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
            <IconSystem.CheckCircle className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
            <span className="text-sm font-medium">Pulse Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="hover" effect="bounce">
          <div className="p-4 bg-blue-100 rounded-lg text-center">
            <IconSystem.Activity className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <span className="text-sm font-medium">Bounce Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="hover" effect="glow">
          <div className="p-4 bg-purple-100 rounded-lg text-center">
            <IconSystem.Target className="w-6 h-6 mx-auto mb-2 text-purple-600" />
            <span className="text-sm font-medium">Glow Effect</span>
          </div>
        </MicroInteraction>

        <MicroInteraction type="click" effect="shake">
          <div className="p-4 bg-orange-100 rounded-lg text-center cursor-pointer">
            <IconSystem.TrendingUp className="w-6 h-6 mx-auto mb-2 text-orange-600" />
            <span className="text-sm font-medium">Click to Shake</span>
          </div>
        </MicroInteraction>
      </div>

      {feedbackType && (
        <FeedbackAnimation 
          type={feedbackType} 
          onComplete={() => setFeedbackType(null)}
        />
      )}

      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
        <h4 className="font-semibold text-green-800 mb-2">✅ Dependency-Free Benefits:</h4>
        <ul className="text-sm text-green-700 space-y-1">
          <li>• No Framer Motion dependency (180KB savings)</li>
          <li>• No Lucide React dependency (25KB savings)</li>
          <li>• Pure CSS animations for better performance</li>
          <li>• Custom icon system with only needed icons</li>
          <li>• Reduced bundle size and faster loading</li>
        </ul>
      </div>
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
