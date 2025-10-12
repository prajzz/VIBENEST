import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Shield, Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import { 
  validateEmail, 
  validatePassword, 
  validatePasswordMatch, 
  validateName,
  getPasswordStrength,
  getPasswordStrengthLabel,
  getPasswordStrengthColor
} from "../utils/validation";
import { sanitizeEmail, sanitizeName } from "../utils/sanitize";

interface AuthFormProps {
  onLogin: (email: string, password: string) => void;
  onRegister: (email: string, password: string, name: string) => void;
}

export function AuthForm({ onLogin, onRegister }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});
  const [registerErrors, setRegisterErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);

  const handleLoginEmailBlur = () => {
    const validation = validateEmail(loginForm.email);
    setLoginErrors(prev => ({ ...prev, email: validation.error }));
  };

  const handleRegisterNameBlur = () => {
    const validation = validateName(registerForm.name);
    setRegisterErrors(prev => ({ ...prev, name: validation.error }));
  };

  const handleRegisterEmailBlur = () => {
    const validation = validateEmail(registerForm.email);
    setRegisterErrors(prev => ({ ...prev, email: validation.error }));
  };

  const handleRegisterPasswordBlur = () => {
    const validation = validatePassword(registerForm.password);
    setRegisterErrors(prev => ({ ...prev, password: validation.error }));
  };

  const handleRegisterConfirmPasswordBlur = () => {
    const validation = validatePasswordMatch(registerForm.password, registerForm.confirmPassword);
    setRegisterErrors(prev => ({ ...prev, confirmPassword: validation.error }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const emailValidation = validateEmail(loginForm.email);
    const passwordValidation = validatePassword(loginForm.password);
    
    if (!emailValidation.isValid || !passwordValidation.isValid) {
      setLoginErrors({
        email: emailValidation.error,
        password: passwordValidation.error
      });
      return;
    }

    setIsLoginLoading(true);
    // Simulate async operation
    setTimeout(() => {
      onLogin(sanitizeEmail(loginForm.email), loginForm.password);
      setIsLoginLoading(false);
    }, 500);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const nameValidation = validateName(registerForm.name);
    const emailValidation = validateEmail(registerForm.email);
    const passwordValidation = validatePassword(registerForm.password);
    const passwordMatchValidation = validatePasswordMatch(registerForm.password, registerForm.confirmPassword);
    
    if (!nameValidation.isValid || !emailValidation.isValid || !passwordValidation.isValid || !passwordMatchValidation.isValid) {
      setRegisterErrors({
        name: nameValidation.error,
        email: emailValidation.error,
        password: passwordValidation.error,
        confirmPassword: passwordMatchValidation.error
      });
      return;
    }

    setIsRegisterLoading(true);
    // Simulate async operation
    setTimeout(() => {
      onRegister(sanitizeEmail(registerForm.email), registerForm.password, sanitizeName(registerForm.name));
      setIsRegisterLoading(false);
    }, 500);
  };

  const passwordStrength = getPasswordStrength(registerForm.password);
  const passwordStrengthLabel = getPasswordStrengthLabel(passwordStrength);
  const passwordStrengthColor = getPasswordStrengthColor(passwordStrength);

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-300"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-md">
        <motion.div 
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="bg-primary rounded-full p-3 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-foreground">Welcome to Vibenest 🌟</h1>
          <p className="text-muted-foreground mt-2">Your safe space for mental wellness 💙</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
            <Card className="shadow-2xl border-2 border-primary/20 hover:border-primary/40 transition-all backdrop-blur-xl bg-card/95">
              <CardHeader>
                <CardTitle>Let's Get Started! ✨</CardTitle>
                <CardDescription>
                  Sign in to access your personal wellness dashboard and connect with our supportive community.
                </CardDescription>
              </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                <TabsTrigger value="login" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white">
                  🔐 Login
                </TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white">
                  ✨ Register
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => {
                        setLoginForm({ ...loginForm, email: e.target.value });
                        setLoginErrors(prev => ({ ...prev, email: undefined }));
                      }}
                      onBlur={handleLoginEmailBlur}
                      className={`transition-all ${loginErrors.email ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                      aria-invalid={!!loginErrors.email}
                      aria-describedby={loginErrors.email ? "login-email-error" : undefined}
                      required
                    />
                    {loginErrors.email && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="login-email-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {loginErrors.email}
                      </motion.div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        value={loginForm.password}
                        onChange={(e) => {
                          setLoginForm({ ...loginForm, password: e.target.value });
                          setLoginErrors(prev => ({ ...prev, password: undefined }));
                        }}
                        className={`transition-all ${loginErrors.password ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                        aria-invalid={!!loginErrors.password}
                        aria-describedby={loginErrors.password ? "login-password-error" : undefined}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {loginErrors.password && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="login-password-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {loginErrors.password}
                      </motion.div>
                    )}
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all" disabled={isLoginLoading}>
                      {isLoginLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                          </motion.div>
                          Signing In...
                        </>
                      ) : (
                        <>🚀 Sign In</>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>
              
              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">Full Name</Label>
                    <Input
                      id="register-name"
                      type="text"
                      value={registerForm.name}
                      onChange={(e) => {
                        setRegisterForm({ ...registerForm, name: e.target.value });
                        setRegisterErrors(prev => ({ ...prev, name: undefined }));
                      }}
                      onBlur={handleRegisterNameBlur}
                      className={`transition-all ${registerErrors.name ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                      aria-invalid={!!registerErrors.name}
                      aria-describedby={registerErrors.name ? "register-name-error" : undefined}
                      required
                    />
                    {registerErrors.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="register-name-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {registerErrors.name}
                      </motion.div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      value={registerForm.email}
                      onChange={(e) => {
                        setRegisterForm({ ...registerForm, email: e.target.value });
                        setRegisterErrors(prev => ({ ...prev, email: undefined }));
                      }}
                      onBlur={handleRegisterEmailBlur}
                      className={`transition-all ${registerErrors.email ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                      aria-invalid={!!registerErrors.email}
                      aria-describedby={registerErrors.email ? "register-email-error" : undefined}
                      required
                    />
                    {registerErrors.email && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="register-email-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {registerErrors.email}
                      </motion.div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        value={registerForm.password}
                        onChange={(e) => {
                          setRegisterForm({ ...registerForm, password: e.target.value });
                          setRegisterErrors(prev => ({ ...prev, password: undefined }));
                        }}
                        onBlur={handleRegisterPasswordBlur}
                        className={`transition-all ${registerErrors.password ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                        aria-invalid={!!registerErrors.password}
                        aria-describedby={registerErrors.password ? "register-password-error" : undefined}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {registerErrors.password && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="register-password-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {registerErrors.password}
                      </motion.div>
                    )}
                    {registerForm.password && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Password strength:</span>
                          <span className={`font-medium ${passwordStrength >= 3 ? 'text-green-600' : passwordStrength >= 2 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {passwordStrengthLabel}
                          </span>
                        </div>
                        <Progress value={(passwordStrength / 4) * 100} className="h-2" />
                      </motion.div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        value={registerForm.confirmPassword}
                        onChange={(e) => {
                          setRegisterForm({ ...registerForm, confirmPassword: e.target.value });
                          setRegisterErrors(prev => ({ ...prev, confirmPassword: undefined }));
                        }}
                        onBlur={handleRegisterConfirmPasswordBlur}
                        className={`transition-all ${registerErrors.confirmPassword ? "border-destructive" : "focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"}`}
                        aria-invalid={!!registerErrors.confirmPassword}
                        aria-describedby={registerErrors.confirmPassword ? "register-confirm-password-error" : undefined}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {registerErrors.confirmPassword && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-destructive"
                        id="register-confirm-password-error"
                      >
                        <AlertCircle className="w-4 h-4" />
                        {registerErrors.confirmPassword}
                      </motion.div>
                    )}
                    {registerForm.confirmPassword && registerForm.password === registerForm.confirmPassword && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-sm text-green-600"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Passwords match
                      </motion.div>
                    )}
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl transition-all" disabled={isRegisterLoading}>
                      {isRegisterLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <AlertCircle className="w-4 h-4" />
                          </motion.div>
                          Creating Account...
                        </>
                      ) : (
                        <>🎉 Create Account</>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </TabsContent>
            </Tabs>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Alert className="mt-6 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 dark:border-blue-800 hover:shadow-lg transition-all">
                <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <AlertDescription className="text-blue-800 dark:text-blue-200">
                  <p className="font-medium mb-1">🔒 Your Privacy Matters</p>
                  <p className="text-sm text-blue-600 dark:text-blue-300">
                    All your data is encrypted and secure. We never share your personal information.
                  </p>
                </AlertDescription>
              </Alert>
            </motion.div>
          </CardContent>
        </Card>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}