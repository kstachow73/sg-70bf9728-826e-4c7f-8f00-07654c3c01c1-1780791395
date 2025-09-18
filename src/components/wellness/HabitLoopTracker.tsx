
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Target, TrendingUp, RotateCcw, Plus, Trash2, Edit3, CheckCircle } from "lucide-react";

interface HabitEntry {
  id: string;
  name: string;
  cue: string;
  routine: string;
  reward: string;
  category: "health" | "productivity" | "social" | "personal" | "other";
  targetFrequency: "daily" | "weekly" | "monthly";
  createdDate: string;
  completions: { date: string; completed: boolean; notes?: string }[];
}

interface HabitStats {
  totalHabits: number;
  activeStreak: number;
  completionRate: number;
  bestStreak: number;
  weeklyProgress: number;
}

export default function HabitLoopTracker() {
  const [habits, setHabits] = useState<HabitEntry[]>([]);
  const [isAddingHabit, setIsAddingHabit] = useState(false);
  const [editingHabit, setEditingHabit] = useState<string | null>(null);
  const [newHabit, setNewHabit] = useState({
    name: "",
    cue: "",
    routine: "",
    reward: "",
    category: "health" as const,
    targetFrequency: "daily" as const
  });

  // Load habits from localStorage on component mount
  useEffect(() => {
    const savedHabits = localStorage.getItem("habitLoopTracker");
    if (savedHabits) {
      try {
        setHabits(JSON.parse(savedHabits));
      } catch (error) {
        console.error("Error loading habits from localStorage:", error);
      }
    }
  }, []);

  // Save habits to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem("habitLoopTracker", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!newHabit.name.trim() || !newHabit.routine.trim()) return;
    
    const habit: HabitEntry = {
      id: Date.now().toString(),
      ...newHabit,
      createdDate: new Date().toISOString().split('T')[0],
      completions: []
    };
    
    setHabits(prev => [...prev, habit]);
    setNewHabit({
      name: "",
      cue: "",
      routine: "",
      reward: "",
      category: "health",
      targetFrequency: "daily"
    });
    setIsAddingHabit(false);
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== id));
  };

  const toggleHabitCompletion = (habitId: string, date: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const existingCompletion = habit.completions.find(c => c.date === date);
        if (existingCompletion) {
          return {
            ...habit,
            completions: habit.completions.map(c => 
              c.date === date ? { ...c, completed: !c.completed } : c
            )
          };
        } else {
          return {
            ...habit,
            completions: [...habit.completions, { date, completed: true }]
          };
        }
      }
      return habit;
    }));
  };

  const getHabitStats = (): HabitStats => {
    const today = new Date().toISOString().split('T')[0];
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    const totalHabits = habits.length;
    
    // Calculate completion rates and streaks
    let totalCompletions = 0;
    let totalPossible = 0;
    let weeklyCompletions = 0;
    let weeklyPossible = habits.length * 7;

    habits.forEach(habit => {
      // Weekly progress
      last7Days.forEach(date => {
        const completion = habit.completions.find(c => c.date === date);
        if (completion?.completed) weeklyCompletions++;
      });

      // Overall stats
      const daysSinceCreation = Math.floor(
        (new Date().getTime() - new Date(habit.createdDate).getTime()) / (1000 * 60 * 60 * 24)
      ) + 1;
      
      totalPossible += daysSinceCreation;
      totalCompletions += habit.completions.filter(c => c.completed).length;
    });

    const completionRate = totalPossible > 0 ? (totalCompletions / totalPossible) * 100 : 0;
    const weeklyProgress = weeklyPossible > 0 ? (weeklyCompletions / weeklyPossible) * 100 : 0;

    // Calculate current streak (simplified)
    const activeStreak = 0; // Would need more complex logic for accurate streak calculation
    const bestStreak = 0;

    return {
      totalHabits,
      activeStreak,
      completionRate,
      bestStreak,
      weeklyProgress
    };
  };

  const getTodayCompletions = () => {
    const today = new Date().toISOString().split('T')[0];
    return habits.map(habit => ({
      ...habit,
      completedToday: habit.completions.some(c => c.date === today && c.completed)
    }));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "health": return "bg-green-100 text-green-800 border-green-300";
      case "productivity": return "bg-blue-100 text-blue-800 border-blue-300";
      case "social": return "bg-purple-100 text-purple-800 border-purple-300";
      case "personal": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const stats = getHabitStats();
  const todayHabits = getTodayCompletions();
  const today = new Date().toISOString().split('T')[0];

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
          <RotateCcw className="w-6 h-6" />
          Habit Loop Tracker
        </CardTitle>
        <p className="text-center text-sm text-sage-600">
          Track habits using the Cue-Routine-Reward framework
        </p>
      </CardHeader>
      
      <CardContent className="p-6">
        <Tabs defaultValue="today" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="habits">All Habits</TabsTrigger>
            <TabsTrigger value="stats">Statistics</TabsTrigger>
            <TabsTrigger value="add">Add Habit</TabsTrigger>
          </TabsList>

          {/* Today's Habits */}
          <TabsContent value="today" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Today's Habits</h3>
              <div className="text-sm text-gray-600">
                {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
            
            {todayHabits.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No habits yet. Add your first habit to get started!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayHabits.map((habit) => (
                  <Card key={habit.id} className={`transition-all ${habit.completedToday ? 'bg-green-50 border-green-200' : 'hover:shadow-md'}`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-lg">{habit.name}</h4>
                            <Badge className={`text-xs ${getCategoryColor(habit.category)}`}>
                              {habit.category}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                            <div>
                              <span className="font-medium text-gray-800">Cue:</span> {habit.cue || "Not specified"}
                            </div>
                            <div>
                              <span className="font-medium text-gray-800">Routine:</span> {habit.routine}
                            </div>
                            <div>
                              <span className="font-medium text-gray-800">Reward:</span> {habit.reward || "Not specified"}
                            </div>
                          </div>
                        </div>
                        
                        <Button
                          onClick={() => toggleHabitCompletion(habit.id, today)}
                          variant={habit.completedToday ? "default" : "outline"}
                          size="sm"
                          className={`ml-4 ${habit.completedToday ? 'bg-green-600 hover:bg-green-700' : ''}`}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {habit.completedToday ? 'Completed' : 'Mark Done'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            
            {/* Daily Progress */}
            {todayHabits.length > 0 && (
              <Card className="bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Today's Progress</span>
                    <span className="text-sm text-gray-600">
                      {todayHabits.filter(h => h.completedToday).length} / {todayHabits.length} completed
                    </span>
                  </div>
                  <Progress 
                    value={(todayHabits.filter(h => h.completedToday).length / todayHabits.length) * 100} 
                    className="h-3"
                  />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* All Habits Management */}
          <TabsContent value="habits" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">All Habits</h3>
              <Button onClick={() => setIsAddingHabit(true)} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Habit
              </Button>
            </div>

            <div className="space-y-4">
              {habits.map((habit) => (
                <Card key={habit.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h4 className="font-semibold text-lg">{habit.name}</h4>
                          <Badge className={`text-xs ${getCategoryColor(habit.category)}`}>
                            {habit.category}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {habit.targetFrequency}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-800">Cue:</span>
                            <p className="text-gray-600">{habit.cue || "Not specified"}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-800">Routine:</span>
                            <p className="text-gray-600">{habit.routine}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-800">Reward:</span>
                            <p className="text-gray-600">{habit.reward || "Not specified"}</p>
                          </div>
                        </div>
                        
                        <div className="mt-3 text-xs text-gray-500">
                          Created: {new Date(habit.createdDate).toLocaleDateString()} • 
                          Completions: {habit.completions.filter(c => c.completed).length}
                        </div>
                      </div>
                      
                      <div className="flex gap-2 ml-4">
                        <Button
                          onClick={() => setEditingHabit(habit.id)}
                          variant="outline"
                          size="sm"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => deleteHabit(habit.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700 border-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Statistics */}
          <TabsContent value="stats" className="space-y-6">
            <h3 className="text-lg font-semibold">Habit Statistics</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-sage-700">{stats.totalHabits}</div>
                  <div className="text-sm text-gray-600">Total Habits</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-700">{Math.round(stats.completionRate)}%</div>
                  <div className="text-sm text-gray-600">Overall Rate</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-700">{Math.round(stats.weeklyProgress)}%</div>
                  <div className="text-sm text-gray-600">This Week</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-700">{stats.activeStreak}</div>
                  <div className="text-sm text-gray-600">Current Streak</div>
                </CardContent>
              </Card>
            </div>

            {/* Habit Loop Education */}
            <Card className="bg-blue-50">
              <CardContent className="p-6">
                <h4 className="font-semibold text-blue-900 mb-4">Understanding the Habit Loop</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-800 font-bold">1</span>
                    </div>
                    <h5 className="font-semibold text-blue-800 mb-2">Cue</h5>
                    <p className="text-sm text-blue-700">The trigger that initiates the habit. It could be a time, location, emotion, or preceding action.</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-800 font-bold">2</span>
                    </div>
                    <h5 className="font-semibold text-blue-800 mb-2">Routine</h5>
                    <p className="text-sm text-blue-700">The behavior or action itself. This is the habit you want to build or change.</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-blue-800 font-bold">3</span>
                    </div>
                    <h5 className="font-semibold text-blue-800 mb-2">Reward</h5>
                    <p className="text-sm text-blue-700">The benefit you gain from doing the behavior. This reinforces the habit loop.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add New Habit */}
          <TabsContent value="add" className="space-y-6">
            <h3 className="text-lg font-semibold">Create New Habit</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Habit Name *</label>
                <Input
                  value={newHabit.name}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Morning Exercise, Read 20 minutes"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={newHabit.category}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="health">Health & Fitness</option>
                    <option value="productivity">Productivity</option>
                    <option value="social">Social</option>
                    <option value="personal">Personal Development</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Target Frequency</label>
                  <select
                    value={newHabit.targetFrequency}
                    onChange={(e) => setNewHabit(prev => ({ ...prev, targetFrequency: e.target.value as any }))}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Cue (Trigger)</label>
                <Input
                  value={newHabit.cue}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, cue: e.target.value }))}
                  placeholder="e.g., After I wake up, When I see my workout clothes"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Routine (Action) *</label>
                <Textarea
                  value={newHabit.routine}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, routine: e.target.value }))}
                  placeholder="Describe the specific action or behavior"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Reward (Benefit)</label>
                <Input
                  value={newHabit.reward}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, reward: e.target.value }))}
                  placeholder="e.g., Feel energized, Listen to podcast, Sense of accomplishment"
                />
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={addHabit}
                  disabled={!newHabit.name.trim() || !newHabit.routine.trim()}
                  className="bg-sage-600 hover:bg-sage-700"
                >
                  Create Habit
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setNewHabit({
                    name: "",
                    cue: "",
                    routine: "",
                    reward: "",
                    category: "health",
                    targetFrequency: "daily"
                  })}
                >
                  Clear Form
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
