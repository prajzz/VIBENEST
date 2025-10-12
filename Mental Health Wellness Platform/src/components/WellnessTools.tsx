import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Clock, 
  Wind, 
  Brain, 
  Edit3,
  Sparkles,
  Timer,
  Headphones,
  PenTool,
  ArrowLeft
} from "lucide-react";

export function WellnessTools() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [meditationActive, setMeditationActive] = useState(false);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [journalEntry, setJournalEntry] = useState('');

  // Meditation timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (meditationActive && meditationTimer > 0) {
      interval = setInterval(() => {
        setMeditationTimer(prev => {
          if (prev <= 1) {
            setMeditationActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [meditationActive, meditationTimer]);

  // Breathing exercise effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathingPhase(prev => {
          if (prev === 'inhale') return 'hold';
          if (prev === 'hold') return 'exhale';
          return 'inhale';
        });
      }, 4000); // 4 seconds for each phase
    }
    return () => clearInterval(interval);
  }, [breathingActive]);

  const tools = [
    {
      id: 'meditation',
      title: 'Guided Meditation',
      description: 'Calm your mind with guided meditation sessions',
      icon: <Brain className="w-8 h-8 text-purple-600 dark:text-purple-400" />,
      color: 'bg-purple-50/80 dark:bg-purple-900/40 border-purple-200 dark:border-purple-700'
    },
    {
      id: 'breathing',
      title: 'Breathing Exercises',
      description: 'Simple breathing techniques to reduce stress',
      icon: <Wind className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      color: 'bg-blue-50/80 dark:bg-blue-900/40 border-blue-200 dark:border-blue-700'
    },
    {
      id: 'journaling',
      title: 'Mindful Journaling',
      description: 'Reflect on your thoughts and feelings',
      icon: <Edit3 className="w-8 h-8 text-green-600 dark:text-green-400" />,
      color: 'bg-green-50/80 dark:bg-green-900/40 border-green-200 dark:border-green-700'
    },
    {
      id: 'games',
      title: 'Stress Relief Games',
      description: 'Interactive activities to calm your mind',
      icon: <Sparkles className="w-8 h-8 text-pink-600 dark:text-pink-400" />,
      color: 'bg-pink-50/80 dark:bg-pink-900/40 border-pink-200 dark:border-pink-700'
    }
  ];

  const meditationSessions = [
    { title: "Morning Mindfulness", duration: 300, category: "Beginner" },
    { title: "Body Scan Relaxation", duration: 600, category: "Intermediate" },
    { title: "Anxiety Relief", duration: 900, category: "Targeted" },
    { title: "Sleep Preparation", duration: 1200, category: "Evening" }
  ];

  const journalPrompts = [
    "What are three things you're grateful for today?",
    "Describe a moment when you felt proud of yourself.",
    "What's one challenge you're facing and how might you approach it?",
    "How are you taking care of yourself this week?",
    "What's something new you learned about yourself recently?"
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderToolContent = () => {
    switch (selectedTool) {
      case 'meditation':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl mb-2 text-slate-900 dark:text-white">Guided Meditation</h3>
              <p className="text-slate-600 dark:text-slate-300">Choose a session to begin your meditation practice</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {meditationSessions.map((session, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="backdrop-blur-xl bg-white/95 dark:bg-slate-800/95 border-2 border-purple-200 dark:border-purple-700 hover:shadow-2xl hover:border-purple-400 dark:hover:border-purple-500 transition-all cursor-pointer">
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-slate-900 dark:text-white">{session.title}</h4>
                        <Badge className="bg-purple-100 dark:bg-purple-900/80 text-purple-900 dark:text-purple-100 border-2 border-purple-300 dark:border-purple-600 hover:bg-purple-200 dark:hover:bg-purple-800">{session.category}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-300 flex items-center font-medium">
                          <Clock className="w-4 h-4 mr-1" />
                          {Math.floor(session.duration / 60)} min
                        </span>
                        <Button 
                          size="sm"
                          onClick={() => {
                            setMeditationTimer(session.duration);
                            setMeditationActive(true);
                          }}
                          className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {meditationTimer > 0 && (
              <Card className="backdrop-blur-xl bg-purple-50/95 dark:bg-purple-900/50 border-2 border-purple-300 dark:border-purple-700">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <Timer className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                    <h4 className="text-xl font-medium text-slate-900 dark:text-white">Meditation Session</h4>
                  </div>
                  <div className="text-3xl font-mono mb-4 text-slate-900 dark:text-white">{formatTime(meditationTimer)}</div>
                  <div className="flex justify-center space-x-4">
                    <Button
                      variant={meditationActive ? "secondary" : "default"}
                      onClick={() => setMeditationActive(!meditationActive)}
                      className="shadow-lg"
                    >
                      {meditationActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setMeditationTimer(0);
                        setMeditationActive(false);
                      }}
                      className="bg-white/80 dark:bg-slate-800/80"
                    >
                      Stop
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 'breathing':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl mb-2 text-slate-900 dark:text-white">Breathing Exercises</h3>
              <p className="text-slate-600 dark:text-slate-300">Follow the guided breathing pattern to reduce stress</p>
            </div>

            <Card className="backdrop-blur-xl bg-blue-50/95 dark:bg-blue-900/50 border-2 border-blue-300 dark:border-blue-700">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div 
                    className={`w-32 h-32 mx-auto rounded-full border-4 border-blue-500 dark:border-blue-400 flex items-center justify-center transition-all duration-4000 ${
                      breathingActive ? 
                        (breathingPhase === 'inhale' ? 'scale-110 bg-blue-100 dark:bg-blue-800' : 
                         breathingPhase === 'hold' ? 'scale-110 bg-blue-200 dark:bg-blue-700' : 
                         'scale-90 bg-blue-50 dark:bg-blue-900') : 'bg-blue-50 dark:bg-blue-900'
                    }`}
                  >
                    <Wind className="w-12 h-12 text-blue-600 dark:text-blue-300" />
                  </div>
                </div>

                {breathingActive && (
                  <div className="mb-6">
                    <h4 className="text-2xl font-medium capitalize mb-2 text-slate-900 dark:text-white">{breathingPhase}</h4>
                    <p className="text-slate-600 dark:text-slate-300">
                      {breathingPhase === 'inhale' && "Breathe in slowly through your nose"}
                      {breathingPhase === 'hold' && "Hold your breath gently"}
                      {breathingPhase === 'exhale' && "Breathe out slowly through your mouth"}
                    </p>
                  </div>
                )}

                <Button
                  size="lg"
                  onClick={() => setBreathingActive(!breathingActive)}
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white shadow-lg"
                >
                  {breathingActive ? "Stop" : "Start"} Breathing Exercise
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: "4-7-8 Breathing", description: "Inhale 4, hold 7, exhale 8" },
                { name: "Box Breathing", description: "Equal counts for inhale, hold, exhale, hold" },
                { name: "Calming Breath", description: "Simple in and out pattern" }
              ].map((technique, index) => (
                <motion.div key={index} whileHover={{ scale: 1.05, y: -5 }}>
                  <Card className="backdrop-blur-xl bg-white/90 dark:bg-slate-800/90 border-2 border-blue-200 dark:border-blue-700 hover:shadow-xl transition-all cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <h4 className="font-medium mb-2 text-slate-900 dark:text-white">{technique.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{technique.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'journaling':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl mb-2 text-slate-900 dark:text-white">Mindful Journaling</h3>
              <p className="text-slate-600 dark:text-slate-300">Express your thoughts and feelings in a safe space</p>
            </div>

            <Card className="backdrop-blur-xl bg-white/95 dark:bg-slate-800/95 border-2 border-green-200 dark:border-green-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-slate-900 dark:text-white">
                  <PenTool className="w-5 h-5" />
                  <span>Today's Journal Entry</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Write about your thoughts, feelings, or experiences today..."
                  value={journalEntry}
                  onChange={(e) => setJournalEntry(e.target.value)}
                  className="min-h-32 mb-4 bg-white/80 dark:bg-slate-900/50 border-2 focus:border-white dark:focus:border-white focus:ring-2 focus:ring-white/50"
                />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {journalEntry.length} characters
                  </span>
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg">Save Entry</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-xl bg-white/95 dark:bg-slate-800/95 border-2 border-green-200 dark:border-green-700">
              <CardHeader>
                <CardTitle className="text-slate-900 dark:text-white">Journal Prompts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {journalPrompts.map((prompt, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left justify-start h-auto p-4 bg-white/80 dark:bg-slate-900/50 border-2 hover:border-green-400 dark:hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/30 text-slate-900 dark:text-white"
                      onClick={() => setJournalEntry(prompt + "\n\n")}
                    >
                      {prompt}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'games':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl mb-2 text-slate-900 dark:text-white">Stress Relief Games</h3>
              <p className="text-slate-600 dark:text-slate-300">Interactive activities to help you relax and unwind</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Color Breathing",
                  description: "Visualize colors while breathing",
                  color: "bg-gradient-to-br from-pink-100/90 to-purple-100/90 dark:from-pink-900/40 dark:to-purple-900/40",
                  border: "border-pink-300 dark:border-pink-700"
                },
                {
                  title: "Progressive Relaxation",
                  description: "Tense and relax muscle groups",
                  color: "bg-gradient-to-br from-blue-100/90 to-green-100/90 dark:from-blue-900/40 dark:to-green-900/40",
                  border: "border-blue-300 dark:border-blue-700"
                },
                {
                  title: "Mindful Counting",
                  description: "Count objects or patterns mindfully",
                  color: "bg-gradient-to-br from-yellow-100/90 to-orange-100/90 dark:from-yellow-900/40 dark:to-orange-900/40",
                  border: "border-yellow-300 dark:border-yellow-700"
                },
                {
                  title: "Gratitude Game",
                  description: "Find things to be grateful for",
                  color: "bg-gradient-to-br from-green-100/90 to-teal-100/90 dark:from-green-900/40 dark:to-teal-900/40",
                  border: "border-green-300 dark:border-green-700"
                }
              ].map((game, index) => (
                <motion.div key={index} whileHover={{ scale: 1.05, y: -5 }}>
                  <Card className={`backdrop-blur-xl ${game.color} border-2 ${game.border} hover:shadow-2xl transition-all cursor-pointer`}>
                    <CardContent className="p-6 text-center">
                      <Sparkles className="w-12 h-12 mx-auto mb-4 text-slate-700 dark:text-slate-300" />
                      <h4 className="font-medium mb-2 text-slate-900 dark:text-white">{game.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">{game.description}</p>
                      <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg">Start Activity</Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 pb-20">
      {!selectedTool ? (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                repeatDelay: 2
              }}
              className="inline-block mb-4"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-gradient-to-br from-primary to-secondary rounded-full p-4 shadow-xl">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Wellness Tools</h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Discover tools and techniques to support your mental wellness journey. 
              Each tool is designed to help you develop healthy coping strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool) => (
              <motion.div
                key={tool.id}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card 
                  className={`backdrop-blur-xl ${tool.color} border-2 hover:shadow-2xl transition-all cursor-pointer h-full`}
                  onClick={() => setSelectedTool(tool.id)}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      {tool.icon}
                    </div>
                    <h3 className="font-medium mb-2 text-slate-900 dark:text-white">{tool.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{tool.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Button 
            variant="outline" 
            onClick={() => setSelectedTool(null)}
            className="mb-4 bg-white/90 dark:bg-slate-800/90 border-2 hover:bg-white dark:hover:bg-slate-700 shadow-lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tools
          </Button>
          {renderToolContent()}
        </motion.div>
      )}
    </div>
  );
}
