import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { motion } from "motion/react";
import { 
  Search, 
  BookOpen, 
  Video, 
  Headphones, 
  Filter,
  Clock,
  User,
  Heart,
  Brain,
  Shield,
  Users,
  Zap,
  Moon,
  ExternalLink
} from "lucide-react";

export function ResourceLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', label: 'All Topics', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'anxiety', label: 'Anxiety', icon: <Heart className="w-4 h-4" /> },
    { id: 'depression', label: 'Depression', icon: <Brain className="w-4 h-4" /> },
    { id: 'stress', label: 'Stress Management', icon: <Zap className="w-4 h-4" /> },
    { id: 'self-care', label: 'Self-Care', icon: <Shield className="w-4 h-4" /> },
    { id: 'relationships', label: 'Relationships', icon: <Users className="w-4 h-4" /> },
    { id: 'sleep', label: 'Sleep & Rest', icon: <Moon className="w-4 h-4" /> }
  ];

  const resources = [
    {
      id: 1,
      title: "Understanding Anxiety: A Beginner's Guide",
      type: "article",
      category: "anxiety",
      duration: "8 min read",
      author: "Dr. Sarah Johnson",
      description: "Learn about the different types of anxiety and practical coping strategies.",
      tags: ["anxiety", "coping", "mental health"],
      featured: true,
      url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders"
    },
    {
      id: 2,
      title: "Guided Sleep Meditation for Teens",
      type: "audio",
      category: "sleep",
      duration: "20 min",
      author: "Mindful Moments Team",
      description: "A calming meditation to help you wind down and prepare for restful sleep.",
      tags: ["sleep", "meditation", "relaxation"],
      url: "https://www.youtube.com/results?search_query=guided+sleep+meditation+teens"
    },
    {
      id: 3,
      title: "Building Healthy Relationships in Your 20s",
      type: "video",
      category: "relationships",
      duration: "15 min",
      author: "Dr. Michael Chen",
      description: "Tips for creating and maintaining meaningful connections with others.",
      tags: ["relationships", "communication", "social skills"],
      url: "https://www.youtube.com/results?search_query=healthy+relationships+young+adults"
    },
    {
      id: 4,
      title: "The Science of Stress: What Happens in Your Body",
      type: "article",
      category: "stress",
      duration: "6 min read",
      author: "Prof. Lisa Martinez",
      description: "Understand the biological mechanisms of stress and how to manage them.",
      tags: ["stress", "biology", "health"],
      url: "https://www.apa.org/topics/stress/body"
    },
    {
      id: 5,
      title: "Overcoming Social Anxiety: Real Stories",
      type: "podcast",
      category: "anxiety",
      duration: "35 min",
      author: "Youth Voices Podcast",
      description: "Young people share their experiences and strategies for managing social anxiety.",
      tags: ["anxiety", "social", "stories", "peer support"],
      featured: true,
      url: "https://www.youtube.com/results?search_query=overcoming+social+anxiety+podcast"
    },
    {
      id: 6,
      title: "Daily Self-Care Routines That Actually Work",
      type: "video",
      category: "self-care",
      duration: "12 min",
      author: "Wellness Coach Amy",
      description: "Simple, realistic self-care practices you can incorporate into your daily life.",
      tags: ["self-care", "routine", "wellness"],
      url: "https://www.youtube.com/results?search_query=daily+self+care+routine"
    },
    {
      id: 7,
      title: "Breathing Techniques for Panic Attacks",
      type: "article",
      category: "anxiety",
      duration: "5 min read",
      author: "Dr. James Wilson",
      description: "Quick and effective breathing exercises to help during moments of panic.",
      tags: ["anxiety", "breathing", "emergency techniques"],
      url: "https://www.anxietycanada.com/articles/calm-breathing/"
    },
    {
      id: 8,
      title: "Understanding Depression in Young Adults",
      type: "video",
      category: "depression",
      duration: "18 min",
      author: "Mental Health Experts",
      description: "A comprehensive overview of depression symptoms, causes, and treatment options.",
      tags: ["depression", "mental health", "treatment"],
      url: "https://www.youtube.com/results?search_query=understanding+depression+young+adults"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'article':
        return <BookOpen className="w-5 h-5 text-blue-600" />;
      case 'video':
        return <Video className="w-5 h-5 text-red-600" />;
      case 'audio':
      case 'podcast':
        return <Headphones className="w-5 h-5 text-purple-600" />;
      default:
        return <BookOpen className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article':
        return 'bg-blue-100 text-blue-800';
      case 'video':
        return 'bg-red-100 text-red-800';
      case 'audio':
      case 'podcast':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const featuredResources = resources.filter(resource => resource.featured);

  const handleResourceClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6 relative">
      {/* Calming Background Animations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating gradient orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${150 + i * 50}px`,
              height: `${150 + i * 50}px`,
              background: `radial-gradient(circle, ${
                i % 3 === 0 ? 'rgba(16, 185, 129, 0.08)' : 
                i % 3 === 1 ? 'rgba(139, 92, 246, 0.08)' : 
                'rgba(59, 130, 246, 0.08)'
              }, transparent)`,
              left: `${10 + i * 20}%`,
              top: `${10 + i * 15}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        className="text-center relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl md:text-4xl mb-4">Resource Library</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Explore our curated collection of articles, videos, and audio content to support your mental health journey.
        </p>
      </motion.div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-input rounded-md"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-input rounded-md"
              >
                <option value="all">All Types</option>
                <option value="article">Articles</option>
                <option value="video">Videos</option>
                <option value="audio">Audio</option>
                <option value="podcast">Podcasts</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="all">All Resources</TabsTrigger>
          <TabsTrigger value="featured">Featured</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Category Quick Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.slice(1).map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-1"
              >
                {category.icon}
                <span>{category.label}</span>
              </Button>
            ))}
          </div>

          {/* Results */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {filteredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card 
                  className="hover:shadow-xl transition-all cursor-pointer border-2 hover:border-primary/30 h-full backdrop-blur-sm bg-card/90"
                  onClick={() => handleResourceClick(resource.url)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getIcon(resource.type)}
                        <Badge className={getTypeColor(resource.type)}>
                          {resource.type}
                        </Badge>
                      </div>
                      {resource.featured && (
                        <Badge variant="secondary">Featured</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-tight">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {resource.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{resource.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{resource.duration}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {resource.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {resource.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{resource.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 group">
                        {resource.type === 'video' ? 'Watch' : 
                         resource.type === 'audio' || resource.type === 'podcast' ? 'Listen' : 'Read'}
                        <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Resources Found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="featured" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {featuredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card 
                  className="hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-primary/40 backdrop-blur-sm bg-card/90"
                  onClick={() => handleResourceClick(resource.url)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getIcon(resource.type)}
                        <Badge className={getTypeColor(resource.type)}>
                          {resource.type}
                        </Badge>
                      </div>
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">Featured</Badge>
                    </div>
                    <CardTitle className="text-xl leading-tight">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {resource.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{resource.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{resource.duration}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {resource.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 group" size="lg">
                        {resource.type === 'video' ? 'Watch Now' : 
                         resource.type === 'audio' || resource.type === 'podcast' ? 'Listen Now' : 'Read Now'}
                        <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}