import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dumbbell, 
  Heart, 
  Zap, 
  TrendingUp, 
  User,
  Activity,
  Timer,
  Target,
  Sparkles,
  Play,
  Check,
  Award,
  Calendar,
  Info,
  BarChart3,
  Flame,
  RefreshCw,
  Brain,
  Settings
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Exercise {
  id: string;
  name: string;
  description: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  moodBenefit: string;
  caloriesBurn: number;
  equipment: string;
  steps: string[];
  type: 'cardio' | 'strength' | 'flexibility' | 'mindful' | 'outdoor' | 'hiit';
  goals: string[];
  energyLevel: string[];
  location: 'indoor' | 'outdoor' | 'both';
}

interface UserPreferences {
  energyLevel: 'low' | 'medium' | 'high';
  timeAvailable: number;
  fitnessGoals: string[];
  preferredTypes: string[];
  location: 'indoor' | 'outdoor' | 'both';
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  limitations: string;
  age: number;
}

interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  completedAt: string;
  duration: number;
}

interface ExerciseRecommenderProps {
  onSectionChange?: (section: string) => void;
}

export function ExerciseRecommender({ onSectionChange }: ExerciseRecommenderProps) {
  const [userPreferences, setUserPreferences] = useState<UserPreferences | null>(null);
  const [recommendedExercises, setRecommendedExercises] = useState<Exercise[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isExercising, setIsExercising] = useState(false);
  const [exerciseProgress, setExerciseProgress] = useState(0);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>([]);
  const [showPreferencesSetup, setShowPreferencesSetup] = useState(false);
  const [weeklyStats, setWeeklyStats] = useState({ total: 0, calories: 0 });
  const [currentStep, setCurrentStep] = useState(0);

  // Temporary preferences form state
  const [formData, setFormData] = useState({
    energyLevel: 'medium' as 'low' | 'medium' | 'high',
    timeAvailable: 20,
    fitnessGoals: [] as string[],
    preferredTypes: [] as string[],
    location: 'both' as 'indoor' | 'outdoor' | 'both',
    fitnessLevel: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
    limitations: '',
    age: 18
  });

  const userId = typeof window !== 'undefined' ? (localStorage.getItem('userId') || Math.random().toString(36).substring(7)) : 'temp';

  const exerciseDatabase: Exercise[] = [
    {
      id: 'ex_1',
      name: 'Dance Party Workout',
      description: 'Turn up your favorite upbeat music and dance freely! Perfect for boosting mood and energy.',
      duration: 15,
      difficulty: 'beginner',
      moodBenefit: 'Increases endorphins, reduces stress, boosts confidence',
      caloriesBurn: 120,
      equipment: 'None - just your favorite playlist!',
      steps: [
        'Put on your favorite high-energy playlist',
        'Start with gentle movement to warm up',
        'Dance freely - no rules, just move to the beat!',
        'Increase intensity as you feel comfortable',
        'Cool down with slower movements'
      ],
      type: 'cardio',
      goals: ['weight_loss', 'stress_relief', 'confidence'],
      energyLevel: ['medium', 'high'],
      location: 'both'
    },
    {
      id: 'ex_2',
      name: 'Quick HIIT Session',
      description: '20-minute high-intensity interval training for maximum calorie burn and energy boost.',
      duration: 20,
      difficulty: 'intermediate',
      moodBenefit: 'Releases endorphins, improves focus, builds mental resilience',
      caloriesBurn: 200,
      equipment: 'None needed',
      steps: [
        '3-minute warm-up: jumping jacks and arm circles',
        '30 seconds burpees, 30 seconds rest (repeat 4x)',
        '30 seconds mountain climbers, 30 seconds rest (repeat 4x)',
        '30 seconds jump squats, 30 seconds rest (repeat 4x)',
        '3-minute cool-down: walking and stretching'
      ],
      type: 'hiit',
      goals: ['weight_loss', 'strength', 'endurance'],
      energyLevel: ['high'],
      location: 'both'
    },
    {
      id: 'ex_3',
      name: 'Mindful Yoga Flow',
      description: 'Gentle yoga sequence to calm the mind and stretch the body.',
      duration: 25,
      difficulty: 'beginner',
      moodBenefit: 'Reduces anxiety, improves flexibility, promotes relaxation',
      caloriesBurn: 80,
      equipment: 'Yoga mat (optional)',
      steps: [
        'Start in child\'s pose - breathe deeply for 2 minutes',
        'Cat-cow stretch - 10 repetitions',
        'Downward dog - hold for 1 minute',
        'Warrior poses I, II, III - 1 minute each',
        'Finish with savasana - 5 minutes'
      ],
      type: 'mindful',
      goals: ['flexibility', 'stress_relief', 'mental_health'],
      energyLevel: ['low', 'medium'],
      location: 'both'
    },
    {
      id: 'ex_4',
      name: 'Strength Training Basics',
      description: 'Build muscle and confidence with bodyweight exercises.',
      duration: 30,
      difficulty: 'intermediate',
      moodBenefit: 'Boosts confidence, increases strength, improves mood',
      caloriesBurn: 150,
      equipment: 'Optional: dumbbells',
      steps: [
        'Warm-up: 5 minutes light cardio',
        'Push-ups: 3 sets of 10-15 reps',
        'Squats: 3 sets of 15 reps',
        'Lunges: 3 sets of 10 each leg',
        'Plank: 3 sets of 30-60 seconds',
        'Cool-down stretches: 5 minutes'
      ],
      type: 'strength',
      goals: ['strength', 'muscle', 'confidence'],
      energyLevel: ['medium', 'high'],
      location: 'both'
    },
    {
      id: 'ex_5',
      name: 'Nature Walk & Mindfulness',
      description: 'Combine gentle movement with nature therapy and mindful breathing.',
      duration: 30,
      difficulty: 'beginner',
      moodBenefit: 'Reduces stress, connects with nature, improves mood',
      caloriesBurn: 100,
      equipment: 'Comfortable shoes',
      steps: [
        'Find a peaceful outdoor location',
        'Walk at a comfortable pace',
        'Practice deep breathing every 5 minutes',
        'Notice your surroundings - sights, sounds, smells',
        'End with 5 minutes of gratitude reflection'
      ],
      type: 'outdoor',
      goals: ['mental_health', 'stress_relief', 'nature'],
      energyLevel: ['low', 'medium'],
      location: 'outdoor'
    },
    {
      id: 'ex_6',
      name: 'Core Blast',
      description: 'Targeted core workout to build strength and stability.',
      duration: 15,
      difficulty: 'intermediate',
      moodBenefit: 'Increases energy, builds confidence, improves posture',
      caloriesBurn: 110,
      equipment: 'None',
      steps: [
        'Crunches: 3 sets of 20',
        'Russian twists: 3 sets of 30',
        'Leg raises: 3 sets of 15',
        'Bicycle crunches: 3 sets of 30',
        'Plank variations: 2 minutes total'
      ],
      type: 'strength',
      goals: ['strength', 'core', 'posture'],
      energyLevel: ['medium', 'high'],
      location: 'both'
    },
    {
      id: 'ex_7',
      name: 'Stretching & Flexibility',
      description: 'Full body stretching routine to improve flexibility and reduce tension.',
      duration: 20,
      difficulty: 'beginner',
      moodBenefit: 'Relieves tension, improves flexibility, calms mind',
      caloriesBurn: 50,
      equipment: 'Yoga mat (optional)',
      steps: [
        'Neck and shoulder rolls',
        'Hamstring stretches',
        'Hip flexor stretches',
        'Spinal twists',
        'Full body relaxation pose'
      ],
      type: 'flexibility',
      goals: ['flexibility', 'stress_relief', 'recovery'],
      energyLevel: ['low', 'medium'],
      location: 'both'
    },
    {
      id: 'ex_8',
      name: 'Cardio Kickboxing',
      description: 'Release stress and burn calories with energizing kickboxing moves.',
      duration: 25,
      difficulty: 'intermediate',
      moodBenefit: 'Releases anger, boosts energy, builds confidence',
      caloriesBurn: 220,
      equipment: 'None',
      steps: [
        'Warm-up: shadow boxing for 3 minutes',
        'Jab-cross combinations: 5 minutes',
        'Front kicks: 5 minutes',
        'Roundhouse kicks: 5 minutes',
        'Cool-down and stretching: 7 minutes'
      ],
      type: 'cardio',
      goals: ['weight_loss', 'stress_relief', 'strength'],
      energyLevel: ['high'],
      location: 'both'
    },
    {
      id: 'ex_9',
      name: 'Beginner Running',
      description: 'Start your running journey with a walk-run interval program.',
      duration: 25,
      difficulty: 'beginner',
      moodBenefit: 'Clears mind, improves cardiovascular health, boosts mood',
      caloriesBurn: 180,
      equipment: 'Running shoes',
      steps: [
        '5-minute brisk walk warm-up',
        'Alternate: 2 minutes jog, 3 minutes walk (repeat 3x)',
        'Focus on breathing and form',
        '5-minute cool-down walk',
        'Light stretching'
      ],
      type: 'cardio',
      goals: ['endurance', 'weight_loss', 'mental_health'],
      energyLevel: ['medium', 'high'],
      location: 'outdoor'
    },
    {
      id: 'ex_10',
      name: 'Power Pilates',
      description: 'Core-focused Pilates routine for strength and stability.',
      duration: 30,
      difficulty: 'intermediate',
      moodBenefit: 'Improves focus, builds core strength, reduces back pain',
      caloriesBurn: 130,
      equipment: 'Mat',
      steps: [
        'Hundred breathing exercise',
        'Roll-ups: 10 reps',
        'Single leg circles: 10 each side',
        'Teaser variations',
        'Cool-down stretches'
      ],
      type: 'strength',
      goals: ['core', 'flexibility', 'posture'],
      energyLevel: ['medium'],
      location: 'both'
    },
    {
      id: 'ex_11',
      name: 'Meditation & Breathwork',
      description: 'Calm your mind with guided meditation and breathing exercises.',
      duration: 15,
      difficulty: 'beginner',
      moodBenefit: 'Reduces anxiety, improves focus, promotes calm',
      caloriesBurn: 20,
      equipment: 'None',
      steps: [
        'Find a comfortable seated position',
        'Box breathing: 4-4-4-4 for 5 minutes',
        'Body scan meditation: 5 minutes',
        'Gratitude visualization: 3 minutes',
        'Gentle return to awareness: 2 minutes'
      ],
      type: 'mindful',
      goals: ['mental_health', 'stress_relief', 'focus'],
      energyLevel: ['low', 'medium'],
      location: 'both'
    },
    {
      id: 'ex_12',
      name: 'Full Body Circuit',
      description: 'Complete workout hitting all major muscle groups.',
      duration: 35,
      difficulty: 'advanced',
      moodBenefit: 'Maximizes endorphins, builds strength, improves overall fitness',
      caloriesBurn: 280,
      equipment: 'Dumbbells (optional)',
      steps: [
        'Warm-up: 5 minutes dynamic movements',
        'Circuit 1: Push-ups, squats, planks (3 rounds)',
        'Circuit 2: Lunges, dips, mountain climbers (3 rounds)',
        'Circuit 3: Burpees, bicycle crunches, jumping jacks (3 rounds)',
        'Cool-down: 5 minutes stretching'
      ],
      type: 'strength',
      goals: ['strength', 'endurance', 'weight_loss'],
      energyLevel: ['high'],
      location: 'both'
    }
  ];

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (userPreferences) {
      generateAIRecommendations();
    }
  }, [userPreferences]);

  const loadUserData = async () => {
    try {
      // Load user preferences
      const prefsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/exercise-preferences/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      if (prefsResponse.ok) {
        const prefsData = await prefsResponse.json();
        if (prefsData.success && prefsData.preferences) {
          setUserPreferences(prefsData.preferences);
        } else {
          setShowPreferencesSetup(true);
        }
      } else {
        setShowPreferencesSetup(true);
      }

      // Load exercise logs
      const logsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/exercise-logs/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      if (logsResponse.ok) {
        const logsData = await logsResponse.json();
        if (logsData.success && logsData.logs) {
          setExerciseLogs(logsData.logs);
          calculateWeeklyStats(logsData.logs);
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      setShowPreferencesSetup(true);
    }
  };

  const calculateWeeklyStats = (logs: ExerciseLog[]) => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const weeklyLogs = logs.filter(log => new Date(log.completedAt) >= oneWeekAgo);
    
    const total = weeklyLogs.length;
    const calories = weeklyLogs.reduce((sum, log) => {
      const exercise = exerciseDatabase.find(ex => ex.id === log.exerciseId);
      return sum + (exercise?.caloriesBurn || 0);
    }, 0);

    setWeeklyStats({ total, calories });
  };

  const generateAIRecommendations = () => {
    if (!userPreferences) return;

    // AI-powered filtering based on user preferences
    let scored = exerciseDatabase.map(exercise => {
      let score = 0;

      // Energy level match (30 points)
      if (exercise.energyLevel.includes(userPreferences.energyLevel)) {
        score += 30;
      }

      // Time match (20 points)
      if (exercise.duration <= userPreferences.timeAvailable) {
        score += 20;
      } else if (exercise.duration <= userPreferences.timeAvailable + 10) {
        score += 10;
      }

      // Goals match (25 points)
      const goalMatches = exercise.goals.filter(g => 
        userPreferences.fitnessGoals.includes(g)
      ).length;
      score += goalMatches * 8;

      // Preferred types (15 points)
      if (userPreferences.preferredTypes.includes(exercise.type)) {
        score += 15;
      }

      // Location match (10 points)
      if (exercise.location === userPreferences.location || 
          exercise.location === 'both' || 
          userPreferences.location === 'both') {
        score += 10;
      }

      // Fitness level match (bonus)
      if (exercise.difficulty === userPreferences.fitnessLevel) {
        score += 15;
      } else if (
        (userPreferences.fitnessLevel === 'intermediate' && exercise.difficulty === 'beginner') ||
        (userPreferences.fitnessLevel === 'advanced' && exercise.difficulty !== 'beginner')
      ) {
        score += 8;
      }

      return { exercise, score };
    });

    // Sort by score and filter minimum threshold
    scored = scored.filter(item => item.score >= 30)
                   .sort((a, b) => b.score - a.score);

    // Shuffle top recommendations for variety
    const topScored = scored.slice(0, 10);
    const shuffled = topScored.sort(() => Math.random() - 0.5);
    
    setRecommendedExercises(shuffled.slice(0, 6).map(item => item.exercise));
  };

  const handleRegenerateRecommendations = () => {
    generateAIRecommendations();
    toast.success('✨ Fresh AI-powered recommendations generated!');
  };

  const savePreferences = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/exercise-preferences/${userId}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ preferences: formData })
        }
      );

      if (response.ok) {
        setUserPreferences(formData);
        setShowPreferencesSetup(false);
        toast.success('🎯 Preferences saved! Generating personalized recommendations...');
      } else {
        toast.error('Failed to save preferences. Please try again.');
      }
    } catch (error) {
      console.error('Error saving preferences:', error);
      toast.error('Failed to save preferences. Please try again.');
    }
  };

  const startExercise = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsExercising(true);
    setExerciseProgress(0);

    const interval = setInterval(() => {
      setExerciseProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          completeExercise(exercise);
          return 100;
        }
        return prev + (100 / (exercise.duration * 60));
      });
    }, 1000);
  };

  const completeExercise = async (exercise: Exercise) => {
    const log: ExerciseLog = {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      completedAt: new Date().toISOString(),
      duration: exercise.duration
    };

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/exercise-logs/${userId}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ log })
        }
      );

      if (response.ok) {
        setExerciseLogs([...exerciseLogs, log]);
        calculateWeeklyStats([...exerciseLogs, log]);
        toast.success(`🎉 Great job! You burned ${exercise.caloriesBurn} calories!`);
      }
    } catch (error) {
      console.error('Error logging exercise:', error);
    }

    setIsExercising(false);
    setSelectedExercise(null);
    setExerciseProgress(0);
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      fitnessGoals: prev.fitnessGoals.includes(goal)
        ? prev.fitnessGoals.filter(g => g !== goal)
        : [...prev.fitnessGoals, goal]
    }));
  };

  const toggleType = (type: string) => {
    setFormData(prev => ({
      ...prev,
      preferredTypes: prev.preferredTypes.includes(type)
        ? prev.preferredTypes.filter(t => t !== type)
        : [...prev.preferredTypes, type]
    }));
  };

  const ExerciseCard = ({ exercise, index }: { exercise: Exercise; index: number; }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="h-full hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20 hover:border-primary/40 bg-gradient-to-br from-white/95 to-purple-50/50 dark:from-slate-800/95 dark:to-purple-900/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-primary" />
                {exercise.name}
              </CardTitle>
              <Badge variant="outline" className="mb-2">
                {exercise.type}
              </Badge>
              <Badge variant="secondary" className="ml-2">
                {exercise.difficulty}
              </Badge>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">{exercise.description}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-3">
              <Timer className="w-5 h-5 mx-auto mb-1 text-primary" />
              <p className="text-sm font-semibold">{exercise.duration} min</p>
            </div>
            <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-3">
              <Flame className="w-5 h-5 mx-auto mb-1 text-red-600 dark:text-red-400" />
              <p className="text-sm font-semibold">{exercise.caloriesBurn} cal</p>
            </div>
            <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-3">
              <Heart className="w-5 h-5 mx-auto mb-1 text-pink-600 dark:text-pink-400" />
              <p className="text-sm font-semibold">Mood+</p>
            </div>
          </div>

          <div className="bg-purple-50/50 dark:bg-purple-900/20 rounded-lg p-3">
            <p className="text-xs font-medium text-purple-900 dark:text-purple-200 mb-1">
              <Sparkles className="w-3 h-3 inline mr-1" />
              Benefits:
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300">{exercise.moodBenefit}</p>
          </div>

          <Button 
            onClick={() => startExercise(exercise)}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Workout
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );

  // Preferences Setup Multi-Step Form
  if (showPreferencesSetup) {
    const fitnessGoalOptions = [
      { id: 'weight_loss', label: 'Weight Loss', emoji: '🔥' },
      { id: 'strength', label: 'Build Strength', emoji: '💪' },
      { id: 'flexibility', label: 'Flexibility', emoji: '🧘' },
      { id: 'stress_relief', label: 'Stress Relief', emoji: '😌' },
      { id: 'mental_health', label: 'Mental Health', emoji: '🧠' },
      { id: 'endurance', label: 'Endurance', emoji: '🏃' },
      { id: 'confidence', label: 'Confidence', emoji: '✨' }
    ];

    const exerciseTypeOptions = [
      { id: 'cardio', label: 'Cardio', emoji: '🏃' },
      { id: 'strength', label: 'Strength', emoji: '💪' },
      { id: 'flexibility', label: 'Flexibility', emoji: '🧘' },
      { id: 'mindful', label: 'Mindful', emoji: '🧘‍♀️' },
      { id: 'outdoor', label: 'Outdoor', emoji: '🌳' },
      { id: 'hiit', label: 'HIIT', emoji: '⚡' }
    ];

    const steps = [
      {
        title: "What's your current energy level?",
        subtitle: "We'll match exercises to how you're feeling right now",
        content: (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: 'low', label: 'Low Energy', emoji: '😴', desc: 'Feeling tired or drained' },
                { value: 'medium', label: 'Medium Energy', emoji: '😊', desc: 'Ready for moderate activity' },
                { value: 'high', label: 'High Energy', emoji: '⚡', desc: 'Pumped and ready to go!' }
              ].map(option => (
                <motion.div
                  key={option.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant={formData.energyLevel === option.value ? "default" : "outline"}
                    className="w-full h-auto py-4 justify-start"
                    onClick={() => setFormData({ ...formData, energyLevel: option.value as any })}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <span className="text-2xl">{option.emoji}</span>
                      <div className="text-left">
                        <div className="font-semibold">{option.label}</div>
                        <div className="text-xs opacity-70">{option.desc}</div>
                      </div>
                    </div>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        )
      },
      {
        title: "How much time do you have?",
        subtitle: "We'll find workouts that fit your schedule",
        content: (
          <div className="space-y-6">
            <div>
              <Label className="mb-4 block">Available Time: {formData.timeAvailable} minutes</Label>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={formData.timeAvailable}
                onChange={(e) => setFormData({ ...formData, timeAvailable: parseInt(e.target.value) })}
                className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer dark:bg-purple-700"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>10 min</span>
                <span>60 min</span>
              </div>
            </div>
          </div>
        )
      },
      {
        title: "What are your fitness goals?",
        subtitle: "Select all that apply - the more we know, the better!",
        content: (
          <div className="grid grid-cols-2 gap-3">
            {fitnessGoalOptions.map(goal => (
              <motion.div
                key={goal.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={formData.fitnessGoals.includes(goal.id) ? "default" : "outline"}
                  className="w-full h-auto py-4"
                  onClick={() => toggleGoal(goal.id)}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{goal.emoji}</span>
                    <span className="text-xs">{goal.label}</span>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        )
      },
      {
        title: "What types of exercise do you enjoy?",
        subtitle: "Pick your favorites - we'll prioritize these",
        content: (
          <div className="grid grid-cols-2 gap-3">
            {exerciseTypeOptions.map(type => (
              <motion.div
                key={type.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={formData.preferredTypes.includes(type.id) ? "default" : "outline"}
                  className="w-full h-auto py-4"
                  onClick={() => toggleType(type.id)}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{type.emoji}</span>
                    <span className="text-xs">{type.label}</span>
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>
        )
      },
      {
        title: "Final details",
        subtitle: "Just a few more questions to personalize your experience",
        content: (
          <div className="space-y-6">
            <div>
              <Label>Preferred Location</Label>
              <Select value={formData.location} onValueChange={(value: any) => setFormData({ ...formData, location: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="indoor">🏠 Indoor</SelectItem>
                  <SelectItem value="outdoor">🌳 Outdoor</SelectItem>
                  <SelectItem value="both">✨ Both</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Fitness Level</Label>
              <Select value={formData.fitnessLevel} onValueChange={(value: any) => setFormData({ ...formData, fitnessLevel: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">🌱 Beginner</SelectItem>
                  <SelectItem value="intermediate">🏃 Intermediate</SelectItem>
                  <SelectItem value="advanced">💪 Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Age</Label>
              <Input
                type="number"
                min="15"
                max="25"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 18 })}
              />
            </div>

            <div>
              <Label>Any physical limitations? (Optional)</Label>
              <Input
                placeholder="e.g., knee pain, back issues..."
                value={formData.limitations}
                onChange={(e) => setFormData({ ...formData, limitations: e.target.value })}
              />
            </div>
          </div>
        )
      }
    ];

    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="backdrop-blur-xl bg-gradient-to-br from-purple-50/95 to-pink-50/95 dark:from-purple-900/40 dark:to-pink-900/40 border-2 border-primary/30 dark:border-primary/50 shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Brain className="w-10 h-10 text-primary" />
                </motion.div>
                <div>
                  <CardTitle className="text-2xl">AI Exercise Curator</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Let's create your perfect workout plan
                  </p>
                </div>
              </div>
              
              <Progress value={(currentStep / (steps.length - 1)) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                Step {currentStep + 1} of {steps.length}
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-semibold mb-2">{steps[currentStep].title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{steps[currentStep].subtitle}</p>
                {steps[currentStep].content}
              </motion.div>

              <div className="flex gap-3 pt-6 border-t">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="flex-1"
                  >
                    Previous
                  </Button>
                )}
                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
                    disabled={
                      (currentStep === 2 && formData.fitnessGoals.length === 0) ||
                      (currentStep === 3 && formData.preferredTypes.length === 0)
                    }
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    onClick={savePreferences}
                    className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
                    disabled={formData.fitnessGoals.length === 0 || formData.preferredTypes.length === 0}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate My Plan
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Active Exercise View
  if (isExercising && selectedExercise) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-blur-xl bg-gradient-to-br from-purple-50/95 to-pink-50/95 dark:from-purple-900/40 dark:to-pink-900/40 border-2 border-primary/30 dark:border-primary/50 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="flex items-center gap-2">
                  <Activity className="w-6 h-6 text-primary dark:text-primary animate-pulse" />
                  {selectedExercise.name} In Progress
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{Math.round(exerciseProgress)}%</span>
                </div>
                <Progress value={exerciseProgress} className="h-4" />
              </div>

              <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-6">
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Steps to Follow:
                </h4>
                <ol className="space-y-3">
                  {selectedExercise.steps.map((step, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-3"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center text-primary dark:text-primary font-medium">
                        {index + 1}
                      </span>
                      <span className="text-sm text-slate-700 dark:text-slate-300 flex-1">{step}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-4 text-center">
                  <Timer className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{selectedExercise.duration}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">minutes</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-4 text-center">
                  <Flame className="w-6 h-6 mx-auto mb-2 text-red-600 dark:text-red-400" />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{selectedExercise.caloriesBurn}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">calories</p>
                </div>
                <div className="bg-white/80 dark:bg-slate-900/50 rounded-xl p-4 text-center">
                  <Heart className="w-6 h-6 mx-auto mb-2 text-pink-600 dark:text-pink-400" />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">+</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">mood boost</p>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  setIsExercising(false);
                  setSelectedExercise(null);
                  setExerciseProgress(0);
                }}
                className="w-full"
              >
                Stop Exercise
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main Exercise Recommender View
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Dumbbell className="w-10 h-10 text-primary dark:text-primary" />
            </motion.div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Exercise Recommender</h1>
              <p className="text-slate-600 dark:text-slate-300">
                {userPreferences ? (
                  <span className="flex items-center gap-2">
                    Personalized workouts powered by AI 
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="inline-block"
                    >
                      ✨
                    </motion.span>
                  </span>
                ) : (
                  'Complete your preferences to get started!'
                )}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {userPreferences && recommendedExercises.length > 0 && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  onClick={handleRegenerateRecommendations}
                  className="flex items-center gap-2 border-2 border-primary/30 hover:border-primary hover:bg-primary/10"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span className="hidden sm:inline">Regenerate</span>
                </Button>
              </motion.div>
            )}
            <Button 
              variant="outline" 
              onClick={() => setShowPreferencesSetup(true)}
              className="flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Edit Preferences</span>
            </Button>
          </div>
        </div>

        {/* Weekly Stats */}
        {weeklyStats.total > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-gradient-to-r from-purple-50/90 to-pink-50/90 dark:from-purple-900/40 dark:to-pink-900/40 border-2 border-primary/30 dark:border-primary/50 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Your Week at a Glance
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
              <div className="bg-white/80 dark:bg-slate-800/80 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Activity className="w-5 h-5 text-primary dark:text-primary" />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{weeklyStats.total}</p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">Workouts This Week</p>
              </div>
              <div className="bg-white/80 dark:bg-slate-800/80 rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Flame className="w-5 h-5 text-red-600" />
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{weeklyStats.calories}</p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">Calories Burned</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recommended Exercises */}
        <Tabs defaultValue="recommended" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="recommended">
              <Sparkles className="w-4 h-4 mr-2" />
              For You
            </TabsTrigger>
            <TabsTrigger value="all">
              <Dumbbell className="w-4 h-4 mr-2" />
              All Exercises
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommended" className="space-y-4 mt-6">
            {recommendedExercises.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="p-8 text-center backdrop-blur-xl bg-gradient-to-br from-purple-50/80 to-pink-50/80 dark:from-purple-900/30 dark:to-pink-900/30 border-2 border-dashed border-primary/30">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Brain className="w-16 h-16 mx-auto mb-4 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">
                    🎯 Let's Get You Started!
                  </h3>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    Complete your fitness preferences and our AI will curate the perfect workout plan tailored just for you!
                  </p>
                  <Button 
                    onClick={() => setShowPreferencesSetup(true)}
                    className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
                    size="lg"
                  >
                    <Brain className="w-5 h-5 mr-2" />
                    Set Up AI Preferences
                  </Button>
                </Card>
              </motion.div>
            ) : (
              <>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-purple-100/80 to-pink-100/80 dark:from-purple-900/40 dark:to-pink-900/40 rounded-xl p-4 border-2 border-primary/20"
                >
                  <p className="text-sm text-center text-slate-700 dark:text-slate-300">
                    <Brain className="w-4 h-4 inline mr-1 text-primary" />
                    <strong>AI-Curated!</strong> We analyzed your preferences and found {recommendedExercises.length} perfect exercises for you
                  </p>
                </motion.div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recommendedExercises.map((exercise, index) => (
                    <ExerciseCard 
                      key={exercise.id}
                      exercise={exercise}
                      index={index}
                    />
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="all" className="space-y-4 mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exerciseDatabase.map((exercise, index) => (
                <ExerciseCard 
                  key={exercise.id}
                  exercise={exercise}
                  index={index}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
