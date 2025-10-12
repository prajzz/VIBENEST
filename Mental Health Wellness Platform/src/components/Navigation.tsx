import { Button } from "./ui/button";
import { Heart, Menu, User, Lock, Moon, Sun } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useTheme } from "./ThemeProvider";
import { motion } from "motion/react";
import vibenestLogo from "figma:asset/1a895d7d994cc50d99be337f9acf50611c158a32.png";

interface NavigationProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
  isAuthenticated: boolean;
  onAuthToggle: () => void;
  onGoBack?: () => void;
  onGoForward?: () => void;
  canGoBack?: boolean;
  canGoForward?: boolean;
}

export function Navigation({ 
  currentSection, 
  onSectionChange, 
  isAuthenticated, 
  onAuthToggle
}: NavigationProps) {
  const { theme, toggleTheme } = useTheme();
  
  const navItems = [
    { id: 'home', label: 'Home', emoji: '🏠' },
    { id: 'dashboard', label: 'Dashboard', authRequired: true, emoji: '📊' },
    { id: 'ai-coach', label: 'AI Coach', authRequired: true, emoji: '🤖' },
    { id: 'journal', label: 'Journal', authRequired: true, emoji: '📔' },
    { id: 'exercise', label: 'Exercise', authRequired: true, emoji: '💪' },
    { id: 'wellness', label: 'Wellness', authRequired: true, emoji: '🧘' },
    { id: 'community', label: 'Community', authRequired: true, emoji: '💬' },
    { id: 'resources', label: 'Resources', emoji: '📚' },
    { id: 'help', label: 'Support', emoji: '🆘' },
  ];

  const NavItems = ({ mobile = false }) => (
    <>
      {navItems.map((item) => {
        if (item.authRequired && !isAuthenticated) return null;
        return (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant={currentSection === item.id ? "default" : "ghost"}
              onClick={() => onSectionChange(item.id)}
              className={mobile ? "justify-start w-full transition-all hover:translate-x-1 hover:bg-primary/10" : "transition-all hover:bg-primary/10 hover:shadow-lg"}
              aria-current={currentSection === item.id ? "page" : undefined}
              aria-label={`Navigate to ${item.label}`}
            >
              <span className="mr-2">{item.emoji}</span>
              {item.label}
            </Button>
          </motion.div>
        );
      })}
    </>
  );

  return (
    <motion.nav 
      className="backdrop-blur-xl bg-card/60 border-b border-white/20 dark:border-white/10 sticky top-0 z-50 shadow-lg transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSectionChange('home')}>
            <motion.div 
              className="relative w-12 h-12"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-primary rounded-full blur-md opacity-50" />
              <img 
                src={vibenestLogo} 
                alt="Vibenest Logo" 
                className="relative w-12 h-12 object-contain rounded-full bg-white/90 p-1"
              />
            </motion.div>
            <span className="text-xl font-bold text-foreground">
              Vibenest
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavItems />
          </div>

          {/* Auth Button & Mobile Menu */}
          <div className="flex items-center space-x-2">

            {/* Theme Toggle */}
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="transition-all hover:bg-primary/10 hover:shadow-md"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: theme === 'dark' ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === 'light' ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Sun className="w-5 h-5" />
                  )}
                </motion.div>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={isAuthenticated ? "outline" : "default"}
                onClick={onAuthToggle}
                className={`flex items-center space-x-2 transition-all shadow-md hover:shadow-lg ${
                  !isAuthenticated ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700' : 'hover:bg-destructive/10'
                }`}
              >
                {isAuthenticated ? <Lock className="w-4 h-4" /> : <User className="w-4 h-4" />}
                <span className="hidden sm:inline">{isAuthenticated ? '👋 Logout' : '✨ Login'}</span>
              </Button>
            </motion.div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-2 mt-8">
                  <NavItems mobile />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}