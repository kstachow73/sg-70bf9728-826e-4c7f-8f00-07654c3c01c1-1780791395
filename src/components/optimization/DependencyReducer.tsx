
import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Image from 'next/image';

// Self-contained icon system to replace Lucide React
const IconSystem = {
  TrendingUp: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Target: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  Users: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Clock: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  ),
  CheckCircle: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  AlertCircle: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
  ArrowRight: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12,5 19,12 12,19" />
    </svg>
  ),
  ArrowLeft: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12,19 5,12 12,5" />
    </svg>
  ),
  Save: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
    </svg>
  ),
  Shield: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Activity: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
    </svg>
  ),
  BarChart3: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  ),
  PieChart: ({ className = "w-6 h-6", ...props }: any) => (
    <svg className={className} {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
    </svg>
  )
};

// Lightweight CSS-based animation system to replace Framer Motion
const CSSAnimations = {
  fadeIn: "animate-fade-in",
  slideUp: "animate-slide-up",
  slideDown: "animate-slide-down",
  slideLeft: "animate-slide-left",
  slideRight: "animate-slide-right",
  pulse: "animate-pulse-custom",
  bounce: "animate-bounce-custom",
  scale: "animate-scale",
  glow: "animate-glow",
  float: "animate-float",
  shake: "animate-shake"
};

// Custom form handling to replace React Hook Form
interface FormField {
  name: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio";
  label: string;
  required?: boolean;
  options?: string[];
  validation?: (value: any) => string | null;
}

interface FormData {
  [key: string]: any;
}

const useCustomForm = (fields: FormField[], onSubmit: (data: FormData) => void) => {
  const [data, setData] = useState<FormData>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const setValue = useCallback((name: string, value: any) => {
    setData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  }, [errors]);

  const setFieldTouched = useCallback((name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    
    fields.forEach(field => {
      const value = data[field.name];
      
      if (field.required && (!value || value === "")) {
        newErrors[field.name] = `${field.label} is required`;
        return;
      }
      
      if (field.validation && value) {
        const error = field.validation(value);
        if (error) {
          newErrors[field.name] = error;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [data, fields]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(data);
    }
  }, [data, validate, onSubmit]);

  return {
    data,
    errors,
    touched,
    setValue,
    setFieldTouched,
    handleSubmit,
    isValid: Object.keys(errors).length === 0
  };
};

// Lightweight analytics system to replace external services
const useLocalAnalytics = () => {
  const [events, setEvents] = useState<Array<{
    id: string;
    type: string;
    timestamp: number;
    data?: any;
  }>>([]);

  const trackEvent = useCallback((type: string, data?: any) => {
    const event = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: Date.now(),
      data
    };
    
    setEvents(prev => [...prev, event]);
    
    // Store in localStorage for persistence
    try {
      const stored = localStorage.getItem("local-analytics") || "[]";
      const existing = JSON.parse(stored);
      existing.push(event);
      
      // Keep only last 1000 events
      if (existing.length > 1000) {
        existing.splice(0, existing.length - 1000);
      }
      
      localStorage.setItem("local-analytics", JSON.stringify(existing));
    } catch (error) {
      console.warn("Failed to store analytics event:", error);
    }
  }, []);

  const getMetrics = useCallback(() => {
    const now = Date.now();
    const dayAgo = now - (24 * 60 * 60 * 1000);
    const weekAgo = now - (7 * 24 * 60 * 60 * 1000);
    
    const recentEvents = events.filter(e => e.timestamp > dayAgo);
    const weekEvents = events.filter(e => e.timestamp > weekAgo);
    
    return {
      totalEvents: events.length,
      dailyEvents: recentEvents.length,
      weeklyEvents: weekEvents.length,
      eventTypes: events.reduce((acc, event) => {
        acc[event.type] = (acc[event.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    };
  }, [events]);

  // Load stored events on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("local-analytics");
      if (stored) {
        const parsed = JSON.parse(stored);
        setEvents(parsed);
      }
    } catch (error) {
      console.warn("Failed to load stored analytics:", error);
    }
  }, []);

  return { trackEvent, getMetrics, events };
};

// Self-hosted image optimization
const OptimizedLocalImage = ({ 
  src, 
  alt, 
  width, 
  height, 
  className = "",
  ...props 
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  [key: string]: any;
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setError(true);
  }, []);

  if (error) {
    return (
      <div 
        className={`bg-gray-200 flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <span className="text-gray-500 text-sm">Image unavailable</span>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div 
          className="absolute inset-0 bg-gray-200 animate-pulse"
          style={{ width, height }}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        onLoad={handleLoad}
        onError={handleError}
        className={`${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        {...props}
      />
    </div>
  );
};

// Dependency analysis component
export default function DependencyReducer() {
  const { trackEvent, getMetrics } = useLocalAnalytics();
  const [analysisResults, setAnalysisResults] = useState<any>(null);

  const dependencies = useMemo(() => [
    { name: "framer-motion", size: "~180KB", status: "replaceable", alternative: "CSS Animations" },
    { name: "react-hook-form", size: "~45KB", status: "replaceable", alternative: "Custom Form Hook" },
    { name: "lucide-react", size: "~25KB", status: "replaceable", alternative: "Custom Icon System" },
    { name: "@hookform/resolvers", size: "~15KB", status: "replaceable", alternative: "Custom Validation" },
    { name: "zod", size: "~35KB", status: "optional", alternative: "Native Validation" },
    { name: "Google Fonts", size: "~20KB", status: "replaceable", alternative: "Self-hosted Fonts" },
    { name: "External Images", size: "Variable", status: "replaceable", alternative: "Local Assets" }
  ], []);

  const totalSavings = useMemo(() => {
    return dependencies.reduce((total, dep) => {
      const size = parseInt(dep.size.replace(/[^\d]/g, ""));
      return total + (dep.status === "replaceable" ? size : 0);
    }, 0);
  }, [dependencies]);

  const runAnalysis = useCallback(() => {
    trackEvent("dependency_analysis_run");
    
    const results = {
      totalDependencies: dependencies.length,
      replaceableDependencies: dependencies.filter(d => d.status === "replaceable").length,
      potentialSavings: `~${totalSavings}KB`,
      recommendations: [
        "Replace Framer Motion with CSS animations for 180KB savings",
        "Use custom form handling instead of React Hook Form for 45KB savings",
        "Implement custom icon system instead of Lucide React for 25KB savings",
        "Self-host Inter fonts instead of Google Fonts for 20KB savings",
        "Replace external images with optimized local assets"
      ]
    };
    
    setAnalysisResults(results);
  }, [dependencies, totalSavings, trackEvent]);

  const implementOptimizations = useCallback(() => {
    trackEvent("optimizations_implemented");
    alert("Optimizations would be implemented in a real scenario. This demo shows the analysis.");
  }, [trackEvent]);

  return (
    <div className="space-y-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IconSystem.Target className="w-6 h-6 text-emerald-600" />
            Dependency Reduction Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{dependencies.length}</div>
                <div className="text-sm text-blue-800">Total Dependencies</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {dependencies.filter(d => d.status === "replaceable").length}
                </div>
                <div className="text-sm text-orange-800">Replaceable</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">~{totalSavings}KB</div>
                <div className="text-sm text-green-800">Potential Savings</div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Dependencies Analysis:</h3>
              {dependencies.map((dep, index) => (
                <div key={dep.name} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <span className="font-medium">{dep.name}</span>
                    <span className="text-sm text-gray-600 ml-2">({dep.size})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={dep.status === "replaceable" ? "destructive" : "secondary"}>
                      {dep.status}
                    </Badge>
                    <span className="text-sm text-gray-600">{dep.alternative}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button onClick={runAnalysis} className="flex items-center gap-2">
                <IconSystem.Activity className="w-4 h-4" />
                Run Analysis
              </Button>
              <Button 
                onClick={implementOptimizations} 
                variant="outline"
                className="flex items-center gap-2"
              >
                <IconSystem.CheckCircle className="w-4 h-4" />
                Implement Optimizations
              </Button>
            </div>

            {analysisResults && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Analysis Results:</h4>
                <div className="space-y-2 text-sm">
                  <div>Total Dependencies: {analysisResults.totalDependencies}</div>
                  <div>Replaceable: {analysisResults.replaceableDependencies}</div>
                  <div>Potential Savings: {analysisResults.potentialSavings}</div>
                  <div className="mt-3">
                    <strong>Recommendations:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      {analysisResults.recommendations.map((rec: string, i: number) => (
                        <li key={i}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Implementation Examples</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">1. Custom Icon System (Replaces Lucide React)</h4>
              <div className="flex gap-2 items-center">
                <IconSystem.TrendingUp className="w-5 h-5 text-green-600" />
                <IconSystem.Target className="w-5 h-5 text-blue-600" />
                <IconSystem.Users className="w-5 h-5 text-purple-600" />
                <IconSystem.Shield className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-gray-600">Custom SVG icons - 25KB savings</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">2. CSS Animations (Replaces Framer Motion)</h4>
              <div className="space-y-2">
                <div className={`p-2 bg-blue-100 rounded ${CSSAnimations.fadeIn}`}>
                  Fade In Animation
                </div>
                <div className={`p-2 bg-green-100 rounded ${CSSAnimations.pulse}`}>
                  Pulse Animation
                </div>
                <span className="text-sm text-gray-600">CSS-based animations - 180KB savings</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">3. Local Analytics (Replaces External Services)</h4>
              <div className="text-sm text-gray-600">
                Privacy-focused, lightweight analytics system with local storage
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-2">4. Optimized Local Images</h4>
              <Image
                src="/api/placeholder/200/100"
                alt="Example optimized image"
                width={200}
                height={100}
                className="rounded"
              />
              <span className="text-sm text-gray-600">Self-hosted, optimized images</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export utilities for use throughout the app
export { 
  IconSystem, 
  CSSAnimations, 
  useCustomForm, 
  useLocalAnalytics, 
  OptimizedLocalImage 
};