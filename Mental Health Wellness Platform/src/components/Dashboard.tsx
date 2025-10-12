import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { 
  Heart, 
  TrendingUp, 
  Calendar, 
  Target, 
  BookOpen, 
  Users, 
  Brain,
  Smile,
  Meh,
  Frown,
  Angry,
  Zap,
  Activity,
  BarChart3
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface DashboardProps {
  userName: string;
}

interface MoodEntry {
  id: string;
  userId: string;
  mood: string;
  moodScore: number;
  timestamp: string;
  date: string;
  note?: string;
}

interface DailyMoodData {
  date: string;
  averageScore: number;
  moodCount: number;
  moods: string[];
}

export function Dashboard({ userName }: DashboardProps) {
  const [todayMoods, setTodayMoods] = useState<MoodEntry[]>([]);
  const [weeklyData, setWeeklyData] = useState<DailyMoodData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const userId = 'user_' + (typeof window !== 'undefined' ? (localStorage.getItem('userId') || Math.random().toString(36).substring(7)) : 'temp');

  const moodOptions = [
    { emoji: <Smile className="w-8 h-8" />, label: "Great", value: "great", color: "text-green-500", score: 5 },
    { emoji: <Smile className="w-8 h-8" />, label: "Good", value: "good", color: "text-blue-500", score: 4 },
    { emoji: <Meh className="w-8 h-8" />, label: "Okay", value: "okay", color: "text-yellow-500", score: 3 },
    { emoji: <Frown className="w-8 h-8" />, label: "Low", value: "low", color: "text-orange-500", score: 2 },
    { emoji: <Angry className="w-8 h-8" />, label: "Struggling", value: "struggling", color: "text-red-500", score: 1 }
  ];

  useEffect(() => {
    loadMoodData();
  }, []);

  const getCurrentDate = () => {
    const now = new Date();
    return now.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  const loadMoodData = async () => {
    setIsLoading(true);
    try {
      // Load today's moods
      const today = getCurrentDate();
      const todayResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/mood/daily/${userId}/${today}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      
      if (todayResponse.ok) {
        const todayData = await todayResponse.json();
        if (todayData.success) {
          setTodayMoods(todayData.moods || []);
        }
      }

      // Load weekly data for graph
      const weeklyResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/mood/weekly/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      
      if (weeklyResponse.ok) {
        const weeklyDataRes = await weeklyResponse.json();
        if (weeklyDataRes.success) {
          setWeeklyData(weeklyDataRes.data || []);
        }
      }
    } catch (error) {
      console.error('Error loading mood data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveMood = async (moodValue: string, moodScore: number) => {
    try {
      const now = new Date();
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/mood/save`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            userId,
            mood: moodValue,
            moodScore,
            timestamp: now.toISOString(),
            date: getCurrentDate()
          })
        }
      );

      const data = await response.json();
      
      if (data.success) {
        // Add to today's moods
        setTodayMoods(prev => [...prev, data.data]);
        
        // Reload weekly data to update the graph
        loadMoodData();
        
        const moodLabel = moodOptions.find(m => m.value === moodValue)?.label;
        toast.success(`Mood logged: ${moodLabel} 💚`);
      } else {
        toast.error("Failed to save mood. Please try again.");
      }
    } catch (error) {
      console.error('Error saving mood:', error);
      toast.error("Error saving mood. Please try again.");
    }
  };

  const handleMoodClick = (moodValue: string, moodScore: number) => {
    saveMood(moodValue, moodScore);
  };

  const getTodayAverageMood = () => {
    if (todayMoods.length === 0) return null;
    const sum = todayMoods.reduce((acc, mood) => acc + mood.moodScore, 0);
    return sum / todayMoods.length;
  };

  const getMoodEmoji = (score: number) => {
    if (score >= 4.5) return "😊";
    if (score >= 3.5) return "🙂";
    if (score >= 2.5) return "😐";
    if (score >= 1.5) return "😔";
    return "😰";
  };

  const getWeeklyAverage = () => {
    if (weeklyData.length === 0) return 0;
    const sum = weeklyData.reduce((acc, day) => acc + day.averageScore, 0);
    return (sum / weeklyData.length).toFixed(1);
  };

  const getTrendDirection = () => {
    if (weeklyData.length < 2) return "neutral";
    const lastThree = weeklyData.slice(-3).map(d => d.averageScore);
    const firstHalf = lastThree.slice(0, Math.ceil(lastThree.length / 2));
    const secondHalf = lastThree.slice(Math.ceil(lastThree.length / 2));
    
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    
    if (secondAvg > firstAvg + 0.3) return "improving";
    if (secondAvg < firstAvg - 0.3) return "declining";
    return "stable";
  };

  const goals = [
    { title: "Daily Meditation", progress: 75, target: "10 min/day" },
    { title: "Gratitude Journal", progress: 60, target: "5 entries/week" },
    { title: "Social Connection", progress: 90, target: "3 interactions/week" },
    { title: "Physical Activity", progress: 45, target: "30 min/day" }
  ];

  const recommendedContent = [
    {
      type: "Article",
      title: "5 Breathing Techniques for Anxiety",
      duration: "5 min read",
      category: "Wellness"
    },
    {
      type: "Video",
      title: "Morning Mindfulness Routine",
      duration: "12 min",
      category: "Meditation"
    },
    {
      type: "Exercise",
      title: "Progressive Muscle Relaxation",
      duration: "15 min",
      category: "Relaxation"
    }
  ];

  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const todayAverage = getTodayAverageMood();
  const weeklyAverage = getWeeklyAverage();
  const trend = getTrendDirection();

  // Prepare chart data
  const chartData = weeklyData.map(day => ({
    date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    happiness: parseFloat(day.averageScore.toFixed(1)),
    mood: `${day.moodCount} ${day.moodCount === 1 ? 'entry' : 'entries'}`
  }));

  return (
    <div className="max-w-7xl mx-auto p-4 pb-20 space-y-6">
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-gradient-to-r from-purple-50/90 to-pink-50/90 dark:from-purple-900/40 dark:to-pink-900/40 border-2 border-primary/30 dark:border-primary/50 rounded-2xl p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl text-slate-900 dark:text-white">
              Welcome back, {userName}! 👋
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-2">{currentDate}</p>
            {todayAverage && (
              <div className="mt-3 flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0">
                  Today's Average: {getMoodEmoji(todayAverage)} {todayAverage.toFixed(1)}/5
                </Badge>
                <Badge variant="outline" className="border-2">
                  {todayMoods.length} {todayMoods.length === 1 ? 'check-in' : 'check-ins'} today
                </Badge>
              </div>
            )}
          </div>
          <div className="hidden md:block">
            <motion.div 
              className="bg-white dark:bg-slate-800 rounded-full p-3 shadow-lg"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatDelay: 3
              }}
            >
              <Heart className="w-8 h-8 text-primary" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Mood Tracker */}
      <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-primary" />
              <span>How are you feeling right now?</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              Real-time tracking
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-5 gap-3 mb-6">
            {moodOptions.map((mood) => (
              <motion.div
                key={mood.value}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  className="flex flex-col space-y-2 h-24 w-full border-2 hover:border-primary hover:bg-primary/5 transition-all"
                  onClick={() => handleMoodClick(mood.value, mood.score)}
                >
                  <div className={mood.color}>
                    {mood.emoji}
                  </div>
                  <span className="text-xs font-medium">{mood.label}</span>
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Today's Mood Timeline */}
          {todayMoods.length > 0 && (
            <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-blue-200 dark:border-blue-700">
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Today's Mood Journey ({todayMoods.length} {todayMoods.length === 1 ? 'entry' : 'entries'})
              </h4>
              <div className="flex flex-wrap gap-2">
                {todayMoods.map((mood, index) => {
                  const moodOption = moodOptions.find(m => m.value === mood.mood);
                  return (
                    <motion.div
                      key={mood.id}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Badge 
                        variant="outline" 
                        className="text-xs py-1 px-3 border-2"
                      >
                        <span className="mr-1">{getMoodEmoji(mood.moodScore)}</span>
                        {new Date(mood.timestamp).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </Badge>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Happiness Trend Graph */}
      {chartData.length > 0 && (
        <Card className="backdrop-blur-xl bg-card/80 border-2 border-secondary/20 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-purple-50/50 to-violet-50/50 dark:from-purple-950/20 dark:to-violet-950/20">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-secondary" />
                <span>Your Happiness Trend</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={`
                  ${trend === 'improving' ? 'bg-green-500' : 
                    trend === 'declining' ? 'bg-orange-500' : 
                    'bg-blue-500'} text-white border-0
                `}>
                  {trend === 'improving' ? '📈 Improving' : 
                   trend === 'declining' ? '📉 Needs Attention' : 
                   '➡️ Stable'}
                </Badge>
                <Badge variant="outline" className="border-2">
                  7-Day Avg: {weeklyAverage}/5
                </Badge>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="happinessGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  stroke="#94a3b8"
                />
                <YAxis 
                  domain={[0, 5]} 
                  ticks={[0, 1, 2, 3, 4, 5]}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  stroke="#94a3b8"
                  label={{ value: 'Happiness Score', angle: -90, position: 'insideLeft', fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '2px solid #a78bfa',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  labelStyle={{ color: '#1e293b', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="happiness" 
                  stroke="#a78bfa" 
                  strokeWidth={3}
                  fill="url(#happinessGradient)"
                  dot={{ fill: '#a78bfa', strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 8, fill: '#8b5cf6' }}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20 border border-primary/30 dark:border-primary/50">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>📊 Insight:</strong> {
                  trend === 'improving' 
                    ? "Great progress! Your mood has been improving. Keep up the positive momentum!" 
                    : trend === 'declining' 
                    ? "It looks like things have been tough lately. Consider trying some wellness activities or talking to someone." 
                    : "Your mood has been relatively stable. Continue with your current self-care routine."
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Progress Tracker */}
        <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20">
          <CardHeader className="bg-gradient-to-r from-green-50/50 to-teal-50/50 dark:from-green-950/20 dark:to-teal-950/20">
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-primary" />
              <span>Your Wellness Goals</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            {goals.map((goal, index) => (
              <motion.div 
                key={index} 
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{goal.title}</span>
                  <Badge variant="secondary" className="text-xs">{goal.target}</Badge>
                </div>
                <Progress value={goal.progress} className="h-2" />
                <span className="text-xs text-muted-foreground">{goal.progress}% complete</span>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 border-2 border-green-200 dark:border-green-700 hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/40 dark:to-emerald-900/40 rounded-full p-3">
                    <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">7-day streak</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">Daily Check-ins</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 border-2 border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/40 dark:to-cyan-900/40 rounded-full p-3">
                    <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This week</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">4 Wellness Activities</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 border-2 border-purple-200 dark:border-purple-700 hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-purple-100 to-violet-100 dark:from-purple-900/40 dark:to-violet-900/40 rounded-full p-3">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Community</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">2 New Connections</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Recommended Content */}
      <Card className="backdrop-blur-xl bg-card/80 border-2 border-accent/20">
        <CardHeader className="bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20">
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-accent" />
            <span>Recommended for You</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-3 gap-4">
            {recommendedContent.map((content, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="hover:shadow-xl transition-all cursor-pointer border-2 hover:border-primary bg-white/90 dark:bg-slate-800/90 h-full">
                  <CardContent className="p-4">
                    <Badge variant="outline" className="mb-2 border-2">
                      {content.type}
                    </Badge>
                    <h4 className="font-medium mb-2 text-slate-900 dark:text-white">{content.title}</h4>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>{content.duration}</span>
                      <span>{content.category}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
