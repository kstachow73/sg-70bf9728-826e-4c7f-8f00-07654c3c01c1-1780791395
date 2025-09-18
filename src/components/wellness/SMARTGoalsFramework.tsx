
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Calendar, CheckCircle, TrendingUp, Plus, Edit3, Trash2 } from "lucide-react";

interface SMARTGoal {
  id: string;
  title: string;
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timeBound: string;
  category: "health" | "career" | "personal" | "financial" | "relationships" | "education";
  priority: "high" | "medium" | "low";
  status: "not-started" | "in-progress" | "completed" | "paused";
  createdDate: string;
  targetDate?: string;
  progress: number;
  milestones: { id: string; description: string; completed: boolean; date?: string }[];
}

interface GoalStats {
  totalGoals: number;
  completedGoals: number;
  inProgressGoals: number;
  completionRate: number;
  avgProgress: number;
}

export default function SMARTGoalsFramework() {
  const [goals, setGoals] = useState<SMARTGoal[]>([]);
  const [isCreatingGoal, setIsCreatingGoal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<string | null>(null);
  const [newGoal, setNewGoal] = useState({
    title: "",
    specific: "",
    measurable: "",
    achievable: "",
    relevant: "",
    timeBound: "",
    category: "personal" as const,
    priority: "medium" as const,
    targetDate: ""
  });

  // Load goals from localStorage
  useEffect(() => {
    const savedGoals = localStorage.getItem("smartGoals");
    if (savedGoals) {
      try {
        setGoals(JSON.parse(savedGoals));
      } catch (error) {
        console.error("Error loading goals from localStorage:", error);
      }
    }
  }, []);

  // Save goals to localStorage
  useEffect(() => {
    localStorage.setItem("smartGoals", JSON.stringify(goals));
  }, [goals]);

  const createGoal = () => {
    if (!newGoal.title.trim() || !newGoal.specific.trim()) return;

    const goal: SMARTGoal = {
      id: Date.now().toString(),
      ...newGoal,
      status: "not-started",
      createdDate: new Date().toISOString().split('T')[0],
      progress: 0,
      milestones: []
    };

    setGoals(prev => [...prev, goal]);
    setNewGoal({
      title: "",
      specific: "",
      measurable: "",
      achievable: "",
      relevant: "",
      timeBound: "",
      category: "personal",
      priority: "medium",
      targetDate: ""
    });
    setIsCreatingGoal(false);
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== id));
  };

  const updateGoalProgress = (id: string, progress: number) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === id) {
        const newStatus = progress === 100 ? "completed" : progress > 0 ? "in-progress" : "not-started";
        return { ...goal, progress, status: newStatus };
      }
      return goal;
    }));
  };

  const updateGoalStatus = (id: string, status: SMARTGoal["status"]) => {
    setGoals(prev => prev.map(goal => 
      goal.id === id ? { ...goal, status } : goal
    ));
  };

  const addMilestone = (goalId: string, description: string) => {
    if (!description.trim()) return;

    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const newMilestone = {
          id: Date.now().toString(),
          description,
          completed: false
        };
        return { ...goal, milestones: [...goal.milestones, newMilestone] };
      }
      return goal;
    }));
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        return {
          ...goal,
          milestones: goal.milestones.map(milestone => 
            milestone.id === milestoneId 
              ? { 
                  ...milestone, 
                  completed: !milestone.completed,
                  date: !milestone.completed ? new Date().toISOString().split('T')[0] : undefined
                }
              : milestone
          )
        };
      }
      return goal;
    }));
  };

  const getGoalStats = (): GoalStats => {
    const totalGoals = goals.length;
    const completedGoals = goals.filter(g => g.status === "completed").length;
    const inProgressGoals = goals.filter(g => g.status === "in-progress").length;
    const completionRate = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;
    const avgProgress = totalGoals > 0 ? goals.reduce((sum, g) => sum + g.progress, 0) / totalGoals : 0;

    return {
      totalGoals,
      completedGoals,
      inProgressGoals,
      completionRate,
      avgProgress
    };
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "health": return "bg-green-100 text-green-800 border-green-300";
      case "career": return "bg-blue-100 text-blue-800 border-blue-300";
      case "personal": return "bg-purple-100 text-purple-800 border-purple-300";
      case "financial": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "relationships": return "bg-pink-100 text-pink-800 border-pink-300";
      case "education": return "bg-indigo-100 text-indigo-800 border-indigo-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const stats = getGoalStats();

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader className="bg-sage-50 border-b">
        <CardTitle className="text-center flex items-center justify-center gap-2 text-sage-800">
          <Target className="w-6 h-6" />
          SMART Goals Framework
        </CardTitle>
        <p className="text-center text-sm text-sage-600">
          Create Specific, Measurable, Achievable, Relevant, Time-bound goals
        </p>
      </CardHeader>
      
      <CardContent className="p-6">
        <Tabs defaultValue="goals" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="goals">My Goals</TabsTrigger>
            <TabsTrigger value="create">Create Goal</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="framework">SMART Guide</TabsTrigger>
          </TabsList>

          {/* My Goals */}
          <TabsContent value="goals" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">My Goals</h3>
              <Button onClick={() => setIsCreatingGoal(true)} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Goal
              </Button>
            </div>

            {goals.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No goals yet. Create your first SMART goal to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {goals.map((goal) => (
                  <Card key={goal.id} className="transition-all hover:shadow-md">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* Goal Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-xl">{goal.title}</h4>
                              <Badge className={`text-xs ${getCategoryColor(goal.category)}`}>
                                {goal.category}
                              </Badge>
                              <Badge className={`text-xs ${getPriorityColor(goal.priority)}`}>
                                {goal.priority} priority
                              </Badge>
                              <Badge className={`text-xs ${getStatusColor(goal.status)}`}>
                                {goal.status.replace("-", " ")}
                              </Badge>
                            </div>
                            {goal.targetDate && (
                              <div className="text-sm text-gray-600 flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Target: {new Date(goal.targetDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => setEditingGoal(goal.id)}>
                              <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => deleteGoal(goal.id)} className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* SMART Breakdown */}
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-blue-700">Specific:</span>
                            <p className="text-gray-700">{goal.specific}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-green-700">Measurable:</span>
                            <p className="text-gray-700">{goal.measurable}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-orange-700">Achievable:</span>
                            <p className="text-gray-700">{goal.achievable}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-purple-700">Relevant:</span>
                            <p className="text-gray-700">{goal.relevant}</p>
                          </div>
                          <div className="md:col-span-2">
                            <span className="font-semibold text-red-700">Time-bound:</span>
                            <p className="text-gray-700">{goal.timeBound}</p>
                          </div>
                        </div>

                        {/* Progress */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">Progress</span>
                            <span className="text-sm text-gray-600">{goal.progress}%</span>
                          </div>
                          <Progress value={goal.progress} className="h-3 mb-3" />
                          <div className="flex gap-2">
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={goal.progress}
                              onChange={(e) => updateGoalProgress(goal.id, parseInt(e.target.value) || 0)}
                              className="w-20"
                            />
                            <select
                              value={goal.status}
                              onChange={(e) => updateGoalStatus(goal.id, e.target.value as SMARTGoal["status"])}
                              className="px-3 py-1 border border-gray-300 rounded text-sm"
                            >
                              <option value="not-started">Not Started</option>
                              <option value="in-progress">In Progress</option>
                              <option value="paused">Paused</option>
                              <option value="completed">Completed</option>
                            </select>
                          </div>
                        </div>

                        {/* Milestones */}
                        <div>
                          <h5 className="font-semibold mb-2">Milestones</h5>
                          {goal.milestones.length === 0 ? (
                            <p className="text-sm text-gray-500">No milestones yet</p>
                          ) : (
                            <div className="space-y-2 mb-3">
                              {goal.milestones.map((milestone) => (
                                <div key={milestone.id} className="flex items-center gap-3 text-sm">
                                  <input
                                    type="checkbox"
                                    checked={milestone.completed}
                                    onChange={() => toggleMilestone(goal.id, milestone.id)}
                                    className="rounded"
                                  />
                                  <span className={milestone.completed ? "line-through text-gray-500" : ""}>
                                    {milestone.description}
                                  </span>
                                  {milestone.completed && milestone.date && (
                                    <span className="text-xs text-gray-500">
                                      ({new Date(milestone.date).toLocaleDateString()})
                                    </span>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="flex gap-2">
                            <Input
                              placeholder="Add milestone..."
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  addMilestone(goal.id, e.currentTarget.value);
                                  e.currentTarget.value = '';
                                }
                              }}
                              className="text-sm"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Create Goal */}
          <TabsContent value="create" className="space-y-6">
            <h3 className="text-lg font-semibold">Create a SMART Goal</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Goal Title *</label>
                <Input
                  value={newGoal.title}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Learn Spanish fluently"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Target Date</label>
                <Input
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, targetDate: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={newGoal.category}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="personal">Personal Development</option>
                  <option value="health">Health & Fitness</option>
                  <option value="career">Career</option>
                  <option value="financial">Financial</option>
                  <option value="relationships">Relationships</option>
                  <option value="education">Education</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  value={newGoal.priority}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, priority: e.target.value as any }))}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <span className="text-blue-700 font-bold">S</span>pecific *
                </label>
                <Textarea
                  value={newGoal.specific}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, specific: e.target.value }))}
                  placeholder="What exactly do you want to accomplish? Be clear and specific."
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <span className="text-green-700 font-bold">M</span>easurable
                </label>
                <Textarea
                  value={newGoal.measurable}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, measurable: e.target.value }))}
                  placeholder="How will you measure progress and know when you've achieved it?"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <span className="text-orange-700 font-bold">A</span>chievable
                </label>
                <Textarea
                  value={newGoal.achievable}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, achievable: e.target.value }))}
                  placeholder="Is this goal realistic? What resources or skills do you need?"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <span className="text-purple-700 font-bold">R</span>elevant
                </label>
                <Textarea
                  value={newGoal.relevant}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, relevant: e.target.value }))}
                  placeholder="Why is this goal important to you? How does it align with your values?"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  <span className="text-red-700 font-bold">T</span>ime-bound
                </label>
                <Textarea
                  value={newGoal.timeBound}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, timeBound: e.target.value }))}
                  placeholder="When will you complete this goal? Include deadlines and milestones."
                  rows={2}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={createGoal}
                disabled={!newGoal.title.trim() || !newGoal.specific.trim()}
                className="bg-sage-600 hover:bg-sage-700"
              >
                Create Goal
              </Button>
              <Button 
                variant="outline"
                onClick={() => setNewGoal({
                  title: "",
                  specific: "",
                  measurable: "",
                  achievable: "",
                  relevant: "",
                  timeBound: "",
                  category: "personal",
                  priority: "medium",
                  targetDate: ""
                })}
              >
                Clear Form
              </Button>
            </div>
          </TabsContent>

          {/* Progress Overview */}
          <TabsContent value="progress" className="space-y-6">
            <h3 className="text-lg font-semibold">Progress Overview</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-sage-700">{stats.totalGoals}</div>
                  <div className="text-sm text-gray-600">Total Goals</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-700">{stats.completedGoals}</div>
                  <div className="text-sm text-gray-600">Completed</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-700">{stats.inProgressGoals}</div>
                  <div className="text-sm text-gray-600">In Progress</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-700">{Math.round(stats.avgProgress)}%</div>
                  <div className="text-sm text-gray-600">Avg Progress</div>
                </CardContent>
              </Card>
            </div>

            {stats.totalGoals > 0 && (
              <Card className="bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Overall Completion Rate</span>
                    <span className="text-sm text-gray-600">{Math.round(stats.completionRate)}%</span>
                  </div>
                  <Progress value={stats.completionRate} className="h-3" />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* SMART Guide */}
          <TabsContent value="framework" className="space-y-6">
            <h3 className="text-lg font-semibold">SMART Goals Framework</h3>
            
            <div className="grid gap-6">
              {[
                {
                  letter: "S",
                  word: "Specific",
                  color: "text-blue-700 bg-blue-50 border-blue-300",
                  description: "Your goal should be clear and specific to provide direction and focus.",
                  questions: ["What exactly do I want to accomplish?", "Who is involved?", "Where will this take place?", "Why is this goal important?"]
                },
                {
                  letter: "M",
                  word: "Measurable",
                  color: "text-green-700 bg-green-50 border-green-300",
                  description: "Include criteria to measure progress and determine when the goal is accomplished.",
                  questions: ["How much?", "How many?", "How will I know when it's accomplished?", "What are the indicators of progress?"]
                },
                {
                  letter: "A",
                  word: "Achievable",
                  color: "text-orange-700 bg-orange-50 border-orange-300",
                  description: "Your goal should be realistic and attainable given your resources and constraints.",
                  questions: ["Is this goal realistic?", "Do I have the resources needed?", "What skills do I need to develop?", "What obstacles might I face?"]
                },
                {
                  letter: "R",
                  word: "Relevant",
                  color: "text-purple-700 bg-purple-50 border-purple-300",
                  description: "The goal should align with your values and long-term objectives.",
                  questions: ["Why is this goal important to me?", "How does this align with my other goals?", "Is this the right time?", "Does this match my needs?"]
                },
                {
                  letter: "T",
                  word: "Time-bound",
                  color: "text-red-700 bg-red-50 border-red-300",
                  description: "Set a deadline or timeframe to create urgency and focus.",
                  questions: ["When will I complete this goal?", "What can I do today?", "What can I do in 6 weeks?", "What can I do in 6 months?"]
                }
              ].map((item, index) => (
                <Card key={index} className={`border-2 ${item.color}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-2xl ${item.color}`}>
                        {item.letter}
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-xl font-bold mb-2 ${item.color.split(' ')[0]}`}>
                          {item.word}
                        </h4>
                        <p className="text-gray-700 mb-4">{item.description}</p>
                        <div>
                          <h5 className="font-semibold mb-2">Key Questions:</h5>
                          <ul className="space-y-1">
                            {item.questions.map((question, qIndex) => (
                              <li key={qIndex} className="text-sm text-gray-600 flex items-start gap-2">
                                <span className="text-sage-600">•</span>
                                {question}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
