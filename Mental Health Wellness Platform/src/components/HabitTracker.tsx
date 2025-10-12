import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  Target, 
  Plus, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  TrendingDown, 
  Calendar,
  Award,
  Flame,
  BarChart3,
  Eye,
  Brain,
  Smartphone,
  Coffee
} from "lucide-react";

interface Habit {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  targetDays: number;
  currentStreak: number;
  bestStreak: number;
  dailyProgress: boolean[];
  category: string;
}

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([
    {
      id: '1',
      name: 'Reduce Social Media Scrolling',
      description: 'Limit mindless scrolling to improve focus and mental health',
      icon: <Smartphone className="w-5 h-5" />,
      targetDays: 30,
      currentStreak: 5,
      bestStreak: 12,
      dailyProgress: [true, true, false, true, true, true, true],
      category: 'Digital Wellness'
    },
    {
      id: '2',
      name: 'Overcome Self-Doubt',
      description: 'Practice positive self-talk and confidence building',
      icon: <Brain className="w-5 h-5" />,
      targetDays: 21,
      currentStreak: 3,
      bestStreak: 8,
      dailyProgress: [false, true, true, true, false, true, false],
      category: 'Mental Health'
    },
    {
      id: '3',
      name: 'Reduce Negative Thinking',
      description: 'Challenge negative thoughts and practice mindfulness',
      icon: <Eye className="w-5 h-5" />,
      targetDays: 28,
      currentStreak: 7,
      bestStreak: 15,
      dailyProgress: [true, true, true, true, true, true, true],
      category: 'Mental Health'
    }
  ]);

  const [newHabit, setNewHabit] = useState({
    name: '',
    description: '',
    category: 'Personal Growth',
    targetDays: 21
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const habitCategories = [
    'Digital Wellness',
    'Mental Health',
    'Personal Growth',
    'Physical Health',
    'Productivity',
    'Relationships'
  ];

  const presetHabits = [
    { name: 'Reduce Procrastination', category: 'Productivity', icon: <Target className="w-5 h-5" /> },
    { name: 'Limit Caffeine Intake', category: 'Physical Health', icon: <Coffee className="w-5 h-5" /> },
    { name: 'Stop Negative Self-Talk', category: 'Mental Health', icon: <Brain className="w-5 h-5" /> },
    { name: 'Reduce Screen Time Before Bed', category: 'Digital Wellness', icon: <Smartphone className="w-5 h-5" /> }
  ];

  const addHabit = () => {
    if (!newHabit.name.trim()) return;

    const habit: Habit = {
      id: Date.now().toString(),
      name: newHabit.name,
      description: newHabit.description,
      icon: <Target className="w-5 h-5" />,
      targetDays: newHabit.targetDays,
      currentStreak: 0,
      bestStreak: 0,
      dailyProgress: Array(7).fill(false),
      category: newHabit.category
    };

    setHabits([...habits, habit]);
    setNewHabit({ name: '', description: '', category: 'Personal Growth', targetDays: 21 });
    setIsDialogOpen(false);
  };

  const removeHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const toggleDayProgress = (habitId: string, dayIndex: number) => {
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const newProgress = [...habit.dailyProgress];
        newProgress[dayIndex] = !newProgress[dayIndex];
        
        // Calculate new streak
        let currentStreak = 0;
        for (let i = newProgress.length - 1; i >= 0; i--) {
          if (newProgress[i]) {
            currentStreak++;
          } else {
            break;
          }
        }

        return {
          ...habit,
          dailyProgress: newProgress,
          currentStreak,
          bestStreak: Math.max(habit.bestStreak, currentStreak)
        };
      }
      return habit;
    }));
  };

  const getWeekDays = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days;
  };

  const getSuccessRate = (habit: Habit) => {
    const completed = habit.dailyProgress.filter(Boolean).length;
    return Math.round((completed / habit.dailyProgress.length) * 100);
  };

  const getTotalProgress = () => {
    const totalDays = habits.length * 7;
    const completedDays = habits.reduce((sum, habit) => 
      sum + habit.dailyProgress.filter(Boolean).length, 0
    );
    return totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl mb-2">Habit Tracker</h1>
          <p className="text-muted-foreground">
            Track your progress in reducing unwanted habits and building positive ones.
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Add Habit</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Habit to Track</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="habit-name">Habit Name</Label>
                <Input
                  id="habit-name"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                  placeholder="e.g., Reduce phone checking"
                />
              </div>
              <div>
                <Label htmlFor="habit-description">Description (Optional)</Label>
                <Input
                  id="habit-description"
                  value={newHabit.description}
                  onChange={(e) => setNewHabit({ ...newHabit, description: e.target.value })}
                  placeholder="Why you want to change this habit"
                />
              </div>
              <div>
                <Label htmlFor="habit-category">Category</Label>
                <select 
                  id="habit-category"
                  className="w-full p-2 border border-input rounded-md"
                  value={newHabit.category}
                  onChange={(e) => setNewHabit({ ...newHabit, category: e.target.value })}
                >
                  {habitCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="target-days">Target Days</Label>
                <Input
                  id="target-days"
                  type="number"
                  value={newHabit.targetDays}
                  onChange={(e) => setNewHabit({ ...newHabit, targetDays: parseInt(e.target.value) || 21 })}
                  min="1"
                  max="365"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Quick Add (Preset Habits)</Label>
                <div className="grid grid-cols-2 gap-2">
                  {presetHabits.map((preset, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setNewHabit({
                        ...newHabit,
                        name: preset.name,
                        category: preset.category
                      })}
                    >
                      {preset.icon}
                      <span className="ml-1 text-xs">{preset.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
              
              <Button onClick={addHabit} className="w-full">
                Add Habit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <span>This Week's Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{getTotalProgress()}%</div>
              <p className="text-sm text-muted-foreground">Overall Success Rate</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{habits.length}</div>
              <p className="text-sm text-muted-foreground">Active Habits</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {habits.reduce((sum, h) => sum + h.currentStreak, 0)}
              </div>
              <p className="text-sm text-muted-foreground">Total Streak Days</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.max(...habits.map(h => h.bestStreak), 0)}
              </div>
              <p className="text-sm text-muted-foreground">Best Streak</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Habit Cards */}
      <div className="space-y-4">
        {habits.map((habit) => (
          <Card key={habit.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 rounded-full p-2">
                    {habit.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{habit.name}</CardTitle>
                    {habit.description && (
                      <p className="text-sm text-muted-foreground mt-1">{habit.description}</p>
                    )}
                    <div className="flex items-center space-x-4 mt-2">
                      <Badge variant="secondary">{habit.category}</Badge>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Flame className="w-4 h-4" />
                        <span>{habit.currentStreak} day streak</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Award className="w-4 h-4" />
                        <span>Best: {habit.bestStreak}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeHabit(habit.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Daily Progress Grid */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-medium">This Week</span>
                    <span className="text-sm text-muted-foreground">
                      {getSuccessRate(habit)}% success rate
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {getWeekDays().map((day, index) => (
                      <div key={index} className="text-center">
                        <div className="text-xs text-muted-foreground mb-1">{day}</div>
                        <Button
                          variant={habit.dailyProgress[index] ? "default" : "outline"}
                          size="sm"
                          className="w-full h-8"
                          onClick={() => toggleDayProgress(habit.id, index)}
                        >
                          {habit.dailyProgress[index] ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <XCircle className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Progress to Goal</span>
                    <span className="text-sm text-muted-foreground">
                      {habit.currentStreak} / {habit.targetDays} days
                    </span>
                  </div>
                  <Progress 
                    value={(habit.currentStreak / habit.targetDays) * 100} 
                    className="h-2" 
                  />
                </div>

                {/* Motivational Message */}
                {habit.currentStreak > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-sm text-green-800">
                      🎉 Great job! You're on a {habit.currentStreak}-day streak. 
                      {habit.currentStreak >= 7 && " You're building real momentum!"}
                      {habit.currentStreak >= 21 && " This is becoming a true habit!"}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {habits.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <TrendingDown className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Habits Tracked Yet</h3>
              <p className="text-muted-foreground mb-4">
                Start tracking habits you want to reduce or eliminate to build better mental health.
              </p>
              <Button onClick={() => setIsDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Habit
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}