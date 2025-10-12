import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  Sun, 
  Cloud, 
  Smile, 
  Frown, 
  Meh,
  ChevronRight,
  Stars,
  Zap
} from "lucide-react";

interface HeroOnboardingProps {
  onGetStarted: () => void;
  onMoodQuizComplete?: (mood: string) => void;
}

const affirmations = [
  "You are stronger than you think. 💪",
  "Every day is a fresh start. 🌅",
  "Your feelings are valid. 💙",
  "You deserve peace and happiness. ✨",
  "Progress, not perfection. 🌱",
  "You are not alone in this journey. 🤝",
  "Take it one step at a time. 👣",
  "Your mental health matters. 🧠"
];

const moodOptions = [
  { 
    emoji: "😊", 
    label: "Great", 
    value: "great", 
    color: "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700",
    textColor: "text-emerald-900 dark:text-emerald-100",
    icon: Smile 
  },
  { 
    emoji: "😌", 
    label: "Okay", 
    value: "okay", 
    color: "bg-blue-100 dark:bg-blue-900/40 border-blue-300 dark:border-blue-700",
    textColor: "text-blue-900 dark:text-blue-100",
    icon: Meh 
  },
  { 
    emoji: "😔", 
    label: "Not Good", 
    value: "not-good", 
    color: "bg-purple-100 dark:bg-purple-900/40 border-purple-300 dark:border-purple-700",
    textColor: "text-purple-900 dark:text-purple-100",
    icon: Cloud 
  },
  { 
    emoji: "😢", 
    label: "Struggling", 
    value: "struggling", 
    color: "bg-rose-100 dark:bg-rose-900/40 border-rose-300 dark:border-rose-700",
    textColor: "text-rose-900 dark:text-rose-100",
    icon: Frown 
  },
];

export function HeroOnboarding({ onGetStarted, onMoodQuizComplete }: HeroOnboardingProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [currentAffirmation] = useState(affirmations[Math.floor(Math.random() * affirmations.length)]);

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    setTimeout(() => {
      if (onMoodQuizComplete) {
        onMoodQuizComplete(mood);
      }
      setShowQuiz(false);
      onGetStarted();
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear" 
          }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.3, 1]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity,
            ease: "linear" 
          }}
          className="absolute top-1/3 -right-32 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-violet-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            y: [0, 30, 0]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute bottom-20 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-200/20 to-cyan-300/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <AnimatePresence mode="wait">
          {!showQuiz ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Logo & Title */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.2 
                }}
                className="inline-flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full blur-xl opacity-50 animate-pulse" />
                  <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full p-6 shadow-2xl">
                    <Heart className="w-16 h-16 text-white" fill="white" />
                  </div>
                </div>
              </motion.div>

              {/* Tagline */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="space-y-4"
              >
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 via-purple-600 to-blue-600 bg-clip-text text-transparent leading-tight">
                  Your Mind Matters.
                  <br />
                  <span className="text-4xl md:text-6xl">Every Day.</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                  A safe space for mental wellness, growth, and support designed for young minds.
                </p>
              </motion.div>

              {/* Daily Affirmation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="backdrop-blur-xl bg-card/60 border-2 border-primary/20 shadow-xl max-w-md mx-auto">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <span className="font-medium text-sm uppercase tracking-wide text-primary">
                        Today's Affirmation
                      </span>
                    </div>
                    <p className="text-lg font-medium">{currentAffirmation}</p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Button
                  size="lg"
                  onClick={() => setShowQuiz(true)}
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
                >
                  <Zap className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Check Your Mood
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  onClick={onGetStarted}
                  className="backdrop-blur-sm bg-white/60 dark:bg-slate-800/60 border-2 border-emerald-600/40 dark:border-emerald-400/40 hover:bg-white/90 dark:hover:bg-slate-800/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Explore Platform
                </Button>
              </motion.div>

              {/* Features Preview */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex flex-wrap gap-3 justify-center pt-8"
              >
                <Badge variant="secondary" className="px-4 py-2 text-sm backdrop-blur-sm bg-secondary/60">
                  <Sun className="w-4 h-4 mr-2" />
                  Mood Tracking
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm backdrop-blur-sm bg-secondary/60">
                  <Stars className="w-4 h-4 mr-2" />
                  AI Support
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm backdrop-blur-sm bg-secondary/60">
                  <Heart className="w-4 h-4 mr-2" />
                  Community
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm backdrop-blur-sm bg-secondary/60">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Wellness Tools
                </Badge>
              </motion.div>

              {/* Anonymous Badge */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-sm text-muted-foreground flex items-center justify-center gap-2"
              >
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Stay anonymous • Your privacy is protected
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block"
                >
                  <Sparkles className="w-12 h-12 text-primary mx-auto" />
                </motion.div>
                <h2 className="text-4xl font-bold">How are you feeling today?</h2>
                <p className="text-muted-foreground text-lg">
                  Your honest answer helps us personalize your experience
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {moodOptions.map((mood, index) => {
                  const Icon = mood.icon;
                  return (
                    <motion.div
                      key={mood.value}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <button
                        onClick={() => handleMoodSelect(mood.value)}
                        className={`relative w-full p-8 rounded-3xl ${mood.color} 
                          border-2 shadow-xl hover:shadow-2xl
                          transition-all duration-300 hover:scale-105 group
                          ${selectedMood === mood.value ? 'ring-4 ring-primary scale-105' : ''}`}
                      >
                        <div className="space-y-3">
                          <motion.div
                            animate={selectedMood === mood.value ? { scale: [1, 1.2, 1] } : {}}
                            transition={{ duration: 0.5 }}
                            className="text-5xl"
                          >
                            {mood.emoji}
                          </motion.div>
                          <Icon className={`w-8 h-8 mx-auto opacity-60 group-hover:opacity-100 transition-opacity ${mood.textColor}`} />
                          <p className={`font-medium text-lg ${mood.textColor}`}>{mood.label}</p>
                        </div>
                        {selectedMood === mood.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 bg-white/20 rounded-3xl backdrop-blur-sm flex items-center justify-center"
                          >
                            <Sparkles className="w-12 h-12 text-white animate-spin" />
                          </motion.div>
                        )}
                      </button>
                    </motion.div>
                  );
                })}
              </div>

              <Button
                variant="ghost"
                onClick={() => setShowQuiz(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                Skip for now
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
