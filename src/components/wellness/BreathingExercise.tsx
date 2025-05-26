
import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Wind,
  Heart,
  Timer,
  Volume2,
  VolumeX
} from "lucide-react";

interface BreathingPattern {
  id: string;
  name: string;
  description: string;
  inhale: number;
  hold: number;
  exhale: number;
  cycles: number;
  benefits: string[];
}

interface BreathingExerciseProps {
  onSessionComplete?: (duration: number, pattern: string) => void;
  onStressReduction?: (level: number) => void;
}

export default function BreathingExercise({ onSessionComplete, onStressReduction }: BreathingExerciseProps) {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [phaseTime, setPhaseTime] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [heartRate, setHeartRate] = useState(72);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const breathingPatterns: BreathingPattern[] = [
    {
      id: "4-7-8",
      name: "4-7-8 Technique",
      description: "Calming technique for anxiety and sleep",
      inhale: 4,
      hold: 7,
      exhale: 8,
      cycles: 4,
      benefits: ["Reduces anxiety", "Improves sleep", "Lowers stress"]
    },
    {
      id: "box",
      name: "Box Breathing",
      description: "Equal timing for focus and calm",
      inhale: 4,
      hold: 4,
      exhale: 4,
      cycles: 8,
      benefits: ["Improves focus", "Reduces stress", "Enhances performance"]
    },
    {
      id: "triangle",
      name: "Triangle Breathing",
      description: "Simple pattern for beginners",
      inhale: 3,
      hold: 3,
      exhale: 3,
      cycles: 10,
      benefits: ["Easy to learn", "Quick stress relief", "Improves concentration"]
    },
    {
      id: "coherent",
      name: "Coherent Breathing",
      description: "5-second rhythm for heart rate variability",
      inhale: 5,
      hold: 0,
      exhale: 5,
      cycles: 12,
      benefits: ["Heart rate variability", "Emotional balance", "Nervous system regulation"]
    }
  ];

  const playBreathingSound = useCallback((phase: string) => {
    if (!isSoundEnabled) return;
    
    // Create audio context for breathing sounds
    if (typeof window !== "undefined" && window.AudioContext) {
      const audioContext = new AudioContext();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      if (phase === "inhale") {
        oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(440, audioContext.currentTime + 0.5);
      } else if (phase === "exhale") {
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(220, audioContext.currentTime + 0.5);
      }
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    }
  }, [isSoundEnabled]);

  const startExercise = (pattern: BreathingPattern) => {
    setSelectedPattern(pattern);
    setIsActive(true);
    setCurrentPhase("inhale");
    setPhaseTime(0);
    setCurrentCycle(0);
    setSessionTime(0);
  };

  const pauseExercise = () => {
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentPhase("inhale");
    setPhaseTime(0);
    setCurrentCycle(0);
    setSessionTime(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  useEffect(() => {
    if (isActive && selectedPattern) {
      intervalRef.current = setInterval(() => {
        setPhaseTime(prev => prev + 1);
        setSessionTime(prev => prev + 1);
        
        // Simulate heart rate changes during breathing
        setHeartRate(prev => {
          if (currentPhase === "inhale") return Math.min(prev + 0.5, 80);
          if (currentPhase === "exhale") return Math.max(prev - 0.8, 60);
          return prev;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, currentPhase, selectedPattern]);

  useEffect(() => {
    if (!selectedPattern || !isActive) return;

    const { inhale, hold, exhale } = selectedPattern;
    
    if (currentPhase === "inhale" && phaseTime >= inhale) {
      setCurrentPhase(hold > 0 ? "hold" : "exhale");
      setPhaseTime(0);
      if (hold === 0) playBreathingSound("exhale");
    } else if (currentPhase === "hold" && phaseTime >= hold) {
      setCurrentPhase("exhale");
      setPhaseTime(0);
      playBreathingSound("exhale");
    } else if (currentPhase === "exhale" && phaseTime >= exhale) {
      const nextCycle = currentCycle + 1;
      if (nextCycle >= selectedPattern.cycles) {
        // Session complete
        setIsActive(false);
        onSessionComplete?.(sessionTime, selectedPattern.name);
        onStressReduction?.(Math.floor(Math.random() * 30) + 20); // Simulate stress reduction
      } else {
        setCurrentCycle(nextCycle);
        setCurrentPhase("inhale");
        setPhaseTime(0);
        playBreathingSound("inhale");
      }
    }
  }, [phaseTime, currentPhase, selectedPattern, isActive, currentCycle, sessionTime, onSessionComplete, onStressReduction, playBreathingSound]);

  const getPhaseProgress = () => {
    if (!selectedPattern) return 0;
    
    const totalTime = selectedPattern.inhale + selectedPattern.hold + selectedPattern.exhale;
    const currentTotal = currentPhase === "inhale" ? phaseTime :
                        currentPhase === "hold" ? selectedPattern.inhale + phaseTime :
                        selectedPattern.inhale + selectedPattern.hold + phaseTime;
    
    return (currentTotal / totalTime) * 100;
  };

  const getSessionProgress = () => {
    if (!selectedPattern) return 0;
    return (currentCycle / selectedPattern.cycles) * 100;
  };

  const getBreathingCircleScale = () => {
    if (!selectedPattern) return 1;
    
    if (currentPhase === "inhale") {
      return 1 + (phaseTime / selectedPattern.inhale) * 0.5;
    } else if (currentPhase === "exhale") {
      return 1.5 - (phaseTime / selectedPattern.exhale) * 0.5;
    }
    return 1.5; // hold phase
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wind className="h-5 w-5 text-blue-500" />
            Breathing Exercise
          </CardTitle>
        </CardHeader>

        <CardContent>
          {!selectedPattern ? (
            <div className="space-y-4">
              <p className="text-gray-600 mb-4">
                Choose a breathing pattern to begin your mindfulness session
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {breathingPatterns.map((pattern) => (
                  <Card key={pattern.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{pattern.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{pattern.description}</p>
                      
                      <div className="flex items-center gap-2 mb-3 text-sm">
                        <span>Inhale: {pattern.inhale}s</span>
                        {pattern.hold > 0 && <span>Hold: {pattern.hold}s</span>}
                        <span>Exhale: {pattern.exhale}s</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {pattern.benefits.map((benefit, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button 
                        onClick={() => startExercise(pattern)}
                        className="w-full"
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start Exercise
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Breathing Visualization */}
              <div className="flex flex-col items-center space-y-4">
                <div 
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center transition-transform duration-1000 ease-in-out"
                  style={{ transform: `scale(${getBreathingCircleScale()})` }}
                >
                  <Wind className="h-8 w-8 text-white" />
                </div>
                
                <div className="text-center">
                  <h3 className="text-2xl font-bold capitalize">{currentPhase}</h3>
                  <p className="text-gray-600">
                    {currentPhase === "inhale" && "Breathe in slowly..."}
                    {currentPhase === "hold" && "Hold your breath..."}
                    {currentPhase === "exhale" && "Breathe out slowly..."}
                  </p>
                </div>
              </div>

              {/* Progress Indicators */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Current Phase</span>
                    <span>{phaseTime}s</span>
                  </div>
                  <Progress value={getPhaseProgress()} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Session Progress</span>
                    <span>{currentCycle}/{selectedPattern.cycles} cycles</span>
                  </div>
                  <Progress value={getSessionProgress()} className="h-2" />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <Timer className="h-5 w-5 mx-auto mb-1 text-gray-500" />
                  <p className="text-sm text-gray-600">Session Time</p>
                  <p className="font-semibold">{Math.floor(sessionTime / 60)}:{(sessionTime % 60).toString().padStart(2, '0')}</p>
                </div>
                <div>
                  <Heart className="h-5 w-5 mx-auto mb-1 text-red-500" />
                  <p className="text-sm text-gray-600">Heart Rate</p>
                  <p className="font-semibold">{Math.round(heartRate)} BPM</p>
                </div>
                <div>
                  <Wind className="h-5 w-5 mx-auto mb-1 text-blue-500" />
                  <p className="text-sm text-gray-600">Pattern</p>
                  <p className="font-semibold text-xs">{selectedPattern.name}</p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex justify-center gap-3">
                <Button
                  onClick={isActive ? pauseExercise : () => setIsActive(true)}
                  variant={isActive ? "destructive" : "default"}
                >
                  {isActive ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                  {isActive ? "Pause" : "Resume"}
                </Button>
                
                <Button onClick={resetExercise} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                
                <Button
                  onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                  variant="ghost"
                >
                  {isSoundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </Button>
              </div>

              <Button 
                onClick={() => setSelectedPattern(null)}
                variant="outline"
                className="w-full"
              >
                Choose Different Pattern
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
