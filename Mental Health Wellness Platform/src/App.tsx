import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HeroOnboarding } from "./components/HeroOnboarding";
import { AuthForm } from "./components/AuthForm";
import { Dashboard } from "./components/Dashboard";
import { WellnessTools } from "./components/WellnessTools";
import { ResourceLibrary } from "./components/ResourceLibrary";
import { CommunityForum } from "./components/CommunityForum";
import { HabitTracker } from "./components/HabitTracker";
import { HelpSupport } from "./components/HelpSupport";
import { AICoach } from "./components/AICoach";
import { JournalingHub } from "./components/JournalingHub";
import { ExerciseRecommender } from "./components/ExerciseRecommender";
import { ThemeProvider } from "./components/ThemeProvider";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";
import { motion, AnimatePresence } from "motion/react";

interface User {
  name: string;
  email: string;
}

export default function App() {
  const [currentSection, setCurrentSection] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);

  const handleLogin = (email: string, password: string) => {
    // Mock authentication - in real app, this would validate against backend
    const name = email.split('@')[0];
    setUser({ name: name.charAt(0).toUpperCase() + name.slice(1), email });
    setIsAuthenticated(true);
    setShowAuth(false);
    handleSectionChange('dashboard');
    toast.success(`Welcome back, ${name}!`);
  };

  const handleRegister = (email: string, password: string, name: string) => {
    // Mock registration - in real app, this would create account in backend
    setUser({ name, email });
    setIsAuthenticated(true);
    setShowAuth(false);
    handleSectionChange('dashboard');
    toast.success(`Welcome to Vibenest, ${name}!`);
  };

  const handleAuthToggle = () => {
    if (isAuthenticated) {
      setIsAuthenticated(false);
      setUser(null);
      handleSectionChange('home');
      toast.success('Logged out successfully');
    } else {
      setShowAuth(true);
    }
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      handleSectionChange('dashboard');
    } else {
      setShowAuth(true);
    }
  };

  const handleMoodQuizComplete = (mood: string) => {
    toast.success(`Mood detected: ${mood}. Let's personalize your experience!`);
  };

  const handleExploreResources = () => {
    handleSectionChange('resources');
  };

  const handleSectionChange = (section: string) => {
    // Don't change if it's the same section
    if (section === currentSection) return;
    
    setCurrentSection(section);
    if (showAuth) {
      setShowAuth(false);
    }
  };

  // Show auth form if requested
  if (showAuth) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-background transition-colors duration-300">
          <AuthForm 
            onLogin={handleLogin} 
            onRegister={handleRegister}
          />
          <Toaster />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background transition-colors duration-300 relative overflow-hidden">
        {/* Floating Wellness Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          {/* Floating orbs with wellness vibes */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`wellness-orb-${i}`}
              className="absolute rounded-full opacity-20 blur-3xl"
              style={{
                width: `${100 + i * 60}px`,
                height: `${100 + i * 60}px`,
                background: `radial-gradient(circle, ${
                  i % 4 === 0 ? 'rgba(167, 139, 250, 0.4)' : 
                  i % 4 === 1 ? 'rgba(240, 171, 252, 0.4)' : 
                  i % 4 === 2 ? 'rgba(94, 234, 212, 0.4)' :
                  'rgba(196, 181, 253, 0.4)'
                }, transparent)`,
                left: `${(i * 15) % 90}%`,
                top: `${(i * 12) % 80}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, 30, 0],
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.8,
              }}
            />
          ))}

          {/* Subtle sparkles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute w-2 h-2 bg-gradient-to-br from-white to-primary rounded-full"
              style={{
                left: `${(i * 8 + 10) % 95}%`,
                top: `${(i * 7 + 5) % 90}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <Navigation
            currentSection={currentSection}
            onSectionChange={handleSectionChange}
            isAuthenticated={isAuthenticated}
            onAuthToggle={handleAuthToggle}
          />
        
        <main role="main" aria-label="Main content">
          <AnimatePresence mode="wait">
            {currentSection === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <HeroOnboarding
                  onGetStarted={handleGetStarted}
                  onMoodQuizComplete={handleMoodQuizComplete}
                />
              </motion.div>
            )}
            
            {currentSection === 'dashboard' && isAuthenticated && user && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard userName={user.name} />
              </motion.div>
            )}
            
            {currentSection === 'wellness' && isAuthenticated && (
              <motion.div
                key="wellness"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <WellnessTools />
              </motion.div>
            )}
            
            {currentSection === 'resources' && (
              <motion.div
                key="resources"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ResourceLibrary />
              </motion.div>
            )}
            
            {currentSection === 'community' && isAuthenticated && (
              <motion.div
                key="community"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CommunityForum />
              </motion.div>
            )}
            
            {currentSection === 'habits' && isAuthenticated && (
              <motion.div
                key="habits"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <HabitTracker />
              </motion.div>
            )}
            
            {currentSection === 'help' && (
              <motion.div
                key="help"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <HelpSupport />
              </motion.div>
            )}

            {currentSection === 'ai-coach' && isAuthenticated && (
              <motion.div
                key="ai-coach"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AICoach />
              </motion.div>
            )}

            {currentSection === 'journal' && isAuthenticated && (
              <motion.div
                key="journal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <JournalingHub />
              </motion.div>
            )}

            {currentSection === 'exercise' && isAuthenticated && (
              <motion.div
                key="exercise"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ExerciseRecommender onSectionChange={handleSectionChange} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        
        <Toaster />
        </div>
      </div>
    </ThemeProvider>
  );
}