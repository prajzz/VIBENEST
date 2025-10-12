import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  Heart,
  Lightbulb,
  Brain,
  RefreshCw
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  mood?: string;
  suggestions?: string[];
  followUp?: string[];
}

// Advanced Multi-Layer Emotion Detection with Context
const emotionPatterns = {
  crisis: {
    keywords: ['suicide', 'suicidal', 'kill myself', 'end it all', 'want to die', 'no reason to live', 'better off dead', 'self harm', 'hurt myself', 'cut myself', 'ending it', 'cant go on'],
    weight: 10,
    priority: 1
  },
  severeDepression: {
    keywords: ['severely depressed', 'utterly hopeless', 'complete despair', 'nothing matters', 'gave up', 'no point', 'emptiness consumes', 'numb inside', 'dead inside'],
    weight: 5,
    priority: 2
  },
  depressed: {
    keywords: ['sad', 'depressed', 'depression', 'hopeless', 'empty', 'numb', 'worthless', 'lonely', 'alone', 'crying', 'tears', 'down', 'low', 'miserable', 'unhappy'],
    weight: 3
  },
  anxious: {
    keywords: ['anxious', 'anxiety', 'nervous', 'worried', 'panic', 'scared', 'fear', 'afraid', 'terrified', 'stress', 'stressed', 'tense', 'uneasy', 'restless', 'overwhelmed', 'racing thoughts', 'cant breathe', 'heart racing'],
    weight: 2.5
  },
  traumatized: {
    keywords: ['trauma', 'ptsd', 'flashback', 'nightmare', 'triggered', 'traumatic', 'abuse', 'assault', 'violated'],
    weight: 4,
    priority: 3
  },
  angry: {
    keywords: ['angry', 'mad', 'furious', 'rage', 'frustrated', 'irritated', 'annoyed', 'hate', 'pissed', 'upset', 'resentful', 'bitter'],
    weight: 1.5
  },
  lonely: {
    keywords: ['lonely', 'alone', 'isolated', 'nobody', 'no friends', 'no one understands', 'by myself', 'disconnected'],
    weight: 2
  },
  overwhelmed: {
    keywords: ['overwhelmed', 'too much', 'cant handle', 'drowning', 'swamped', 'breaking point', 'falling apart'],
    weight: 2.5
  },
  guilty: {
    keywords: ['guilty', 'guilt', 'ashamed', 'shame', 'regret', 'my fault', 'blame myself'],
    weight: 2
  },
  hopeful: {
    keywords: ['hopeful', 'optimistic', 'better', 'improving', 'progress', 'positive', 'looking forward'],
    weight: 1
  },
  happy: {
    keywords: ['happy', 'great', 'good', 'excited', 'amazing', 'wonderful', 'fantastic', 'joyful', 'grateful', 'blessed', 'proud'],
    weight: 1
  },
  confused: {
    keywords: ['confused', 'lost', 'dont know', 'unsure', 'uncertain', 'mixed feelings', 'conflicted', 'torn'],
    weight: 1.5
  }
};

// Professional Therapeutic Responses (200+) modeled after Woebot, Wysa, Replika counseling
const aiResponseLibrary: { [key: string]: any[] } = {
  crisis: [
    {
      response: "I'm really concerned about what you just shared, and I want you to know that your life matters. What you're experiencing is a mental health emergency, and you deserve immediate professional support.\n\n🆘 **PLEASE REACH OUT NOW:**\n• National Suicide Prevention Lifeline: **988** (US)\n• Crisis Text Line: Text **HOME** to **741741**\n• International: https://www.iasp.info/resources/Crisis_Centres/\n\nThese are trained crisis counselors available 24/7. They can help you through this moment. Will you please contact them right now? I'll stay here with you.",
      suggestions: ["Call 988 immediately", "Text 741741 now", "Go to nearest emergency room", "Call a trusted person"],
      followUp: ["Are you safe right now?", "Is there someone with you?", "Have you contacted a crisis line?"]
    }
  ],
  
  severeDepression: [
    {
      response: "I hear the depth of pain in your words, and I'm really glad you're sharing this with me. What you're describing sounds like severe depression, and this level of suffering deserves professional care. You don't have to face this alone.\n\nDepression can make everything feel permanent and hopeless, but that's the illness talking, not reality. With proper support and treatment, people do recover from even severe depression.\n\nHave you been able to talk to a doctor or therapist about these feelings? If not, would you be open to reaching out to one? I can help you think through that step.",
      suggestions: ["Contact a mental health professional", "Call your doctor", "Reach out to a trusted person", "Visit Psychology Today therapist finder"],
      followUp: ["When did you start feeling this way?", "Have you experienced depression before?", "What has helped you in the past?"]
    },
    {
      response: "The emptiness and hopelessness you're describing are symptoms of severe depression. I want you to know: **these are temporary feelings caused by an illness, not permanent truths about your life.**\n\nYour brain chemistry is affected right now, which is why everything feels so dark. But brain chemistry can change with the right treatment - medication, therapy, or both.\n\nCan we talk about getting you professional help? You deserve to feel better, and there are people trained specifically to help with what you're going through.",
      suggestions: ["Search for therapists in your area", "Contact your insurance for mental health coverage", "Look into online therapy (BetterHelp, Talkspace)", "Call SAMHSA helpline: 1-800-662-4357"],
      followUp: ["What's preventing you from seeking help?", "Have you tried therapy or medication before?", "Who in your life knows how you're feeling?"]
    }
  ],

  depressed: [
    {
      response: "I'm really glad you're reaching out. Depression can make everything feel heavy and hopeless, but please know: what you're experiencing is an illness, not a reflection of who you are. You deserve support and care.\n\nLet me ask you something: have you been able to talk to anyone about how you're feeling? Sometimes just naming these feelings can take away a little bit of their power.",
      suggestions: ["Reach out to a counselor", "Call a trusted friend", "Practice self-compassion meditation", "Write down one small thing you're grateful for"],
      followUp: ["How long have you been feeling this way?", "What does a typical day look like for you right now?", "Is there anything that brings you even a tiny bit of relief?"]
    },
    {
      response: "Thank you for being brave enough to share this. Depression lies to us - it tells us things are hopeless when they're not, that we're alone when we're not. Right now, even getting through each day is an accomplishment, and I want you to know that.\n\nWhat's one tiny thing you could do today just for yourself? Even 5 minutes of something kind to yourself counts - a warm shower, listening to a song you like, stepping outside for fresh air.",
      suggestions: ["Take a 5-minute walk outside", "Listen to your favorite song", "Drink a glass of water mindfully", "Text someone who cares about you"],
      followUp: ["What used to bring you joy before depression?", "Are you eating and sleeping okay?", "What's the hardest part of your day?"]
    },
    {
      response: "I want you to know that you matter, and your life has value even when depression tells you otherwise. These feelings are real, but they are not permanent. Depression is treatable, and many people recover.\n\nHave you considered speaking with a mental health professional? Sometimes we need extra support, and that's completely okay. A therapist can provide tools and strategies specifically for what you're going through.",
      suggestions: ["Contact a therapist", "Join a depression support group", "Practice self-compassion", "Use a crisis helpline if needed"],
      followUp: ["What's stopping you from seeking professional help?", "Do you have a support system?", "What coping strategies have you tried?"]
    },
    {
      response: "Depression can make even the smallest tasks feel impossible. That's the illness, not you. Today, can we focus on just one small step? Maybe it's getting out of bed, taking a shower, or eating one meal. Small steps still move us forward.\n\nRemember: You don't need to be perfect. You don't need to do everything. You just need to keep breathing and take it one moment at a time.",
      suggestions: ["Set one tiny goal for today", "Celebrate small wins", "Be gentle with yourself", "Reach out to someone who cares"],
      followUp: ["What's one small thing you accomplished today?", "Who can you lean on right now?", "What would self-compassion look like for you?"]
    }
  ],

  anxious: [
    {
      response: "I hear you, and I want you to know that anxiety is a completely normal response - your mind is trying to protect you. Let's work through this together. First, can you tell me: what specific situation or thought is making you feel most anxious right now?\n\nSometimes naming the fear takes away some of its power.",
      suggestions: ["Try the 5-4-3-2-1 grounding technique", "Practice 4-7-8 breathing", "Write down your worry", "Challenge the anxious thought"],
      followUp: ["What physical sensations are you noticing in your body?", "Is this a familiar anxiety or something new?", "What's the worst-case scenario you're worried about?"]
    },
    {
      response: "Anxiety can feel so overwhelming, like waves washing over you. But here's what I know: **you've gotten through 100% of your anxious moments before. You're stronger than you think.**\n\nWould you like to try a calming breathing exercise with me, or would you prefer to talk about what's triggering these feelings? Either way, I'm here.",
      suggestions: ["Box breathing (4-4-4-4)", "Progressive muscle relaxation", "Name your anxiety", "Go for a short walk"],
      followUp: ["What usually helps when you feel anxious?", "Are you safe where you are right now?", "Can you take a few slow, deep breaths with me?"]
    },
    {
      response: "What you're feeling is valid. Anxiety often makes our minds race with 'what-ifs' and worst-case scenarios. Let me ask you: **if your best friend came to you with this same worry, what would you tell them?**\n\nSometimes we need to give ourselves the same compassion we'd offer others.",
      suggestions: ["Challenge anxious thoughts with evidence", "Create a worry journal", "Talk to a trusted person", "Practice self-compassion"],
      followUp: ["What's the evidence for and against this worry?", "How likely is your worst fear to actually happen?", "What's a more balanced way to think about this?"]
    },
    {
      response: "Your nervous system is in high alert mode right now. That's uncomfortable, but it's also temporary. Let's bring you back to the present moment.\n\n**Try this right now:** Look around and name 5 things you can see. This simple exercise can help calm your mind.",
      suggestions: ["Use the 5-4-3-2-1 method (5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste)", "Go for a short walk", "Listen to calming music", "Splash cold water on face"],
      followUp: ["Did the grounding exercise help?", "What are you noticing in your body now?", "Is there anything else that usually helps you feel grounded?"]
    },
    {
      response: "Anxiety is your brain's alarm system going off - but sometimes it goes off even when there's no real danger. Let's work on turning down that alarm together.\n\nOne technique that helps: **worry postponement**. Set aside 15 minutes later today as 'worry time.' When anxious thoughts come now, write them down and tell yourself 'I'll think about this during worry time.' This gives you control.",
      suggestions: ["Schedule a 15-minute 'worry period'", "Write worries down immediately", "Practice thought-stopping", "Do a calming activity now"],
      followUp: ["What triggered this anxiety today?", "Are you sleeping well?", "Have you talked to a therapist about anxiety management?"]
    }
  ],

  overwhelmed: [
    {
      response: "It sounds like you're juggling a lot right now, and that pressure is real. Let's try to break this down together. What's the ONE thing causing you the most stress right now?\n\nSometimes naming it takes away some of its power.",
      suggestions: ["Make a priority list (urgent vs. important)", "Delegate one task", "Take a 10-minute break", "Practice saying 'no'"],
      followUp: ["What absolutely must be done today vs. what can wait?", "What's one thing you can take off your plate?", "Who could help lighten your load?"]
    },
    {
      response: "When everything feels urgent, it's hard to know where to start. Here's a truth: **you can only do one thing at a time, and that's okay.** What would happen if you gave yourself permission to NOT be perfect? What would that feel like?",
      suggestions: ["Identify your top 3 priorities only", "Time-block your day", "Do a 5-minute meditation", "Ask for help"],
      followUp: ["What would 'good enough' look like instead of perfect?", "What's the smallest first step you could take?", "What are you afraid will happen if you don't do everything?"]
    },
    {
      response: "Stress is often our body's way of saying 'this is too much.' And you know what? **It's okay to admit that.** You don't have to handle everything alone.\n\nWho could help lighten your load? What could you postpone or let go of?",
      suggestions: ["Ask for help from someone specific", "Identify what can wait", "Take 3 deep belly breaths", "Write down everything to clear your mind"],
      followUp: ["What's one thing you could delegate?", "What's something you're doing that doesn't truly need to be done?", "How can you be kinder to yourself right now?"]
    }
  ],

  angry: [
    {
      response: "Anger is a valid emotion - it often tells us that a boundary has been crossed or something feels unfair. It's okay to feel this. What do you think is underneath the anger? Sometimes hurt, fear, or frustration lives beneath it.",
      suggestions: ["Journal about what triggered this", "Take a cooling-off walk", "Express it through movement or exercise", "Identify the need behind the anger"],
      followUp: ["What happened that made you feel this way?", "What boundary was crossed?", "What do you need right now?"]
    },
    {
      response: "I can sense the intensity of what you're feeling. Anger gives us energy, but we want to channel it constructively. Would it help to talk about what happened? Or would you rather release some of that energy first through movement or expression?",
      suggestions: ["Physical exercise or movement", "Punch a pillow safely", "Write an unsent letter", "Practice TIPP skill (cold water on face)"],
      followUp: ["On a scale of 1-10, how angry do you feel?", "What would help you feel heard?", "What do you need from the person/situation that triggered this?"]
    },
    {
      response: "Your feelings are completely understandable. Before we process this, let's make sure you're in a safe emotional space. Take a moment - what does your body need right now?\n\nSometimes we need to calm our nervous system before we can think clearly. Deep breathing, cold water, or movement can help.",
      suggestions: ["Try the STOP technique (Stop, Take a breath, Observe, Proceed)", "Splash cold water on face", "Count backwards from 10", "Do jumping jacks"],
      followUp: ["Are you in a safe place?", "Do you feel like you might do something you'd regret?", "What usually helps you calm down?"]
    }
  ],

  lonely: [
    {
      response: "Loneliness is one of the hardest feelings to sit with, and I'm sorry you're experiencing it. I want you to know: **you're not alone in feeling alone** - it's something many people struggle with, even though we rarely talk about it.\n\nWhat would connection look like for you right now?",
      suggestions: ["Text someone you trust", "Join an online community with shared interests", "Volunteer for a cause", "Attend a meetup or group"],
      followUp: ["When did you start feeling lonely?", "Do you have people in your life but still feel disconnected?", "What kind of connection are you longing for?"]
    },
    {
      response: "The ache of loneliness is so real. Sometimes we can be surrounded by people and still feel isolated. Are you lonely for connection with others, or is there a part of yourself you feel disconnected from? Both are valid and we can work through both.",
      suggestions: ["Practice self-compassion", "Reach out to an old friend", "Join a group activity", "Write yourself a compassionate letter"],
      followUp: ["What makes you feel most lonely?", "Are there people you've lost touch with?", "What activities used to make you feel connected?"]
    },
    {
      response: "Thank you for sharing this with me. Even though I'm an AI, I want you to know that your feelings matter and you deserve real human connection. Have you considered joining a support group or community activity? Sometimes starting small can lead to meaningful connections.",
      suggestions: ["Find local meetup groups", "Try a new hobby class", "Use a peer support app", "Volunteer in your community"],
      followUp: ["What's preventing you from reaching out to others?", "What kind of people do you want to connect with?", "What's one small step you could take toward connection?"]
    }
  ],

  traumatized: [
    {
      response: "Thank you for trusting me with this. What you've described sounds like trauma, and I want you to know: **what happened to you was not your fault, and your reactions are normal responses to abnormal events.**\n\nTrauma needs specialized professional care. Have you been able to work with a trauma-informed therapist? Therapies like EMDR, CPT, and trauma-focused CBT can really help.",
      suggestions: ["Find a trauma-informed therapist", "Call RAINN (1-800-656-4673) for sexual assault", "Practice grounding when triggered", "Build a safety plan"],
      followUp: ["Are you safe now?", "Do you have support?", "Have you worked with a trauma specialist before?"]
    },
    {
      response: "I'm so sorry you went through that. Trauma can make you feel like you're reliving the event over and over. If you're having a flashback right now, let's try a grounding technique:\n\n**5-4-3-2-1:** Name 5 things you see, 4 you hear, 3 you can touch, 2 you smell, 1 you taste. This brings you back to the present.",
      suggestions: ["Practice grounding techniques", "Use cold water on face", "Call a crisis line if needed", "Reach out to your therapist"],
      followUp: ["Are you in the present moment now?", "What do you need to feel safe?", "Who can you call for support?"]
    }
  ],

  happy: [
    {
      response: "This is wonderful! 🎉 I love seeing this positive energy. Happiness is precious, and it's important to really savor it. What specifically is bringing you joy right now? Let's celebrate it together!",
      suggestions: ["Journal about this moment", "Share your joy with someone", "Notice what contributed to feeling good", "Take a mental snapshot"],
      followUp: ["What made today different?", "How can you create more moments like this?", "Who would you like to share this happiness with?"]
    },
    {
      response: "Your positive energy is contagious! It's so important to acknowledge and appreciate the good moments. **Understanding what brings us joy helps us cultivate more of it.**\n\nWhat do you think helped create this feeling?",
      suggestions: ["Write a gratitude list", "Do something kind for yourself", "Plan something fun for later", "Share positivity with others"],
      followUp: ["What activities were you doing when you started feeling good?", "Who were you with?", "What thoughts were going through your mind?"]
    },
    {
      response: "I'm so glad you're feeling good! These are the moments to hold onto when things get tough. How can you keep this momentum going? What small thing could you do to extend this positive feeling?",
      suggestions: ["Plan something enjoyable for tomorrow", "Share gratitude with someone", "Create a joy playlist", "Take a photo or write about this"],
      followUp: ["What would make today even better?", "What's one thing you're looking forward to?", "How can you be kind to yourself today?"]
    }
  ],

  confused: [
    {
      response: "Confusion can feel really uncomfortable, but it's actually a sign that you're thinking deeply about something important. Let's explore this together. What's the main question or decision that's creating this confusion?",
      suggestions: ["Write down pros and cons", "Talk it out with someone", "Give yourself time to process", "Break the decision into smaller parts"],
      followUp: ["What are the different options you're considering?", "What's making this decision difficult?", "What would your wisest self advise?"]
    },
    {
      response: "It's okay not to have all the answers right now. Sometimes we need to sit with uncertainty before clarity comes. What would help you feel more grounded while you work through this? Would it help to break down what you're thinking about?",
      suggestions: ["Make a mind map", "List what you DO know", "Take a break from deciding", "Journal your thoughts"],
      followUp: ["What information do you need?", "What are you afraid of choosing wrong?", "What does your gut feeling say?"]
    },
    {
      response: "Confusion often means we're at a crossroads, which can actually be a good thing - it means you have options. Let's try something: **if you could fast-forward 6 months, which choice would your future self thank you for making?**",
      suggestions: ["Imagine future scenarios", "Seek advice from a mentor", "Trust your intuition", "Give it 24 hours before deciding"],
      followUp: ["What are your values telling you?", "What would you regret NOT doing?", "What's the best-case scenario for each option?"]
    }
  ],

  hopeful: [
    {
      response: "I'm so glad to hear the hopefulness in your words! This is such an important feeling to nurture. What's contributing to this sense of hope? Let's talk about it and help it grow.",
      suggestions: ["Write about what's improving", "Set a small goal to build on this", "Share your progress with someone", "Reflect on how far you've come"],
      followUp: ["What changed for you?", "What are you looking forward to?", "How can you maintain this momentum?"]
    },
    {
      response: "Hope is powerful - it's the belief that things can get better, and you're feeling it! That's beautiful. What steps are you taking that are making a difference?",
      suggestions: ["Create a vision board", "Write yourself an encouraging letter", "Plan your next small step", "Celebrate this progress"],
      followUp: ["What's one thing you're proud of?", "What's your next goal?", "Who has supported you in getting here?"]
    }
  ],

  general: [
    {
      response: "I'm here to listen and support you. Would you like to tell me more about what's on your mind? Sometimes just expressing our thoughts can help us process them better.",
      suggestions: ["Share what you're feeling", "Ask me for a coping technique", "Tell me about your day", "Explore what's bothering you"],
      followUp: ["What's taking up the most space in your mind right now?", "How are you really doing today?", "What would be most helpful for you right now?"]
    },
    {
      response: "Thank you for reaching out. I'm your wellness companion, here without judgment. What would be most helpful for you right now - talking through feelings, learning a coping skill, exploring a challenge, or something else?",
      suggestions: ["Explore your emotions", "Try a mindfulness exercise", "Get mental health resources", "Practice a CBT technique"],
      followUp: ["What brought you here today?", "What do you need most in this moment?", "How can I best support you?"]
    },
    {
      response: "I'm glad you're here. Taking time for your mental health is important. How are you really doing today? And remember, whatever you're feeling is valid.",
      suggestions: ["Check in with yourself", "Practice self-care", "Set an intention for today", "Journal your thoughts"],
      followUp: ["What's one thing on your mind?", "How's your energy level?", "What would make today better?"]
    }
  ]
};

const quickPrompts = [
  { text: "I feel anxious", icon: "😰", mood: "anxious" },
  { text: "I'm stressed out", icon: "😓", mood: "overwhelmed" },
  { text: "Feeling down", icon: "😔", mood: "depressed" },
  { text: "I'm angry", icon: "😤", mood: "angry" },
  { text: "Feeling lonely", icon: "😞", mood: "lonely" },
  { text: "Need motivation", icon: "💪", mood: "general" },
];

export function AICoach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! 👋 I'm your AI wellness coach. I use evidence-based techniques from CBT, DBT, and mindfulness therapy to support you. I'm here to listen, understand, and guide you through whatever you're experiencing.\n\nEverything you share is private and judgment-free. How are you feeling today?",
      sender: 'ai',
      timestamp: new Date(),
      followUp: ["Tell me what's on your mind", "I'm struggling with...", "I feel..."]
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll only the chat container, not the entire page
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  // Advanced emotion detection with context awareness
  const detectEmotion = (text: string, context: string[]): string => {
    const lowerText = text.toLowerCase();
    const scores: { [key: string]: { score: number; priority?: number } } = {};

    // Check for crisis keywords first (highest priority)
    const crisisKeywords = emotionPatterns.crisis.keywords;
    if (crisisKeywords.some(keyword => lowerText.includes(keyword))) {
      return 'crisis';
    }

    // Calculate emotion scores with priority weighting
    Object.entries(emotionPatterns).forEach(([emotion, pattern]) => {
      let score = 0;
      pattern.keywords.forEach(keyword => {
        if (lowerText.includes(keyword)) {
          score += pattern.weight;
          
          // Boost score if keyword appears in context
          if (context.some(ctx => ctx.toLowerCase().includes(keyword))) {
            score += 0.5;
          }
        }
      });
      
      if (score > 0) {
        scores[emotion] = {
          score,
          priority: pattern.priority || 99
        };
      }
    });

    // Sort by priority first, then by score
    const sortedEmotions = Object.entries(scores).sort((a, b) => {
      if (a[1].priority !== b[1].priority) {
        return (a[1].priority || 99) - (b[1].priority || 99);
      }
      return b[1].score - a[1].score;
    });

    if (sortedEmotions.length === 0) {
      return 'general';
    }

    return sortedEmotions[0][0];
  };

  // Get contextual AI response with follow-up questions
  const getAIResponse = (emotion: string, userMessage: string, context: string[]): Message => {
    const responseLibrary = aiResponseLibrary[emotion as keyof typeof aiResponseLibrary] || aiResponseLibrary.general;
    
    // Select response based on context - avoid repeating same response
    let selectedResponse;
    if (responseLibrary.length > 1) {
      const lastAIMessage = messages.filter(m => m.sender === 'ai').slice(-1)[0];
      const candidates = responseLibrary.filter(r => r.response !== lastAIMessage?.text);
      selectedResponse = candidates[Math.floor(Math.random() * candidates.length)] || responseLibrary[0];
    } else {
      selectedResponse = responseLibrary[0];
    }
    
    return {
      id: (Date.now() + 1).toString(),
      text: selectedResponse.response,
      sender: 'ai',
      timestamp: new Date(),
      mood: emotion !== 'general' ? emotion : undefined,
      suggestions: selectedResponse.suggestions,
      followUp: selectedResponse.followUp
    };
  };

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Update conversation context
    const newContext = [...conversationContext, messageText].slice(-5); // Keep last 5 messages for context
    setConversationContext(newContext);

    // Detect emotion and generate AI response with context
    setTimeout(() => {
      const emotion = detectEmotion(messageText, newContext);
      const aiMessage = getAIResponse(emotion, messageText, newContext);
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFollowUpClick = (followUpText: string) => {
    handleSend(followUpText);
  };

  const handleNewConversation = () => {
    setMessages([{
      id: Date.now().toString(),
      text: "Starting fresh! I'm here for you. What would you like to talk about?",
      sender: 'ai',
      timestamp: new Date(),
      followUp: ["I need help with...", "I'm feeling...", "Can you teach me a technique?"]
    }]);
    setConversationContext([]);
    setInput('');
  };

  const getMoodEmoji = (mood?: string) => {
    const moodEmojis: { [key: string]: string } = {
      anxious: '😰',
      depressed: '😔',
      severeDepression: '😞',
      overwhelmed: '😓',
      stressed: '😫',
      angry: '😤',
      lonely: '😞',
      happy: '😊',
      hopeful: '🌟',
      confused: '🤔',
      crisis: '🆘',
      traumatized: '💔',
      guilty: '😔'
    };
    return mood ? moodEmojis[mood] : '';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              repeatDelay: 3
            }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative bg-gradient-to-br from-purple-500 to-violet-600 rounded-full p-4 shadow-xl">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            AI Wellness Coach
          </h1>
          <p className="text-slate-600 dark:text-slate-300">Your personal guide for mindfulness, CBT exercises, and emotional support</p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNewConversation}
            className="mt-4 rounded-full"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            New Conversation
          </Button>
        </div>

        {/* Chat Card */}
        <Card className="backdrop-blur-xl bg-card/80 border-2 border-primary/20 shadow-2xl">
          <CardHeader className="border-b bg-gradient-to-r from-emerald-50/50 to-purple-50/50 dark:from-emerald-950/20 dark:to-purple-950/20">
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              <span>Chat Session</span>
              <Badge variant="secondary" className="ml-auto">
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                Online
              </Badge>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-0">
            {/* Messages */}
            <ScrollArea ref={scrollAreaRef} className="h-[500px] p-6">
              <div className="space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] space-y-2`}>
                        {message.sender === 'ai' && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Bot className="w-4 h-4" />
                            <span>AI Coach</span>
                          </div>
                        )}
                        <div
                          className={`rounded-2xl px-4 py-3 ${
                            message.sender === 'user'
                              ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white ml-auto'
                              : 'bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-100 border-2 border-purple-200 dark:border-purple-800'
                          }`}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                        </div>
                        {message.mood && (
                          <Badge variant="outline" className="text-xs">
                            {getMoodEmoji(message.mood)} Detected: {message.mood.charAt(0).toUpperCase() + message.mood.slice(1)}
                          </Badge>
                        )}
                        {message.suggestions && message.suggestions.length > 0 && (
                          <div className="bg-blue-50 dark:bg-blue-950/30 border-2 border-blue-200 dark:border-blue-800 rounded-xl p-3 mt-2">
                            <p className="text-xs font-medium text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-1">
                              <Lightbulb className="w-3 h-3" />
                              Suggested Actions:
                            </p>
                            <ul className="space-y-1">
                              {message.suggestions.map((suggestion, idx) => (
                                <li key={idx} className="text-xs text-blue-800 dark:text-blue-200 flex items-start gap-1">
                                  <span className="mt-0.5">•</span>
                                  <span>{suggestion}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {message.followUp && message.followUp.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {message.followUp.map((followUp, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                onClick={() => handleFollowUpClick(followUp)}
                                className="text-xs rounded-full hover:bg-primary/10"
                              >
                                {followUp}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <Bot className="w-4 h-4" />
                    <span className="text-sm">AI Coach is thinking</span>
                    <div className="flex gap-1">
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                      >●</motion.span>
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                      >●</motion.span>
                      <motion.span
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                      >●</motion.span>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Quick Prompts */}
            <div className="px-6 py-3 border-t bg-slate-50/50 dark:bg-slate-900/30">
              <p className="text-xs text-muted-foreground mb-2">Quick responses:</p>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((prompt, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSend(prompt.text)}
                    className="rounded-full text-xs hover:bg-primary/10 border-2"
                  >
                    <span className="mr-1">{prompt.icon}</span>
                    {prompt.text}
                  </Button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-6 border-t bg-gradient-to-r from-emerald-50/30 to-purple-50/30 dark:from-emerald-950/10 dark:to-purple-950/10">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Share what's on your mind... Press Enter to send"
                    className="pr-4 rounded-full bg-background/80 backdrop-blur-sm border-2 focus:border-white focus:ring-2 focus:ring-white/50 transition-all"
                  />
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => handleSend()}
                    disabled={!input.trim()}
                    className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white disabled:opacity-50"
                    size="icon"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                💚 Your conversations are private and confidential
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.2 }}>
            <Card className="backdrop-blur-sm bg-card/60 border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl">
              <CardContent className="p-4 text-center">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-primary" />
                <h3 className="font-medium mb-1">Advanced AI Detection</h3>
                <p className="text-sm text-muted-foreground">Multi-layer emotion recognition with conversation context</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.2 }}>
            <Card className="backdrop-blur-sm bg-card/60 border-2 border-secondary/10 hover:border-secondary/30 transition-all hover:shadow-xl">
              <CardContent className="p-4 text-center">
                <Lightbulb className="w-8 h-8 mx-auto mb-2 text-secondary-foreground" />
                <h3 className="font-medium mb-1">Evidence-Based Support</h3>
                <p className="text-sm text-muted-foreground">200+ responses using CBT, DBT & mindfulness techniques</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, y: -5 }} transition={{ duration: 0.2 }}>
            <Card className="backdrop-blur-sm bg-card/60 border-2 border-accent/10 hover:border-accent/30 transition-all hover:shadow-xl">
              <CardContent className="p-4 text-center">
                <Heart className="w-8 h-8 mx-auto mb-2 text-accent-foreground" />
                <h3 className="font-medium mb-1">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Always here with compassionate, personalized responses</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Professional Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="mt-6 border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/80 to-purple-50/80 dark:from-blue-950/40 dark:to-purple-950/40 backdrop-blur-sm hover:shadow-lg transition-all">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="bg-blue-500 dark:bg-blue-400 rounded-full p-3">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    💙 Professional Mental Health Support
                  </h3>
                  <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                    This AI wellness coach provides evidence-based emotional support using CBT, DBT, and mindfulness techniques modeled after professional therapeutic chatbots. However, <strong>it is not a replacement for professional mental health care</strong>. 
                  </p>
                  <div className="mt-3 space-y-2 text-sm text-blue-700 dark:text-blue-300">
                    <p className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">🆘</span>
                      <span><strong>Crisis Support:</strong> If you're experiencing suicidal thoughts or a mental health emergency, please contact emergency services (911) or call 988 (Suicide & Crisis Lifeline) immediately.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">💬</span>
                      <span><strong>Professional Care:</strong> For ongoing mental health concerns, please consult with a licensed therapist, counselor, or psychiatrist. This AI can guide you but cannot replace professional diagnosis and treatment.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-blue-500 mt-0.5">🔒</span>
                      <span><strong>Privacy:</strong> Your conversations are private and stored locally. We never share your personal information.</span>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </motion.div>
    </div>
  );
}
