import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  MessageCircle, 
  Plus, 
  Heart, 
  Reply, 
  Flag, 
  Shield,
  Users,
  Clock,
  Eye,
  ThumbsUp,
  Search,
  Filter,
  UserCheck
} from "lucide-react";

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  category: string;
  likes: number;
  replies: number;
  views: number;
  isAnonymous: boolean;
  tags: string[];
}

interface Reply {
  id: string;
  postId: string;
  content: string;
  author: string;
  timestamp: string;
  likes: number;
  isAnonymous: boolean;
}

export function CommunityForum() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'general',
    isAnonymous: false
  });
  const [newReply, setNewReply] = useState('');
  const [isPostDialogOpen, setIsPostDialogOpen] = useState(false);

  const categories = [
    { id: 'all', label: 'All Topics', color: 'bg-gray-100' },
    { id: 'anxiety', label: 'Anxiety Support', color: 'bg-blue-100' },
    { id: 'depression', label: 'Depression', color: 'bg-purple-100' },
    { id: 'stress', label: 'Stress & Pressure', color: 'bg-orange-100' },
    { id: 'relationships', label: 'Relationships', color: 'bg-pink-100' },
    { id: 'self-care', label: 'Self-Care', color: 'bg-green-100' },
    { id: 'general', label: 'General Support', color: 'bg-yellow-100' }
  ];

  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      title: 'Dealing with exam anxiety - need advice',
      content: 'Hey everyone, I\'m struggling with intense anxiety before exams. My heart races, I can\'t sleep, and I feel like I\'m going to fail even though I\'ve studied. Has anyone found techniques that help?',
      author: 'Alex M.',
      timestamp: '2 hours ago',
      category: 'anxiety',
      likes: 12,
      replies: 8,
      views: 45,
      isAnonymous: false,
      tags: ['exams', 'anxiety', 'stress']
    },
    {
      id: '2',
      title: 'Small wins thread - share your victories!',
      content: 'I think we should celebrate the small things too. Today I managed to get out of bed before noon and made myself a proper breakfast. It might seem small but it felt huge for me.',
      author: 'Anonymous',
      timestamp: '4 hours ago',
      category: 'general',
      likes: 28,
      replies: 15,
      views: 92,
      isAnonymous: true,
      tags: ['positivity', 'small wins', 'motivation']
    },
    {
      id: '3',
      title: 'How to set boundaries with friends?',
      content: 'I\'m having trouble saying no to friends when I need time for myself. I don\'t want to hurt their feelings but I\'m getting overwhelmed. Any tips for setting healthy boundaries?',
      author: 'Sam K.',
      timestamp: '6 hours ago',
      category: 'relationships',
      likes: 19,
      replies: 12,
      views: 67,
      isAnonymous: false,
      tags: ['boundaries', 'friendships', 'communication']
    },
    {
      id: '4',
      title: 'Night routine that actually helps with sleep',
      content: 'After months of insomnia, I finally found a routine that works. Wanted to share in case it helps others: no screens 1hr before bed, chamomile tea, and 10 min of breathing exercises.',
      author: 'Jordan P.',
      timestamp: '1 day ago',
      category: 'self-care',
      likes: 35,
      replies: 22,
      views: 128,
      isAnonymous: false,
      tags: ['sleep', 'routine', 'self-care']
    }
  ]);

  const [replies, setReplies] = useState<Reply[]>([
    {
      id: '1',
      postId: '1',
      content: 'I use the 4-7-8 breathing technique before exams. Breathe in for 4, hold for 7, out for 8. Really helps calm my nerves!',
      author: 'Maya L.',
      timestamp: '1 hour ago',
      likes: 5,
      isAnonymous: false
    },
    {
      id: '2',
      postId: '1',
      content: 'Have you tried progressive muscle relaxation? There are some good apps that guide you through it.',
      author: 'Anonymous',
      timestamp: '30 min ago',
      likes: 3,
      isAnonymous: true
    }
  ]);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const createPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return;

    const post: Post = {
      id: Date.now().toString(),
      title: newPost.title,
      content: newPost.content,
      author: newPost.isAnonymous ? 'Anonymous' : 'You',
      timestamp: 'just now',
      category: newPost.category,
      likes: 0,
      replies: 0,
      views: 1,
      isAnonymous: newPost.isAnonymous,
      tags: []
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', category: 'general', isAnonymous: false });
    setIsPostDialogOpen(false);
  };

  const addReply = (postId: string) => {
    if (!newReply.trim()) return;

    const reply: Reply = {
      id: Date.now().toString(),
      postId,
      content: newReply,
      author: 'You',
      timestamp: 'just now',
      likes: 0,
      isAnonymous: false
    };

    setReplies([...replies, reply]);
    setNewReply('');
    
    // Update reply count
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, replies: post.replies + 1 }
        : post
    ));
  };

  const getPostReplies = (postId: string) => {
    return replies.filter(reply => reply.postId === postId);
  };

  const getCategoryStyle = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.color || 'bg-gray-100';
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl mb-2">Community Forum</h1>
          <p className="text-muted-foreground">
            Connect with peers, share experiences, and support each other in a safe space.
          </p>
        </div>
        
        <Dialog open={isPostDialogOpen} onOpenChange={setIsPostDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Post</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Post</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="What would you like to discuss?"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Category</label>
                <select 
                  className="w-full p-2 border border-input rounded-md"
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                >
                  {categories.slice(1).map(category => (
                    <option key={category.id} value={category.id}>{category.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Content</label>
                <Textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="Share your thoughts, questions, or experiences..."
                  className="min-h-32"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={newPost.isAnonymous}
                  onChange={(e) => setNewPost({ ...newPost, isAnonymous: e.target.checked })}
                />
                <label htmlFor="anonymous" className="text-sm">Post anonymously</label>
              </div>
              <Button onClick={createPost} className="w-full">
                Create Post
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Guidelines Banner */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Shield className="w-6 h-6 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Community Guidelines</h3>
              <p className="text-sm text-blue-800">
                This is a safe, supportive space. Be kind, respectful, and remember that everyone is on their own journey. 
                All posts are moderated to ensure a positive environment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center space-x-1"
            >
              <span>{category.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {!selectedPost ? (
          <>
            {filteredPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1" onClick={() => setSelectedPost(post.id)}>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={`${getCategoryStyle(post.category)} text-gray-800`}>
                          {categories.find(c => c.id === post.category)?.label}
                        </Badge>
                        {post.isAnonymous && (
                          <Badge variant="outline">Anonymous</Badge>
                        )}
                      </div>
                      
                      <h3 className="text-lg font-medium mb-2">{post.title}</h3>
                      <p className="text-muted-foreground mb-3 line-clamp-3">
                        {post.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <UserCheck className="w-4 h-4" />
                            <span>{post.author}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.timestamp}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{post.views}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.replies}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredPosts.length === 0 && (
              <Card className="text-center py-12">
                <CardContent>
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Posts Found</h3>
                  <p className="text-muted-foreground mb-4">
                    Be the first to start a conversation in this category!
                  </p>
                  <Button onClick={() => setIsPostDialogOpen(true)}>
                    Create First Post
                  </Button>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          // Post Detail View
          <div className="space-y-6">
            <Button variant="outline" onClick={() => setSelectedPost(null)}>
              ← Back to Forum
            </Button>
            
            {posts.filter(p => p.id === selectedPost).map(post => (
              <div key={post.id} className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <Badge className={`${getCategoryStyle(post.category)} text-gray-800`}>
                        {categories.find(c => c.id === post.category)?.label}
                      </Badge>
                      {post.isAnonymous && (
                        <Badge variant="outline">Anonymous</Badge>
                      )}
                    </div>
                    
                    <h1 className="text-2xl font-medium mb-4">{post.title}</h1>
                    <p className="text-foreground mb-4 whitespace-pre-wrap">{post.content}</p>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <UserCheck className="w-4 h-4" />
                          <span>{post.author}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.timestamp}</span>
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="sm">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Flag className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Replies */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>Replies ({getPostReplies(post.id).length})</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {getPostReplies(post.id).map(reply => (
                      <div key={reply.id} className="border-l-2 border-primary/20 pl-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2 text-sm">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback>{reply.isAnonymous ? 'A' : reply.author[0]}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{reply.author}</span>
                            <span className="text-muted-foreground">{reply.timestamp}</span>
                          </div>
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            {reply.likes}
                          </Button>
                        </div>
                        <p className="text-foreground">{reply.content}</p>
                      </div>
                    ))}

                    {/* Reply Form */}
                    <div className="pt-4 border-t">
                      <Textarea
                        placeholder="Write a supportive reply..."
                        value={newReply}
                        onChange={(e) => setNewReply(e.target.value)}
                        className="mb-2"
                      />
                      <Button onClick={() => addReply(post.id)}>
                        <Reply className="w-4 h-4 mr-2" />
                        Post Reply
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}