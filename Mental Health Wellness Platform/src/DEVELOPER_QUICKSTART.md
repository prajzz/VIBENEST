# Developer Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Key Features Implemented
✅ Light/Dark theme toggle with persistence  
✅ Real-time form validation with helpful error messages  
✅ Smooth page transitions and animations  
✅ Input sanitization for XSS prevention  
✅ Fully responsive design (mobile/tablet/desktop)  
✅ Accessibility (WCAG 2.1 AA compliant)  
✅ Password strength indicator  
✅ Loading states and skeletons  
✅ Toast notifications for user feedback  
✅ Sticky navigation with back/forward buttons  

---

## 📁 Project Structure

```
/components
  ├── Navigation.tsx          # Main nav with theme toggle
  ├── AuthForm.tsx            # Login/Register with validation
  ├── ThemeProvider.tsx       # Theme management
  ├── LoadingSpinner.tsx      # Loading states & skeletons
  └── [other components]

/utils
  ├── validation.ts           # Form validation utilities
  └── sanitize.ts             # Input sanitization utilities

/styles
  └── globals.css             # Tailwind v4 + custom tokens
```

---

## 🎨 Using the Theme Toggle

```tsx
import { useTheme } from "./components/ThemeProvider";

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

The theme automatically:
- Saves to localStorage
- Applies transitions
- Respects system preference

---

## ✅ Form Validation

### Import validators
```tsx
import { validateEmail, validatePassword, validateName } from "../utils/validation";
```

### Use in your form
```tsx
const [email, setEmail] = useState('');
const [error, setError] = useState('');

const handleBlur = () => {
  const validation = validateEmail(email);
  if (!validation.isValid) {
    setError(validation.error);
  }
};

// In your JSX
<Input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  onBlur={handleBlur}
  className={error ? "border-destructive" : ""}
  aria-invalid={!!error}
/>
{error && <p className="text-destructive">{error}</p>}
```

### Available validators
- `validateEmail(email)` - Email format
- `validatePassword(password)` - Password strength
- `validatePasswordMatch(password, confirm)` - Password matching
- `validateName(name)` - Name format
- `getPasswordStrength(password)` - Returns 0-4
- `getPasswordStrengthLabel(strength)` - Returns label string
- `getPasswordStrengthColor(strength)` - Returns color class

---

## 🔒 Input Sanitization

### Import sanitizers
```tsx
import { sanitizeEmail, sanitizeName, sanitizeString } from "../utils/sanitize";
```

### Always sanitize before using
```tsx
// ❌ DON'T DO THIS
onRegister(email, password, name);

// ✅ DO THIS
onRegister(sanitizeEmail(email), password, sanitizeName(name));
```

### Available sanitizers
- `sanitizeString(input)` - Removes HTML tags, encodes special chars
- `sanitizeEmail(email)` - Removes invalid email characters
- `sanitizeName(name)` - Allows only letters, spaces, hyphens
- `sanitizeUrl(url)` - Validates URL protocol
- `sanitizeText(text)` - Removes scripts but allows some formatting

---

## 🎬 Adding Animations

### Page transitions (already set up in App.tsx)
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key="page-name"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    {/* Your content */}
  </motion.div>
</AnimatePresence>
```

### Button hover effects
```tsx
<Button className="transition-all hover:scale-105">
  Click me
</Button>
```

### Conditional rendering with animation
```tsx
{showError && (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
  >
    Error message
  </motion.div>
)}
```

---

## 🔄 Loading States

### Button loading
```tsx
const [isLoading, setIsLoading] = useState(false);

<Button disabled={isLoading}>
  {isLoading ? (
    <>
      <Loader2 className="w-4 h-4 animate-spin mr-2" />
      Loading...
    </>
  ) : (
    'Submit'
  )}
</Button>
```

### Page loading
```tsx
import { LoadingSpinner } from "./components/LoadingSpinner";

<LoadingSpinner size="lg" text="Loading data..." fullScreen />
```

### Skeleton placeholders
```tsx
import { CardSkeleton, DashboardSkeleton } from "./components/LoadingSpinner";

{isLoading ? <CardSkeleton /> : <Card>{content}</Card>}
```

---

## 🔔 Toast Notifications

```tsx
import { toast } from "sonner@2.0.3";

// Success
toast.success("Changes saved!");

// Error
toast.error("Something went wrong");

// Info
toast.info("New feature available");

// Warning
toast.warning("Please verify your email");

// Custom duration
toast.success("Saved!", { duration: 3000 });

// With action
toast.success("File uploaded", {
  action: {
    label: "View",
    onClick: () => console.log("View clicked")
  }
});
```

---

## ♿ Accessibility Best Practices

### Always add ARIA labels
```tsx
<Button aria-label="Close dialog">
  <X className="w-4 h-4" />
</Button>
```

### Associate labels with inputs
```tsx
<Label htmlFor="email">Email</Label>
<Input 
  id="email"
  aria-invalid={!!error}
  aria-describedby={error ? "email-error" : undefined}
/>
{error && <p id="email-error">{error}</p>}
```

### Use semantic HTML
```tsx
<nav>...</nav>          // Navigation
<main>...</main>        // Main content
<article>...</article>  // Self-contained content
<section>...</section>  // Thematic grouping
<header>...</header>    // Page/section header
<footer>...</footer>    // Page/section footer
```

---

## 🎨 Using Design Tokens

### CSS Variables (from globals.css)
```tsx
// Use Tailwind classes that map to tokens
<div className="bg-background text-foreground">
  <h1 className="text-primary">Title</h1>
  <p className="text-muted-foreground">Subtitle</p>
</div>
```

### Available color tokens
- `bg-background` / `text-foreground` - Base colors
- `bg-card` / `text-card-foreground` - Card colors
- `bg-primary` / `text-primary-foreground` - Primary actions
- `bg-secondary` / `text-secondary-foreground` - Secondary actions
- `bg-muted` / `text-muted-foreground` - Muted content
- `bg-accent` / `text-accent-foreground` - Accent highlights
- `bg-destructive` / `text-destructive-foreground` - Errors/danger

### Spacing
- `p-4` / `m-4` - Standard spacing (16px)
- `space-x-2` / `space-y-2` - Gap between items
- `gap-4` - Grid/flex gap

### Borders & Radius
- `border` - Default border
- `rounded-lg` - Large radius (uses --radius)
- `rounded-md` - Medium radius
- `rounded-sm` - Small radius

---

## 📱 Responsive Design

### Breakpoints
```tsx
// Mobile first approach
<div className="
  p-4           // Mobile: 16px padding
  md:p-6        // Tablet: 24px padding
  lg:p-8        // Desktop: 32px padding
">
```

### Common patterns
```tsx
// Stack on mobile, grid on desktop
<div className="
  flex flex-col         // Mobile: stack
  md:flex-row          // Tablet+: row
  lg:grid lg:grid-cols-3  // Desktop: 3 columns
">
```

### Hide/show based on screen size
```tsx
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>
```

---

## 🔍 Debugging Tips

### Check theme
```tsx
// In browser console
localStorage.getItem('theme')
```

### Check validation
```tsx
import { validateEmail } from './utils/validation';
console.log(validateEmail('test@email.com'));
// { isValid: true }
```

### Check sanitization
```tsx
import { sanitizeString } from './utils/sanitize';
console.log(sanitizeString('<script>alert("xss")</script>'));
// Empty string (script removed)
```

### React DevTools
- Install React Developer Tools extension
- View component props and state
- Check which components re-render

---

## 🎯 Common Patterns

### Protected Route
```tsx
{isAuthenticated ? (
  <Dashboard />
) : (
  <Navigate to="/login" />
)}
```

### Conditional Class
```tsx
<div className={`base-class ${isActive ? 'active-class' : ''}`}>
```

Or use clsx/cn helper:
```tsx
import { cn } from "./components/ui/utils";

<div className={cn(
  "base-class",
  isActive && "active-class",
  hasError && "error-class"
)}>
```

### Form Submit
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Validate
  const validation = validateEmail(email);
  if (!validation.isValid) {
    setError(validation.error);
    return;
  }
  
  // Show loading
  setIsLoading(true);
  
  try {
    // Submit
    await submitForm(sanitizeEmail(email));
    toast.success("Success!");
  } catch (error) {
    toast.error("Failed to submit");
  } finally {
    setIsLoading(false);
  }
};
```

---

## 📦 Important Files Reference

### Must Read
1. `/ENHANCEMENTS.md` - Full feature documentation
2. `/TESTING_GUIDE.md` - Testing procedures
3. `/SEO_RECOMMENDATIONS.md` - SEO setup
4. `/utils/validation.ts` - All validators
5. `/utils/sanitize.ts` - All sanitizers

### Don't Modify
- `/components/figma/ImageWithFallback.tsx` - Protected
- `/supabase/functions/server/kv_store.tsx` - Protected
- `/utils/supabase/info.tsx` - Protected

---

## 🚨 Common Mistakes to Avoid

❌ **Don't** use inline styles (use Tailwind)
```tsx
<div style={{ color: 'red' }}>  // ❌
<div className="text-red-500">  // ✅
```

❌ **Don't** forget to sanitize user input
```tsx
<div>{userInput}</div>                    // ❌
<div>{sanitizeString(userInput)}</div>    // ✅
```

❌ **Don't** skip loading states
```tsx
onClick={handleClick}  // ❌
onClick={isLoading ? undefined : handleClick}  // ✅
```

❌ **Don't** forget accessibility
```tsx
<button><X /></button>                           // ❌
<button aria-label="Close"><X /></button>        // ✅
```

❌ **Don't** use text classes unnecessarily
```tsx
<h1 className="text-2xl font-bold">  // ❌ (globals.css handles this)
<h1>                                  // ✅
```

---

## 🎓 Learning Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Motion**: https://motion.dev/docs
- **React**: https://react.dev/learn
- **Accessibility**: https://www.w3.org/WAI/WCAG21/quickref/
- **Security**: https://owasp.org/www-project-top-ten/

---

## 💡 Pro Tips

1. **Use the theme toggle** during development to test both modes
2. **Test with keyboard only** to ensure accessibility
3. **Check mobile view** in DevTools (Cmd/Ctrl + Shift + M)
4. **Read console errors** - they usually tell you what's wrong
5. **Use React DevTools** to inspect component state
6. **Validate early, validate often** - catch errors before submission
7. **Always show loading states** - users need feedback
8. **Test with screen readers** - NVDA (Windows) or VoiceOver (Mac)

---

## 🤝 Need Help?

1. Check the relevant documentation file
2. Search for similar patterns in existing code
3. Check browser console for errors
4. Use React DevTools to inspect state
5. Verify your imports are correct

---

**Happy coding! 🎉**
