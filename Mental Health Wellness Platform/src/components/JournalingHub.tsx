import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Mic, 
  Image as ImageIcon,
  Music,
  Smile,
  Heart,
  Cloud,
  Sun,
  Star,
  Sparkles,
  TrendingUp,
  Calendar,
  Lock,
  Search,
  Trash2,
  Save,
  Clock,
  Info
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from '../utils/supabase/info';

const journalPrompts = [
  {
    category: "Gratitude",
    icon: Heart,
    color: "bg-rose-100 dark:bg-rose-900/40 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100",
    prompts: [
      "What are three things you're grateful for today?",
      "Who made you smile today and why?",
      "What's a small win you had this week?"
    ]
  },
  {
    category: "Reflection",
    icon: Cloud,
    color: "bg-blue-100 dark:bg-blue-900/40 border-blue-300 dark:border-blue-700 text-blue-900 dark:text-blue-100",
    prompts: [
      "What emotion did you feel most strongly today?",
      "What challenged you today and how did you handle it?",
      "What would you like to let go of?"
    ]
  },
  {
    category: "Confidence",
    icon: Star,
    color: "bg-amber-100 dark:bg-amber-900/40 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100",
    prompts: [
      "What's something you're proud of yourself for?",
      "What's a strength you showed today?",
      "What's one thing you love about yourself?"
    ]
  },
  {
    category: "Mindfulness",
    icon: Sun,
    color: "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100",
    prompts: [
      "What brought you peace today?",
      "Describe a moment you felt fully present",
      "What does your body need right now?"
    ]
  }
];

const moodEmojis = [
  { emoji: "😊", label: "Happy", color: "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-600" },
  { emoji: "😌", label: "Calm", color: "bg-blue-100 dark:bg-blue-900/40 border-blue-300 dark:border-blue-600" },
  { emoji: "😔", label: "Sad", color: "bg-purple-100 dark:bg-purple-900/40 border-purple-300 dark:border-purple-600" },
  { emoji: "😰", label: "Anxious", color: "bg-amber-100 dark:bg-amber-900/40 border-amber-300 dark:border-amber-600" },
  { emoji: "😡", label: "Angry", color: "bg-rose-100 dark:bg-rose-900/40 border-rose-300 dark:border-rose-600" },
  { emoji: "😴", label: "Tired", color: "bg-slate-100 dark:bg-slate-800/40 border-slate-300 dark:border-slate-600" },
];

interface JournalEntry {
  id: string;
  userId: string;
  entry: string;
  mood: string | null;
  timestamp: string;
  wordCount: number;
  charCount: number;
  tags?: string[];
}

export function JournalingHub() {
  const [journalEntry, setJournalEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<'write' | 'entries'>('write');
  const [showVoiceHelp, setShowVoiceHelp] = useState(false);

  const userId = 'user_' + (typeof window !== 'undefined' ? (localStorage.getItem('userId') || Math.random().toString(36).substring(7)) : 'temp');

  // Initialize userId in localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && !localStorage.getItem('userId')) {
      localStorage.setItem('userId', userId);
    }
  }, [userId]);

  // Load entries on mount
  useEffect(() => {
    loadEntries();
    loadDraft();
  }, []);

  // Auto-save draft every 10 seconds
  useEffect(() => {
    if (journalEntry.trim().length > 10) {
      const timer = setTimeout(() => {
        saveDraft();
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [journalEntry, selectedMood]);

  const loadEntries = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/journal/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      const data = await response.json();
      if (data.success) {
        setEntries(data.entries.map((entry: any) => ({
          ...entry,
          tags: extractKeywords(entry.entry)
        })));
      }
    } catch (error) {
      console.error('Error loading entries:', error);
    }
  };

  const saveDraft = async () => {
    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/journal/draft`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            userId,
            draftContent: journalEntry,
            mood: selectedMood
          })
        }
      );
      setLastSaved(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Error saving draft:', error);
    }
  };

  const loadDraft = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/journal/draft/${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      const data = await response.json();
      if (data.success && data.draft) {
        setJournalEntry(data.draft.content || '');
        setSelectedMood(data.draft.mood || null);
        if (data.draft.content) {
          toast.info('📝 Draft restored from ' + new Date(data.draft.lastSaved).toLocaleTimeString());
        }
      }
    } catch (error) {
      console.error('Error loading draft:', error);
    }
  };

  const handleVoiceRecord = async () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    // Check if browser supports speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error('🎤 Voice recording is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    // Request microphone permission first
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Stop the stream immediately - we just needed permission
      stream.getTracks().forEach(track => track.stop());
    } catch (permissionError: any) {
      console.error('Microphone permission error:', permissionError);
      
      if (permissionError.name === 'NotAllowedError' || permissionError.name === 'PermissionDeniedError') {
        toast.error(
          '🎤 Microphone access denied. Please allow microphone access in your browser settings and try again.',
          { duration: 5000 }
        );
        setShowVoiceHelp(true);
      } else if (permissionError.name === 'NotFoundError') {
        toast.error('🎤 No microphone found. Please connect a microphone and try again.');
      } else {
        toast.error('🎤 Unable to access microphone. Please check your browser settings.');
        setShowVoiceHelp(true);
      }
      return;
    }

    // Start speech recognition
    setIsRecording(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    let finalTranscript = '';

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }
      
      // Update the journal entry with final transcript
      if (finalTranscript) {
        setJournalEntry(prev => {
          const newText = prev + finalTranscript;
          finalTranscript = ''; // Reset after adding
          return newText;
        });
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      
      if (event.error === 'not-allowed' || event.error === 'permission-denied') {
        toast.error(
          '🎤 Microphone permission denied. Please allow microphone access in your browser settings.',
          { duration: 5000 }
        );
        setShowVoiceHelp(true);
      } else if (event.error === 'no-speech') {
        toast.info('🎤 No speech detected. Try speaking closer to your microphone.');
      } else if (event.error === 'audio-capture') {
        toast.error('🎤 No microphone found. Please check your audio settings.');
      } else if (event.error === 'network') {
        toast.error('🎤 Network error. Speech recognition requires an internet connection.');
      } else {
        toast.error(`🎤 Voice recording error: ${event.error}. Please try again.`);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      if (finalTranscript) {
        toast.success('✅ Voice recording complete!');
      }
    };

    try {
      recognition.start();
      toast.info("🎤 Listening... Speak now!", { duration: 2000 });

      // Auto-stop after 60 seconds
      setTimeout(() => {
        if (recognition && isRecording) {
          recognition.stop();
        }
      }, 60000);
    } catch (error: any) {
      console.error('Failed to start speech recognition:', error);
      setIsRecording(false);
      toast.error('🎤 Failed to start voice recording. Please try again.');
    }
  };

  const handleSaveEntry = async () => {
    if (!journalEntry.trim()) {
      toast.error("Please write something first");
      return;
    }

    setIsSaving(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/journal/save`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            userId,
            entry: journalEntry,
            mood: selectedMood,
            timestamp: new Date().toISOString()
          })
        }
      );

      const data = await response.json();
      
      if (data.success) {
        // Add to local state
        const newEntry = {
          ...data.data,
          tags: extractKeywords(journalEntry)
        };
        setEntries([newEntry, ...entries]);
        
        // Clear form
        setJournalEntry('');
        setSelectedMood(null);
        setLastSaved(null);
        
        toast.success("✨ Journal entry saved privately!");
        setSelectedTab('entries'); // Switch to entries view
      } else {
        toast.error("Failed to save entry");
      }
    } catch (error) {
      console.error('Error saving entry:', error);
      toast.error("Error saving entry. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEntry = async (entryId: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-00166306/journal/${entryId}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      
      if (data.success) {
        setEntries(entries.filter(e => e.id !== entryId));
        toast.success("Entry deleted");
      }
    } catch (error) {
      console.error('Error deleting entry:', error);
      toast.error("Failed to delete entry");
    }
  };

  const extractKeywords = (text: string): string[] => {
    const keywords = [];
    if (text.toLowerCase().includes('grateful') || text.toLowerCase().includes('thankful')) keywords.push('gratitude');
    if (text.toLowerCase().includes('anxious') || text.toLowerCase().includes('nervous') || text.toLowerCase().includes('worry')) keywords.push('anxiety');
    if (text.toLowerCase().includes('happy') || text.toLowerCase().includes('joy')) keywords.push('happiness');
    if (text.toLowerCase().includes('stress')) keywords.push('stress');
    if (text.toLowerCase().includes('sad') || text.toLowerCase().includes('down')) keywords.push('sadness');
    if (text.toLowerCase().includes('love') || text.toLowerCase().includes('care')) keywords.push('love');
    if (text.toLowerCase().includes('friend') || text.toLowerCase().includes('family')) keywords.push('relationships');
    return keywords;
  };

  const filteredEntries = entries.filter(entry =>
    entry.entry.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (entry.mood && entry.mood.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (entry.tags && entry.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const getMoodStats = () => {
    const moodCounts: { [key: string]: number } = {};
    entries.forEach(entry => {
      if (entry.mood) {
        moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
      }
    });
    return moodCounts;
  };

  const moodStats = getMoodStats();
  const mostCommonMood = Object.entries(moodStats).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="max-w-6xl mx-auto p-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0]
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
                <BookOpen className="w-10 h-10 text-white" />
              </div>
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Journaling Hub
          </h1>
          <p className="text-slate-600 dark:text-slate-300">Express yourself freely • Track your emotional journey</p>
          {entries.length > 0 && (
            <Badge variant="secondary" className="mt-2">
              📝 {entries.length} {entries.length === 1 ? 'Entry' : 'Entries'} Saved
            </Badge>
          )}
        </div>

        <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as 'write' | 'entries')} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-6">
            <TabsTrigger value="write">✍️ Write</TabsTrigger>
            <TabsTrigger value="entries">📚 Past Entries ({entries.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="write">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Journal */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20">
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <span>Today's Entry</span>
                      <Badge variant="secondary" className="ml-auto">
                        <Lock className="w-3 h-3 mr-1" />
                        Private
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6">
                    {/* Mood Selector */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">How are you feeling?</label>
                      <div className="flex flex-wrap gap-2">
                        {moodEmojis.map((mood) => (
                          <motion.button
                            key={mood.label}
                            onClick={() => setSelectedMood(mood.label)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`px-4 py-2 rounded-full border-2 transition-all ${
                              selectedMood === mood.label 
                                ? 'ring-2 ring-primary scale-110' 
                                : 'hover:scale-105'
                            } ${mood.color}`}
                          >
                            <span className="text-2xl">{mood.emoji}</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Voice Recording Help Alert */}
                    {showVoiceHelp && (
                      <Alert className="border-2 border-blue-300 dark:border-blue-700 bg-blue-50/80 dark:bg-blue-900/30">
                        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <AlertTitle className="text-blue-900 dark:text-blue-100">Microphone Permission Required</AlertTitle>
                        <AlertDescription className="text-blue-800 dark:text-blue-200">
                          <p className="mb-2">To use voice recording, please:</p>
                          <ol className="list-decimal list-inside space-y-1 text-sm">
                            <li>Click the microphone icon in your browser's address bar</li>
                            <li>Select "Allow" when prompted for microphone access</li>
                            <li>Use Chrome, Edge, or Safari for best compatibility</li>
                          </ol>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowVoiceHelp(false)}
                            className="mt-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-800"
                          >
                            Got it
                          </Button>
                        </AlertDescription>
                      </Alert>
                    )}

                    {/* Text Area */}
                    <div>
                      <Textarea
                        value={journalEntry}
                        onChange={(e) => setJournalEntry(e.target.value)}
                        placeholder="Write your thoughts here... What's on your mind today?"
                        className="min-h-[300px] text-base leading-relaxed resize-none bg-background/50 backdrop-blur-sm focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50 transition-all"
                      />
                      <div className="flex justify-between items-center mt-2 text-sm text-muted-foreground">
                        <span>{journalEntry.length} characters</span>
                        <span>{journalEntry.split(/\s+/).filter(w => w).length} words</span>
                        {lastSaved && (
                          <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                            <Clock className="w-3 h-3" />
                            Draft saved at {lastSaved}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 flex-wrap">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                onClick={handleVoiceRecord}
                                variant={isRecording ? "destructive" : "outline"}
                                className="rounded-full"
                              >
                                <Mic className={`w-4 h-4 mr-2 ${isRecording ? 'animate-pulse' : ''}`} />
                                {isRecording ? 'Stop Recording' : 'Voice Note'}
                              </Button>
                            </motion.div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-sm">
                              {isRecording 
                                ? 'Click to stop recording' 
                                : 'Record your thoughts with voice (Chrome/Edge/Safari)'}
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          className="rounded-full"
                          onClick={() => toast.info("📸 Image upload coming soon!")}
                        >
                          <ImageIcon className="w-4 h-4 mr-2" />
                          Add Image
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          variant="outline"
                          className="rounded-full"
                          onClick={() => toast.info("🎵 Music attachment coming soon!")}
                        >
                          <Music className="w-4 h-4 mr-2" />
                          Add Song
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="ml-auto">
                        <Button
                          onClick={handleSaveEntry}
                          disabled={isSaving || !journalEntry.trim()}
                          className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg"
                        >
                          <Sparkles className="w-4 h-4 mr-2" />
                          {isSaving ? 'Saving...' : 'Save Entry'}
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar - Prompts & Insights */}
              <div className="space-y-6">
                {/* Guided Prompts */}
                <Card className="backdrop-blur-xl bg-card/80 border-2 border-secondary/20 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-purple-50/50 to-violet-50/50 dark:from-purple-950/20 dark:to-violet-950/20">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-secondary-foreground" />
                      <span>Guided Prompts</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <Tabs defaultValue="Gratitude" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 mb-4">
                        {journalPrompts.slice(0, 2).map((category) => (
                          <TabsTrigger key={category.category} value={category.category} className="text-xs">
                            {category.category}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {journalPrompts.map((category) => {
                        const Icon = category.icon;
                        return (
                          <TabsContent key={category.category} value={category.category} className="space-y-2">
                            {category.prompts.map((prompt, index) => (
                              <motion.button
                                key={index}
                                onClick={() => setJournalEntry(prompt + '\n\n')}
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full text-left p-3 rounded-lg border-2 transition-all text-sm ${category.color}`}
                              >
                                <Icon className="w-4 h-4 inline mr-2 opacity-60" />
                                {prompt}
                              </motion.button>
                            ))}
                          </TabsContent>
                        );
                      })}
                    </Tabs>
                  </CardContent>
                </Card>

                {/* AI Insights */}
                {entries.length > 0 && (
                  <Card className="backdrop-blur-xl bg-card/80 border-2 border-accent/20">
                    <CardHeader className="bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20">
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-accent-foreground" />
                        <span className="text-base">AI Insights</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-blue-100/50 to-cyan-100/50 dark:from-blue-950/20 dark:to-cyan-950/20">
                        <p className="text-sm font-medium mb-1">Total Entries</p>
                        <p className="text-2xl font-bold">{entries.length}</p>
                      </div>
                      {mostCommonMood && (
                        <div className="p-3 rounded-lg bg-gradient-to-br from-purple-100/50 to-violet-100/50 dark:from-purple-950/20 dark:to-violet-950/20">
                          <p className="text-sm font-medium mb-1">Most Common Mood</p>
                          <p className="text-sm">
                            {moodEmojis.find(m => m.label === mostCommonMood[0])?.emoji} {mostCommonMood[0]} ({mostCommonMood[1]} times)
                          </p>
                        </div>
                      )}
                      <div className="p-3 rounded-lg bg-gradient-to-br from-purple-100/50 to-pink-100/50 dark:from-purple-950/20 dark:to-pink-950/20">
                        <p className="text-sm font-medium mb-1">Common Themes</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {Array.from(new Set(entries.flatMap(e => e.tags || []))).slice(0, 5).map((tag: any, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="entries">
            <div className="space-y-4">
              {/* Search */}
              <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20">
                <CardContent className="p-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search your entries..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 focus:border-white focus:border-2 focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Entries List */}
              {filteredEntries.length === 0 ? (
                <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20">
                  <CardContent className="p-12 text-center">
                    <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-medium mb-2">No entries yet</h3>
                    <p className="text-muted-foreground mb-4">Start journaling to track your thoughts and emotions</p>
                    <Button onClick={() => setSelectedTab('write')} className="bg-gradient-to-r from-emerald-500 to-teal-600">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Write Your First Entry
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <ScrollArea className="h-[600px]">
                  <div className="space-y-4 pr-4">
                    <AnimatePresence>
                      {filteredEntries.map((entry, index) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg">
                            <CardHeader>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Calendar className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">
                                    {new Date(entry.timestamp).toLocaleDateString('en-US', { 
                                      weekday: 'short', 
                                      year: 'numeric', 
                                      month: 'short', 
                                      day: 'numeric' 
                                    })}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    {new Date(entry.timestamp).toLocaleTimeString('en-US', { 
                                      hour: '2-digit', 
                                      minute: '2-digit' 
                                    })}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  {entry.mood && (
                                    <Badge variant="outline" className="text-xs">
                                      {moodEmojis.find(m => m.label === entry.mood)?.emoji} {entry.mood}
                                    </Badge>
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteEntry(entry.id)}
                                    className="h-8 w-8 p-0 hover:bg-destructive/10"
                                  >
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">{entry.entry}</p>
                              <div className="flex items-center justify-between mt-4">
                                <div className="flex flex-wrap gap-1">
                                  {entry.tags && entry.tags.map((tag, i) => (
                                    <Badge key={i} variant="secondary" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground">
                                  {entry.wordCount} words • {entry.charCount} characters
                                </span>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </ScrollArea>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
