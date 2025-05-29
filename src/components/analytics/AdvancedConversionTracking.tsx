
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Target, 
  Users, 
  Clock, 
  MousePointer, 
  Eye,
  Phone,
  Calendar,
  Mail,
  Download,
  Share2,
  BarChart3,
  PieChart,
  Activity
} from "lucide-react";

interface ConversionEvent {
  id: string;
  type: "page_view" | "button_click" | "form_submit" | "phone_call" | "email_click" | "download" | "appointment_book";
  timestamp: number;
  element?: string;
  page: string;
  value?: number;
  metadata?: Record<string, any>;
}

interface ConversionFunnel {
  step: string;
  visitors: number;
  conversions: number;
  rate: number;
}

interface HeatmapData {
  x: number;
  y: number;
  intensity: number;
  element?: string;
}

interface UserSession {
  id: string;
  startTime: number;
  endTime?: number;
  pageViews: number;
  events: ConversionEvent[];
  converted: boolean;
  conversionValue?: number;
}

const useConversionTracking = () => {
  const [events, setEvents] = useState<ConversionEvent[]>([]);
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [currentSession, setCurrentSession] = useState<UserSession | null>(null);
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([]);

  const sessionId = useRef<string>(Math.random().toString(36).substr(2, 9));

  const trackEvent = useCallback((
    type: ConversionEvent["type"],
    element?: string,
    value?: number,
    metadata?: Record<string, any>
  ) => {
    const event: ConversionEvent = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: Date.now(),
      element,
      page: window.location.pathname,
      value,
      metadata
    };

    setEvents(prev => [...prev, event]);

    // Update current session
    setCurrentSession(prev => {
      if (!prev) {
        const newSession: UserSession = {
          id: sessionId.current,
          startTime: Date.now(),
          pageViews: 1,
          events: [event],
          converted: type === "appointment_book" || type === "form_submit"
        };
        return newSession;
      }

      return {
        ...prev,
        events: [...prev.events, event],
        converted: prev.converted || type === "appointment_book" || type === "form_submit",
        conversionValue: type === "appointment_book" ? 100 : prev.conversionValue
      };
    });

    // Send to analytics service
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", type, {
        event_category: "conversion",
        event_label: element,
        value: value
      });
    }
  }, []);

  const trackHeatmap = useCallback((x: number, y: number, element?: string) => {
    setHeatmapData(prev => {
      const existing = prev.find(point => 
        Math.abs(point.x - x) < 50 && Math.abs(point.y - y) < 50
      );

      if (existing) {
        return prev.map(point => 
          point === existing 
            ? { ...point, intensity: point.intensity + 1 }
            : point
        );
      }

      return [...prev, { x, y, intensity: 1, element }];
    });
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const element = target.tagName.toLowerCase();
      const text = target.textContent?.slice(0, 50) || "";
      
      trackEvent("button_click", `${element}: ${text}`);
      trackHeatmap(e.clientX, e.clientY, element);
    };

    const handlePageView = () => {
      trackEvent("page_view");
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("load", handlePageView);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("load", handlePageView);
    };
  }, [trackEvent, trackHeatmap]);

  return {
    events,
    sessions,
    currentSession,
    heatmapData,
    trackEvent,
    trackHeatmap
  };
};

const ConversionFunnelChart = ({ data }: { data: ConversionFunnel[] }) => {
  const maxVisitors = Math.max(...data.map(step => step.visitors));

  return (
    <div className="space-y-4">
      {data.map((step, index) => (
        <motion.div
          key={step.step}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">{step.step}</span>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{step.conversions} conversions</Badge>
              <Badge variant={step.rate > 50 ? "default" : "destructive"}>
                {step.rate.toFixed(1)}%
              </Badge>
            </div>
          </div>
          
          <div className="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step.visitors / maxVisitors) * 100}%` }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step.conversions / maxVisitors) * 100}%` }}
              transition={{ duration: 1, delay: index * 0.2 }}
              className="absolute top-0 h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
            />
          </div>
          
          <div className="flex justify-between text-sm text-gray-600 mt-1">
            <span>{step.visitors} visitors</span>
            <span>{step.conversions} converted</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const HeatmapVisualization = ({ data }: { data: HeatmapData[] }) => {
  const maxIntensity = Math.max(...data.map(point => point.intensity));

  return (
    <div className="relative w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {data.map((point, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: point.intensity / maxIntensity }}
            className="absolute w-8 h-8 rounded-full bg-red-500 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(point.x / window.innerWidth) * 100}%`,
              top: `${(point.y / window.innerHeight) * 100}%`,
              backgroundColor: `rgba(239, 68, 68, ${point.intensity / maxIntensity})`
            }}
          />
        ))}
      </div>
      
      <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-red-500 rounded-full opacity-30" />
          <span>Low activity</span>
          <div className="w-3 h-3 bg-red-500 rounded-full opacity-100" />
          <span>High activity</span>
        </div>
      </div>
    </div>
  );
};

const RealTimeMetrics = ({ events }: { events: ConversionEvent[] }) => {
  const [metrics, setMetrics] = useState({
    pageViews: 0,
    buttonClicks: 0,
    formSubmissions: 0,
    phoneClicks: 0,
    appointmentBooks: 0
  });

  useEffect(() => {
    const newMetrics = events.reduce((acc, event) => {
      switch (event.type) {
        case "page_view":
          acc.pageViews++;
          break;
        case "button_click":
          acc.buttonClicks++;
          break;
        case "form_submit":
          acc.formSubmissions++;
          break;
        case "phone_call":
          acc.phoneClicks++;
          break;
        case "appointment_book":
          acc.appointmentBooks++;
          break;
      }
      return acc;
    }, {
      pageViews: 0,
      buttonClicks: 0,
      formSubmissions: 0,
      phoneClicks: 0,
      appointmentBooks: 0
    });

    setMetrics(newMetrics);
  }, [events]);

  const metricCards = [
    { label: "Page Views", value: metrics.pageViews, icon: Eye, color: "blue" },
    { label: "Button Clicks", value: metrics.buttonClicks, icon: MousePointer, color: "green" },
    { label: "Form Submissions", value: metrics.formSubmissions, icon: Mail, color: "purple" },
    { label: "Phone Clicks", value: metrics.phoneClicks, icon: Phone, color: "orange" },
    { label: "Appointments", value: metrics.appointmentBooks, icon: Calendar, color: "red" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {metricCards.map((metric, index) => (
        <motion.div
          key={metric.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{metric.label}</p>
                  <motion.p
                    key={metric.value}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="text-2xl font-bold"
                  >
                    {metric.value}
                  </motion.p>
                </div>
                <metric.icon className={`w-8 h-8 text-${metric.color}-500`} />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

const ConversionGoals = () => {
  const [goals] = useState([
    { name: "Monthly Appointments", current: 45, target: 60, unit: "bookings" },
    { name: "Form Submissions", current: 120, target: 150, unit: "submissions" },
    { name: "Phone Inquiries", current: 28, target: 40, unit: "calls" },
    { name: "Email Signups", current: 85, target: 100, unit: "signups" }
  ]);

  return (
    <div className="space-y-4">
      {goals.map((goal, index) => (
        <motion.div
          key={goal.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-4 border rounded-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium">{goal.name}</h4>
            <Badge variant={goal.current >= goal.target ? "default" : "secondary"}>
              {goal.current}/{goal.target} {goal.unit}
            </Badge>
          </div>
          
          <Progress 
            value={(goal.current / goal.target) * 100} 
            className="h-2"
          />
          
          <div className="flex justify-between text-sm text-gray-600 mt-1">
            <span>{((goal.current / goal.target) * 100).toFixed(1)}% complete</span>
            <span>{goal.target - goal.current} remaining</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function AdvancedConversionTracking() {
  const { events, sessions, currentSession, heatmapData, trackEvent } = useConversionTracking();
  const [activeTab, setActiveTab] = useState<"overview" | "funnel" | "heatmap" | "goals">("overview");

  const funnelData: ConversionFunnel[] = [
    { step: "Landing Page", visitors: 1000, conversions: 800, rate: 80 },
    { step: "Services Page", visitors: 800, conversions: 400, rate: 50 },
    { step: "Contact Form", visitors: 400, conversions: 120, rate: 30 },
    { step: "Form Submission", visitors: 120, conversions: 45, rate: 37.5 },
    { step: "Appointment Booked", visitors: 45, conversions: 32, rate: 71.1 }
  ];

  const handleTestConversion = (type: ConversionEvent["type"]) => {
    trackEvent(type, "Test Button", type === "appointment_book" ? 100 : undefined);
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
            Conversion Tracking Dashboard
          </h2>
          <p className="text-gray-600">Monitor and optimize your website's conversion performance</p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={activeTab === "overview" ? "default" : "outline"}
            onClick={() => setActiveTab("overview")}
            size="sm"
          >
            <Activity className="w-4 h-4 mr-2" />
            Overview
          </Button>
          <Button
            variant={activeTab === "funnel" ? "default" : "outline"}
            onClick={() => setActiveTab("funnel")}
            size="sm"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Funnel
          </Button>
          <Button
            variant={activeTab === "heatmap" ? "default" : "outline"}
            onClick={() => setActiveTab("heatmap")}
            size="sm"
          >
            <Target className="w-4 h-4 mr-2" />
            Heatmap
          </Button>
          <Button
            variant={activeTab === "goals" ? "default" : "outline"}
            onClick={() => setActiveTab("goals")}
            size="sm"
          >
            <PieChart className="w-4 h-4 mr-2" />
            Goals
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <RealTimeMetrics events={events} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Current Session
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {currentSession ? (
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Session ID:</span>
                        <code className="text-sm bg-gray-100 px-2 py-1 rounded">
                          {currentSession.id}
                        </code>
                      </div>
                      <div className="flex justify-between">
                        <span>Page Views:</span>
                        <span>{currentSession.pageViews}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Events:</span>
                        <span>{currentSession.events.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Converted:</span>
                        <Badge variant={currentSession.converted ? "default" : "secondary"}>
                          {currentSession.converted ? "Yes" : "No"}
                        </Badge>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-500">No active session</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Test Conversions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Button
                      onClick={() => handleTestConversion("form_submit")}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Test Form Submission
                    </Button>
                    <Button
                      onClick={() => handleTestConversion("phone_call")}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Test Phone Click
                    </Button>
                    <Button
                      onClick={() => handleTestConversion("appointment_book")}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Test Appointment Booking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {activeTab === "funnel" && (
          <motion.div
            key="funnel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Conversion Funnel Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <ConversionFunnelChart data={funnelData} />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "heatmap" && (
          <motion.div
            key="heatmap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Click Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <HeatmapVisualization data={heatmapData} />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === "goals" && (
          <motion.div
            key="goals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Conversion Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <ConversionGoals />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { useConversionTracking };
