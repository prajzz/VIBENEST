import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-00166306/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// JOURNAL ENTRIES API
// ============================================

// Save a journal entry
app.post("/make-server-00166306/journal/save", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, entry, mood, timestamp } = body;

    if (!userId || !entry) {
      return c.json({ error: "Missing required fields: userId, entry" }, 400);
    }

    const entryId = `journal_${userId}_${Date.now()}`;
    const journalData = {
      id: entryId,
      userId,
      entry,
      mood: mood || null,
      timestamp: timestamp || new Date().toISOString(),
      wordCount: entry.split(/\s+/).filter((w: string) => w).length,
      charCount: entry.length,
    };

    await kv.set(entryId, journalData);
    
    return c.json({ 
      success: true, 
      message: "Journal entry saved successfully",
      entryId,
      data: journalData
    });
  } catch (error) {
    console.error("Error saving journal entry:", error);
    return c.json({ error: "Failed to save journal entry", details: String(error) }, 500);
  }
});

// Get all journal entries for a user
app.get("/make-server-00166306/journal/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId parameter" }, 400);
    }

    const prefix = `journal_${userId}_`;
    const entries = await kv.getByPrefix(prefix);
    
    // Sort by timestamp (newest first)
    const sortedEntries = entries.sort((a: any, b: any) => {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

    return c.json({ 
      success: true, 
      count: sortedEntries.length,
      entries: sortedEntries 
    });
  } catch (error) {
    console.error("Error fetching journal entries:", error);
    return c.json({ error: "Failed to fetch journal entries", details: String(error) }, 500);
  }
});

// Delete a journal entry
app.delete("/make-server-00166306/journal/:entryId", async (c) => {
  try {
    const entryId = c.req.param("entryId");
    
    if (!entryId) {
      return c.json({ error: "Missing entryId parameter" }, 400);
    }

    await kv.del(entryId);
    
    return c.json({ 
      success: true, 
      message: "Journal entry deleted successfully" 
    });
  } catch (error) {
    console.error("Error deleting journal entry:", error);
    return c.json({ error: "Failed to delete journal entry", details: String(error) }, 500);
  }
});

// Save draft (auto-save)
app.post("/make-server-00166306/journal/draft", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, draftContent, mood } = body;

    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const draftKey = `draft_${userId}`;
    const draftData = {
      content: draftContent || "",
      mood: mood || null,
      lastSaved: new Date().toISOString(),
    };

    await kv.set(draftKey, draftData);
    
    return c.json({ 
      success: true, 
      message: "Draft saved",
      timestamp: draftData.lastSaved
    });
  } catch (error) {
    console.error("Error saving draft:", error);
    return c.json({ error: "Failed to save draft", details: String(error) }, 500);
  }
});

// Get draft
app.get("/make-server-00166306/journal/draft/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const draftKey = `draft_${userId}`;
    
    const draft = await kv.get(draftKey);
    
    return c.json({ 
      success: true, 
      draft: draft || null
    });
  } catch (error) {
    console.error("Error fetching draft:", error);
    return c.json({ error: "Failed to fetch draft", details: String(error) }, 500);
  }
});

// ============================================
// AI CONVERSATION HISTORY API
// ============================================

// Save AI conversation message
app.post("/make-server-00166306/ai/message", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, sessionId, message, sender, mood, suggestions } = body;

    if (!userId || !sessionId || !message || !sender) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const messageId = `ai_msg_${sessionId}_${Date.now()}`;
    const messageData = {
      id: messageId,
      userId,
      sessionId,
      message,
      sender, // 'user' or 'ai'
      mood: mood || null,
      suggestions: suggestions || [],
      timestamp: new Date().toISOString(),
    };

    await kv.set(messageId, messageData);
    
    return c.json({ 
      success: true, 
      messageId,
      data: messageData
    });
  } catch (error) {
    console.error("Error saving AI message:", error);
    return c.json({ error: "Failed to save message", details: String(error) }, 500);
  }
});

// Get AI conversation history for a session
app.get("/make-server-00166306/ai/session/:sessionId", async (c) => {
  try {
    const sessionId = c.req.param("sessionId");
    
    const prefix = `ai_msg_${sessionId}_`;
    const messages = await kv.getByPrefix(prefix);
    
    // Sort by timestamp
    const sortedMessages = messages.sort((a: any, b: any) => {
      return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    });

    return c.json({ 
      success: true, 
      count: sortedMessages.length,
      messages: sortedMessages 
    });
  } catch (error) {
    console.error("Error fetching AI messages:", error);
    return c.json({ error: "Failed to fetch messages", details: String(error) }, 500);
  }
});

// ============================================
// MOOD TRACKING API
// ============================================

// Save mood entry
app.post("/make-server-00166306/mood/save", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, mood, moodScore, timestamp, date, note } = body;

    if (!userId || !mood || !moodScore || !timestamp || !date) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const moodId = `mood_${userId}_${Date.now()}`;
    const moodData = {
      id: moodId,
      userId,
      mood,
      moodScore,
      timestamp,
      date, // YYYY-MM-DD format
      note: note || null,
    };

    await kv.set(moodId, moodData);
    
    return c.json({ 
      success: true, 
      message: "Mood saved successfully",
      data: moodData
    });
  } catch (error) {
    console.error("Error saving mood:", error);
    return c.json({ error: "Failed to save mood", details: String(error) }, 500);
  }
});

// Get moods for a specific day
app.get("/make-server-00166306/mood/daily/:userId/:date", async (c) => {
  try {
    const userId = c.req.param("userId");
    const date = c.req.param("date");
    
    if (!userId || !date) {
      return c.json({ error: "Missing userId or date" }, 400);
    }

    const prefix = `mood_${userId}_`;
    const allMoods = await kv.getByPrefix(prefix);
    
    // Filter by date
    const dailyMoods = allMoods.filter((mood: any) => mood.date === date);
    
    // Sort by timestamp
    const sortedMoods = dailyMoods.sort((a: any, b: any) => {
      return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    });

    return c.json({ 
      success: true, 
      count: sortedMoods.length,
      moods: sortedMoods 
    });
  } catch (error) {
    console.error("Error fetching daily moods:", error);
    return c.json({ error: "Failed to fetch moods", details: String(error) }, 500);
  }
});

// Get weekly mood data with averages
app.get("/make-server-00166306/mood/weekly/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const prefix = `mood_${userId}_`;
    const allMoods = await kv.getByPrefix(prefix);
    
    // Get last 7 days
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);
    
    // Group moods by date
    const moodsByDate: { [key: string]: any[] } = {};
    
    allMoods.forEach((mood: any) => {
      const moodDate = new Date(mood.date);
      if (moodDate >= sevenDaysAgo && moodDate <= today) {
        if (!moodsByDate[mood.date]) {
          moodsByDate[mood.date] = [];
        }
        moodsByDate[mood.date].push(mood);
      }
    });
    
    // Calculate averages for each day
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayMoods = moodsByDate[dateStr] || [];
      let averageScore = 0;
      
      if (dayMoods.length > 0) {
        const sum = dayMoods.reduce((acc: number, mood: any) => acc + mood.moodScore, 0);
        averageScore = sum / dayMoods.length;
      }
      
      weeklyData.push({
        date: dateStr,
        averageScore,
        moodCount: dayMoods.length,
        moods: dayMoods.map((m: any) => m.mood)
      });
    }

    return c.json({ 
      success: true, 
      data: weeklyData
    });
  } catch (error) {
    console.error("Error fetching weekly moods:", error);
    return c.json({ error: "Failed to fetch weekly data", details: String(error) }, 500);
  }
});

// Get all-time mood statistics
app.get("/make-server-00166306/mood/stats/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const prefix = `mood_${userId}_`;
    const allMoods = await kv.getByPrefix(prefix);
    
    if (allMoods.length === 0) {
      return c.json({ 
        success: true, 
        stats: {
          totalEntries: 0,
          averageScore: 0,
          mostCommonMood: null
        }
      });
    }
    
    // Calculate statistics
    const totalScore = allMoods.reduce((acc: number, mood: any) => acc + mood.moodScore, 0);
    const averageScore = totalScore / allMoods.length;
    
    // Find most common mood
    const moodCounts: { [key: string]: number } = {};
    allMoods.forEach((mood: any) => {
      moodCounts[mood.mood] = (moodCounts[mood.mood] || 0) + 1;
    });
    
    const mostCommonMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

    return c.json({ 
      success: true, 
      stats: {
        totalEntries: allMoods.length,
        averageScore: parseFloat(averageScore.toFixed(2)),
        mostCommonMood: mostCommonMood ? mostCommonMood[0] : null,
        moodDistribution: moodCounts
      }
    });
  } catch (error) {
    console.error("Error fetching mood stats:", error);
    return c.json({ error: "Failed to fetch stats", details: String(error) }, 500);
  }
});

// ============================================
// EXERCISE RECOMMENDER API
// ============================================

// Save user exercise preferences (new AI-powered version)
app.post("/make-server-00166306/exercise-preferences/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const body = await c.req.json();
    const { preferences } = body;

    if (!userId || !preferences) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const prefsId = `exercise_prefs_${userId}`;
    const prefsData = {
      userId,
      ...preferences,
      updatedAt: new Date().toISOString()
    };

    await kv.set(prefsId, prefsData);
    
    return c.json({ 
      success: true, 
      message: "Preferences saved successfully",
      preferences: prefsData
    });
  } catch (error) {
    console.error("Error saving exercise preferences:", error);
    return c.json({ error: "Failed to save preferences", details: String(error) }, 500);
  }
});

// Get user exercise preferences
app.get("/make-server-00166306/exercise-preferences/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const prefsId = `exercise_prefs_${userId}`;
    const preferences = await kv.get(prefsId);

    return c.json({ 
      success: true, 
      preferences: preferences || null
    });
  } catch (error) {
    console.error("Error fetching exercise preferences:", error);
    return c.json({ error: "Failed to fetch preferences", details: String(error) }, 500);
  }
});

// Log completed exercise (simplified version)
app.post("/make-server-00166306/exercise-logs/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const body = await c.req.json();
    const { log } = body;

    if (!userId || !log) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const logId = `exercise_log_${userId}_${Date.now()}`;
    const logData = {
      ...log,
      userId,
      id: logId
    };

    await kv.set(logId, logData);
    
    return c.json({ 
      success: true, 
      message: "Exercise logged successfully",
      data: logData
    });
  } catch (error) {
    console.error("Error logging exercise:", error);
    return c.json({ error: "Failed to log exercise", details: String(error) }, 500);
  }
});

// Get exercise logs for user
app.get("/make-server-00166306/exercise-logs/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const prefix = `exercise_log_${userId}_`;
    const allLogs = await kv.getByPrefix(prefix);
    
    // Sort by completion date (most recent first)
    const sortedLogs = allLogs.sort((a: any, b: any) => {
      return new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime();
    });

    return c.json({ 
      success: true, 
      logs: sortedLogs
    });
  } catch (error) {
    console.error("Error fetching exercise logs:", error);
    return c.json({ error: "Failed to fetch logs", details: String(error) }, 500);
  }
});

// Save user exercise profile (old version - kept for compatibility)
app.post("/make-server-00166306/exercise/profile", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, age, fitnessLevel, preferences, goals } = body;

    if (!userId || !age || !fitnessLevel) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const profileId = `exercise_profile_${userId}`;
    const profileData = {
      userId,
      age,
      fitnessLevel,
      preferences: preferences || [],
      goals: goals || [],
      updatedAt: new Date().toISOString()
    };

    await kv.set(profileId, profileData);
    
    return c.json({ 
      success: true, 
      message: "Profile saved successfully",
      profile: profileData
    });
  } catch (error) {
    console.error("Error saving exercise profile:", error);
    return c.json({ error: "Failed to save profile", details: String(error) }, 500);
  }
});

// Get user exercise profile
app.get("/make-server-00166306/exercise/profile/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const profileId = `exercise_profile_${userId}`;
    const profile = await kv.get(profileId);

    return c.json({ 
      success: true, 
      profile: profile || null
    });
  } catch (error) {
    console.error("Error fetching exercise profile:", error);
    return c.json({ error: "Failed to fetch profile", details: String(error) }, 500);
  }
});

// Log completed exercise
app.post("/make-server-00166306/exercise/complete", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, exerciseId, exerciseName, duration, moodBefore, moodAfter, caloriesBurned } = body;

    if (!userId || !exerciseId || !exerciseName) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const logId = `exercise_log_${userId}_${Date.now()}`;
    const logData = {
      userId,
      exerciseId,
      exerciseName,
      duration,
      moodBefore,
      moodAfter,
      caloriesBurned,
      completedAt: new Date().toISOString()
    };

    await kv.set(logId, logData);
    
    return c.json({ 
      success: true, 
      message: "Exercise logged successfully",
      data: logData
    });
  } catch (error) {
    console.error("Error logging exercise:", error);
    return c.json({ error: "Failed to log exercise", details: String(error) }, 500);
  }
});

// Get exercise logs for user
app.get("/make-server-00166306/exercise/logs/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    
    if (!userId) {
      return c.json({ error: "Missing userId" }, 400);
    }

    const prefix = `exercise_log_${userId}_`;
    const allLogs = await kv.getByPrefix(prefix);
    
    // Sort by completion date (most recent first)
    const sortedLogs = allLogs.sort((a: any, b: any) => {
      return new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime();
    });

    // Calculate weekly stats (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const weeklyLogs = sortedLogs.filter((log: any) => {
      return new Date(log.completedAt) >= sevenDaysAgo;
    });

    let totalCalories = 0;
    let totalMoodImprovement = 0;

    weeklyLogs.forEach((log: any) => {
      totalCalories += log.caloriesBurned || 0;
      totalMoodImprovement += (log.moodAfter - log.moodBefore);
    });

    const avgMoodImprovement = weeklyLogs.length > 0 
      ? totalMoodImprovement / weeklyLogs.length 
      : 0;

    return c.json({ 
      success: true, 
      logs: sortedLogs,
      weeklyStats: {
        total: weeklyLogs.length,
        calories: totalCalories,
        avgMoodImprovement: parseFloat(avgMoodImprovement.toFixed(2))
      }
    });
  } catch (error) {
    console.error("Error fetching exercise logs:", error);
    return c.json({ error: "Failed to fetch logs", details: String(error) }, 500);
  }
});

Deno.serve(app.fetch);