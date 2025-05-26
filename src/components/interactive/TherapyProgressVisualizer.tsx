
import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, TrendingUp, Target, Award, Plus, Edit, Trash2, Download, Share2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Goal {
  id: string;
  title: string;
  description: string;
  category: "emotional" | "behavioral" | "cognitive" | "social" | "physical";
  targetDate: string;
  progress: number;
  milestones: Milestone[];
  createdAt: string;
  status: "active" | "completed" | "paused";
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  completedDate?: string;
  notes?: string;
}

interface SessionNote {
  id: string;
  date: string;
  mood: number;
  energy: number;
  anxiety: number;
  notes: string;
  goals: string[];
  achievements: string[];
}

interface ProgressMetrics {
  overallProgress: number;
  completedGoals: number;
  totalGoals: number;
  averageMood: number;
  moodTrend: "improving" | "stable" | "declining";
  streakDays: number;
}

const goalCategories = [
  { value: "emotional", label: "Emotional Regulation", color: "bg-blue-500" },
  { value: "behavioral", label: "Behavioral Changes", color: "bg-green-500" },
  { value: "cognitive", label: "Thought Patterns", color: "bg-purple-500" },
  { value: "social", label: "Relationships", color: "bg-orange-500" },
  { value: "physical", label: "Physical Wellness", color: "bg-red-500" }
];

export default function TherapyProgressVisualizer() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [sessionNotes, setSessionNotes] = useState<SessionNote[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "goals" | "sessions" | "insights">("overview");
  const [showAddGoal, setShowAddGoal] = useState<boolean>(false);
  const [showAddSession, setShowAddSession] = useState<boolean>(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "emotional" as Goal["category"],
    targetDate: "",
    milestones: [] as Omit<Milestone, "id">[]
  });

  const [newSession, setNewSession] = useState({
    date: new Date().toISOString().split('T')[0],
    mood: 5,
    energy: 5,
    anxiety: 5,
    notes: "",
    goals: [] as string[],
    achievements: [] as string[]
  });

  const progressMetrics = useMemo((): ProgressMetrics => {
    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.status === "completed").length;
    const overallProgress = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

    const recentSessions = sessionNotes.slice(-7);
    const averageMood = recentSessions.length > 0 
      ? recentSessions.reduce((sum, s) => sum + s.mood, 0) / recentSessions.length 
      : 0;

    let moodTrend: "improving" | "stable" | "declining" = "stable";
    if (recentSessions.length >= 3) {
      const firstHalf = recentSessions.slice(0, Math.floor(recentSessions.length / 2));
      const secondHalf = recentSessions.slice(Math.floor(recentSessions.length / 2));
      const firstAvg = firstHalf.reduce((sum, s) => sum + s.mood, 0) / firstHalf.length;
      const secondAvg = secondHalf.reduce((sum, s) => sum + s.mood, 0) / secondHalf.length;
      
      if (secondAvg > firstAvg + 0.5) moodTrend = "improving";
      else if (secondAvg < firstAvg - 0.5) moodTrend = "declining";
    }

    const streakDays = calculateStreakDays();

    return {
      overallProgress,
      completedGoals,
      totalGoals,
      averageMood,
      moodTrend,
      streakDays
    };
  }, [goals, sessionNotes]);

  const calculateStreakDays = (): number => {
    const sortedSessions = sessionNotes
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    let streak = 0;
    let currentDate = new Date();
    
    for (const session of sortedSessions) {
      const sessionDate = new Date(session.date);
      const daysDiff = Math.floor((currentDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === streak) {
        streak++;
        currentDate = sessionDate;
      } else {
        break;
      }
    }
    
    return streak;
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedGoals = localStorage.getItem("therapy-goals");
    const savedSessions = localStorage.getItem("therapy-sessions");
    
    if (savedGoals) {
      try {
        setGoals(JSON.parse(savedGoals));
      } catch (error) {
        console.error("Failed to load goals:", error);
      }
    }
    
    if (savedSessions) {
      try {
        setSessionNotes(JSON.parse(savedSessions));
      } catch (error) {
        console.error("Failed to load sessions:", error);
      }
    }
  };

  const saveData = (updatedGoals?: Goal[], updatedSessions?: SessionNote[]) => {
    if (updatedGoals) {
      localStorage.setItem("therapy-goals", JSON.stringify(updatedGoals));
      setGoals(updatedGoals);
    }
    if (updatedSessions) {
      localStorage.setItem("therapy-sessions", JSON.stringify(updatedSessions));
      setSessionNotes(updatedSessions);
    }
  };

  const addGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      category: newGoal.category,
      targetDate: newGoal.targetDate,
      progress: 0,
      milestones: newGoal.milestones.map(m => ({
        ...m,
        id: Date.now().toString() + Math.random(),
        completed: false
      })),
      createdAt: new Date().toISOString(),
      status: "active"
    };

    const updatedGoals = [...goals, goal];
    saveData(updatedGoals);
    
    setNewGoal({
      title: "",
      description: "",
      category: "emotional",
      targetDate: "",
      milestones: []
    });
    setShowAddGoal(false);
  };

  const updateGoalProgress = (goalId: string, progress: number) => {
    const updatedGoals = goals.map(goal => 
      goal.id === goalId 
        ? { 
            ...goal, 
            progress,
            status: progress >= 100 ? "completed" as const : goal.status
          }
        : goal
    );
    saveData(updatedGoals);
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    const updatedGoals = goals.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(milestone =>
          milestone.id === milestoneId
            ? {
                ...milestone,
                completed: !milestone.completed,
                completedDate: !milestone.completed ? new Date().toISOString() : undefined
              }
            : milestone
        );
        
        const completedCount = updatedMilestones.filter(m => m.completed).length;
        const progress = updatedMilestones.length > 0 
          ? (completedCount / updatedMilestones.length) * 100 
          : 0;

        return {
          ...goal,
          milestones: updatedMilestones,
          progress,
          status: progress >= 100 ? "completed" as const : goal.status
        };
      }
      return goal;
    });
    
    saveData(updatedGoals);
  };

  const addSession = () => {
    if (!newSession.notes.trim()) return;

    const session: SessionNote = {
      id: Date.now().toString(),
      date: newSession.date,
      mood: newSession.mood,
      energy: newSession.energy,
      anxiety: newSession.anxiety,
      notes: newSession.notes,
      goals: newSession.goals,
      achievements: newSession.achievements
    };

    const updatedSessions = [...sessionNotes, session].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    saveData(undefined, updatedSessions);
    
    setNewSession({
      date: new Date().toISOString().split('T')[0],
      mood: 5,
      energy: 5,
      anxiety: 5,
      notes: "",
      goals: [],
      achievements: []
    });
    setShowAddSession(false);
  };

  const exportData = () => {
    const data = {
      goals,
      sessionNotes,
      metrics: progressMetrics,
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `therapy-progress-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareProgress = async () => {
    const shareText = `My Therapy Progress Summary:
Goals Completed: ${progressMetrics.completedGoals}/${progressMetrics.totalGoals}
Overall Progress: ${Math.round(progressMetrics.overallProgress)}%
Average Mood: ${progressMetrics.averageMood.toFixed(1)}/10
Mood Trend: ${progressMetrics.moodTrend}
Current Streak: ${progressMetrics.streakDays} days`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Therapy Progress",
          text: shareText
        });
      } catch (error) {
        console.log("Share failed:", error);
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Progress summary copied to clipboard!");
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-sage-600" />
              <div>
                <p className="text-sm text-muted-foreground">Goals Progress</p>
                <p className="text-2xl font-bold">{Math.round(progressMetrics.overallProgress)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Completed Goals</p>
                <p className="text-2xl font-bold">{progressMetrics.completedGoals}/{progressMetrics.totalGoals}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className={`h-5 w-5 ${
                progressMetrics.moodTrend === "improving" ? "text-green-600" :
                progressMetrics.moodTrend === "declining" ? "text-red-600" : "text-yellow-600"
              }`} />
              <div>
                <p className="text-sm text-muted-foreground">Average Mood</p>
                <p className="text-2xl font-bold">{progressMetrics.averageMood.toFixed(1)}/10</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold">{progressMetrics.streakDays} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {goals.slice(0, 3).map(goal => (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">{goal.title}</h4>
                  <Badge variant={goal.status === "completed" ? "default" : "secondary"}>
                    {goal.status}
                  </Badge>
                </div>
                <Progress value={goal.progress} className="h-2" />
                <p className="text-sm text-muted-foreground">{Math.round(goal.progress)}% complete</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderGoals = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Therapy Goals</h3>
        <Button onClick={() => setShowAddGoal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {showAddGoal && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Goal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="goal-title">Goal Title</Label>
              <Input
                id="goal-title"
                value={newGoal.title}
                onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter your therapy goal"
              />
            </div>

            <div>
              <Label htmlFor="goal-description">Description</Label>
              <Textarea
                id="goal-description"
                value={newGoal.description}
                onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe what you want to achieve"
                rows={3}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="goal-category">Category</Label>
                <Select value={newGoal.category} onValueChange={(value: Goal["category"]) => 
                  setNewGoal(prev => ({ ...prev, category: value }))
                }>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {goalCategories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="goal-target-date">Target Date</Label>
                <Input
                  id="goal-target-date"
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, targetDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={addGoal}>Add Goal</Button>
              <Button variant="outline" onClick={() => setShowAddGoal(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {goals.map(goal => (
          <Card key={goal.id}>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">{goal.title}</h4>
                    <p className="text-sm text-muted-foreground">{goal.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {goalCategories.find(c => c.value === goal.category)?.label}
                    </Badge>
                    <Badge variant={goal.status === "completed" ? "default" : "secondary"}>
                      {goal.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Progress</span>
                    <span className="text-sm font-medium">{Math.round(goal.progress)}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>

                {goal.milestones.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Milestones</h5>
                    {goal.milestones.map(milestone => (
                      <div key={milestone.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={milestone.completed}
                          onChange={() => toggleMilestone(goal.id, milestone.id)}
                          className="rounded"
                        />
                        <span className={`text-sm ${milestone.completed ? "line-through text-muted-foreground" : ""}`}>
                          {milestone.title}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {goal.targetDate && (
                  <p className="text-sm text-muted-foreground">
                    Target: {new Date(goal.targetDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Therapy Progress Tracker
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                Track your therapy goals, sessions, and overall progress
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={exportData}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" onClick={shareProgress}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex gap-1 mb-6 border-b">
            {[
              { id: "overview", label: "Overview" },
              { id: "goals", label: "Goals" },
              { id: "sessions", label: "Sessions" },
              { id: "insights", label: "Insights" }
            ].map(tab => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-sage-600"
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {activeTab === "overview" && renderOverview()}
          {activeTab === "goals" && renderGoals()}
          {activeTab === "sessions" && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Session tracking coming soon...</p>
            </div>
          )}
          {activeTab === "insights" && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Progress insights coming soon...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
