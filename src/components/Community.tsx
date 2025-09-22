import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { CurrentUser } from '../App';
import { ArrowLeft, Users, MessageCircle, ThumbsUp, Send, Plus } from 'lucide-react';

interface CommunityProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const communityPosts = [
  {
    id: 1,
    author: 'Priya Devi',
    role: 'artisan',
    time: '2 hours ago',
    content: 'Selling 10 handwoven scarves - what would be a fair price? Looking for advice from experienced sellers.',
    likes: 8,
    comments: [
      { author: 'Ramesh Trader', role: 'buyer', content: '₹240/unit is reasonable for good quality scarves', time: '1 hour ago' },
      { author: 'Sunita Crafts', role: 'artisan', content: 'Consider ₹250 if selling in bulk. Quality matters!', time: '45 mins ago' },
      { author: 'Mumbai Exports', role: 'buyer', content: 'We buy at ₹260 for premium quality', time: '30 mins ago' }
    ],
    tags: ['pricing', 'textiles', 'advice']
  },
  {
    id: 2,
    author: 'Ganesh Kumar',
    role: 'artisan',
    time: '5 hours ago',
    content: 'Anyone interested in sharing transport to Kolhapur market tomorrow? I have some pottery to deliver.',
    likes: 12,
    comments: [
      { author: 'Ravi Patel', role: 'artisan', content: 'Yes! I have bamboo crafts to deliver. Let\'s share the cost.', time: '4 hours ago' },
      { author: 'Suresh Transport', role: 'driver', content: 'I can arrange a vehicle. DM me for details.', time: '3 hours ago' }
    ],
    tags: ['transport', 'collaboration', 'pottery']
  },
  {
    id: 3,
    author: 'Maharashtra Crafts Expo',
    role: 'buyer',
    time: '1 day ago',
    content: '🎉 Announcing our annual craft fair! Looking for authentic handmade products. Great opportunity for artisans.',
    likes: 25,
    comments: [
      { author: 'Lata Artisan', role: 'artisan', content: 'How can we participate? Please share details.', time: '20 hours ago' },
      { author: 'Village Crafts', role: 'artisan', content: 'Interested in showcasing our metal work', time: '18 hours ago' },
      { author: 'Maharashtra Crafts Expo', role: 'buyer', content: 'Check our website for registration details!', time: '15 hours ago' }
    ],
    tags: ['opportunity', 'exhibition', 'business']
  },
  {
    id: 4,
    author: 'Tech Helper',
    role: 'artisan',
    time: '2 days ago',
    content: 'Quick tip: Use the voice feature in this app to add products faster! Really helpful when your hands are busy with work.',
    likes: 15,
    comments: [
      { author: 'Elderly Craftsman', role: 'artisan', content: 'Thank you! This will help me a lot.', time: '1 day ago' },
      { author: 'Young Artisan', role: 'artisan', content: 'Game changer for productivity!', time: '1 day ago' }
    ],
    tags: ['tip', 'technology', 'productivity']
  }
];

const trendingTopics = [
  { tag: 'pricing', posts: 23, trend: '+12%' },
  { tag: 'transport', posts: 18, trend: '+8%' },
  { tag: 'materials', posts: 15, trend: '+5%' },
  { tag: 'opportunity', posts: 12, trend: '+15%' },
  { tag: 'collaboration', posts: 9, trend: '+20%' }
];

export function Community({ currentUser, onBack }: CommunityProps) {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [newComment, setNewComment] = useState('');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({ content: '', tags: '' });

  const handleLike = (postId: number) => {
    alert('Post liked! 👍');
  };

  const handleComment = (postId: number) => {
    if (newComment.trim()) {
      alert(`Comment added: "${newComment}"`);
      setNewComment('');
    }
  };

  const handleCreatePost = () => {
    if (newPost.content.trim()) {
      alert(`New post created: "${newPost.content}"`);
      setNewPost({ content: '', tags: '' });
      setShowCreatePost(false);
    }
  };

  const selectedPostData = selectedPost ? communityPosts.find(p => p.id === selectedPost) : null;

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'artisan': return 'bg-blue-500';
      case 'buyer': return 'bg-green-500';
      case 'driver': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'artisan': return '🎨';
      case 'buyer': return '🛒';
      case 'driver': return '🚚';
      default: return '👤';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl">Community & Price Discovery</h1>
            <p className="text-purple-100">Connect with artisans and buyers to discuss trends and prices</p>
          </div>
          <Button 
            onClick={() => setShowCreatePost(true)}
            className="bg-white/10 hover:bg-white/20"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Post Details Modal */}
        {selectedPostData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getRoleIcon(selectedPostData.role)}</div>
                  <div>
                    <CardTitle className="text-xl">{selectedPostData.author}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={getRoleColor(selectedPostData.role)}>
                        {selectedPostData.role}
                      </Badge>
                      <span className="text-sm text-gray-600">{selectedPostData.time}</span>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedPost(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <p className="text-lg">{selectedPostData.content}</p>
                
                <div className="flex flex-wrap gap-2">
                  {selectedPostData.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="bg-purple-50">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 pt-2 border-t">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleLike(selectedPostData.id)}
                  >
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    {selectedPostData.likes} Likes
                  </Button>
                  <span className="text-gray-600">{selectedPostData.comments.length} Comments</span>
                </div>
                
                <div className="space-y-3">
                  <h4>Comments</h4>
                  {selectedPostData.comments.map((comment, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm">{getRoleIcon(comment.role)}</span>
                        <span>{comment.author}</span>
                        <Badge className={`${getRoleColor(comment.role)} text-xs`}>
                          {comment.role}
                        </Badge>
                        <span className="text-xs text-gray-500">{comment.time}</span>
                      </div>
                      <p className="text-gray-700">{comment.content}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2 pt-4 border-t">
                  <Input 
                    placeholder="Write a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1"
                  />
                  <Button 
                    onClick={() => handleComment(selectedPostData.id)}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Create Post Modal */}
        {showCreatePost && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Create New Post</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">What's on your mind?</label>
                  <Textarea 
                    placeholder="Share your thoughts, questions, or updates..."
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows={4}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Tags (optional)</label>
                  <Input 
                    placeholder="e.g., pricing, transport, advice"
                    value={newPost.tags}
                    onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowCreatePost(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreatePost}
                    disabled={!newPost.content.trim()}
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                  >
                    Post
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Info Banner */}
        <Card className="mb-6 bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-purple-800">
                  <strong>Community Hub:</strong> Connect with fellow artisans and buyers to discuss market trends, 
                  share pricing insights, and collaborate on transport and group orders.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-3 space-y-6">
            {communityPosts.map((post) => (
              <Card 
                key={post.id}
                className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-purple-300"
                onClick={() => setSelectedPost(post.id)}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{getRoleIcon(post.role)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3>{post.author}</h3>
                        <Badge className={getRoleColor(post.role)}>
                          {post.role}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{post.time}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-3">{post.content}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="bg-purple-50 text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>{post.likes} likes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments.length} comments</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Trending Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                      <div>
                        <p>#{topic.tag}</p>
                        <p className="text-sm text-gray-600">{topic.posts} posts</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {topic.trend}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => alert('Opening price discovery tool...')}
                >
                  💰 Check Market Prices
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => alert('Opening transport sharing...')}
                >
                  🚚 Find Transport Partners
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => alert('Opening help center...')}
                >
                  ❓ Get Help & Support
                </Button>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-center">
                  <div>
                    <div className="text-2xl text-blue-600">1,247</div>
                    <p className="text-sm text-gray-600">Active Artisans</p>
                  </div>
                  <div>
                    <div className="text-2xl text-green-600">156</div>
                    <p className="text-sm text-gray-600">Verified Buyers</p>
                  </div>
                  <div>
                    <div className="text-2xl text-orange-600">89</div>
                    <p className="text-sm text-gray-600">Transport Partners</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}