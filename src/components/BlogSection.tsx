import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Calendar, User, Eye, Heart, MessageCircle, Plus, Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorId: string;
  category: string;
  tags: string[];
  publishedAt: Date;
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  status: 'draft' | 'published' | 'archived';
}

const sampleBlogs: BlogPost[] = [
  {
    id: '1',
    title: 'The Science Behind Blood Donation: What Happens to Your Body',
    content: 'Blood donation is one of the most selfless acts a person can perform...',
    excerpt: 'Discover the fascinating biological processes that occur when you donate blood and how your body recovers.',
    author: 'Dr. Priya Sharma',
    authorId: 'dr-priya',
    category: 'Medical Science',
    tags: ['health', 'science', 'recovery'],
    publishedAt: new Date('2024-01-15'),
    views: 1245,
    likes: 89,
    comments: 23,
    featured: true,
    status: 'published'
  },
  {
    id: '2',
    title: 'My First Blood Donation Experience in Kanpur',
    content: 'I was nervous about donating blood for the first time...',
    excerpt: 'A personal account of overcoming fears and making a difference in someone\'s life.',
    author: 'Rohit Kumar',
    authorId: 'rohit-k',
    category: 'Personal Stories',
    tags: ['personal', 'kanpur', 'first-time'],
    publishedAt: new Date('2024-01-10'),
    views: 892,
    likes: 67,
    comments: 15,
    featured: false,
    status: 'published'
  }
];

export const BlogSection = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>(sampleBlogs);
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>(sampleBlogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const { toast } = useToast();

  const [newBlog, setNewBlog] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    tags: '',
    featured: false
  });

  const categories = ['Medical Science', 'Personal Stories', 'Health Tips', 'Nutrition', 'Community'];

  useEffect(() => {
    let filtered = blogs;
    
    if (searchTerm) {
      filtered = filtered.filter(blog => 
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }
    
    setFilteredBlogs(filtered);
  }, [searchTerm, selectedCategory, blogs]);

  const handleCreateBlog = () => {
    if (!newBlog.title || !newBlog.content || !newBlog.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const blog: BlogPost = {
      id: Date.now().toString(),
      title: newBlog.title,
      content: newBlog.content,
      excerpt: newBlog.excerpt || newBlog.content.substring(0, 150) + '...',
      author: 'Current User', // This would come from auth context
      authorId: 'current-user',
      category: newBlog.category,
      tags: newBlog.tags.split(',').map(tag => tag.trim()),
      publishedAt: new Date(),
      views: 0,
      likes: 0,
      comments: 0,
      featured: newBlog.featured,
      status: 'published'
    };

    setBlogs(prev => [blog, ...prev]);
    setNewBlog({ title: '', content: '', excerpt: '', category: '', tags: '', featured: false });
    setIsWriteModalOpen(false);
    
    toast({
      title: "Blog Published!",
      description: "Your blog post has been published successfully.",
    });
  };

  const handleLike = (blogId: string) => {
    setBlogs(prev => prev.map(blog => 
      blog.id === blogId ? { ...blog, likes: blog.likes + 1 } : blog
    ));
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Health & Donation Blog</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Share your experiences, learn from others, and stay updated with the latest in blood donation and health.
        </p>
        
        <Dialog open={isWriteModalOpen} onOpenChange={setIsWriteModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <PenTool className="h-4 w-4 mr-2" />
              Write a Blog Post
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Blog Post</DialogTitle>
              <DialogDescription>Share your knowledge and experiences with the community.</DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={newBlog.title}
                  onChange={(e) => setNewBlog(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter blog title"
                />
              </div>
              
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select value={newBlog.category} onValueChange={(value) => setNewBlog(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog(prev => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Brief description of your blog post"
                  rows={2}
                />
              </div>
              
              <div>
                <Label htmlFor="content">Content *</Label>
                <Textarea
                  id="content"
                  value={newBlog.content}
                  onChange={(e) => setNewBlog(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your blog content here..."
                  rows={8}
                />
              </div>
              
              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={newBlog.tags}
                  onChange={(e) => setNewBlog(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="health, blood donation, personal experience"
                />
              </div>
              
              <div className="flex justify-between items-center pt-4">
                <Button variant="outline" onClick={() => setIsWriteModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateBlog} className="bg-red-600 hover:bg-red-700">
                  Publish Blog
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter Section */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Featured Blogs */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Posts</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBlogs.filter(blog => blog.featured).slice(0, 2).map(blog => (
            <Card key={blog.id} className="hover:shadow-lg transition-shadow cursor-pointer border-red-100" onClick={() => setSelectedBlog(blog)}>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-red-100 text-red-700">{blog.category}</Badge>
                  <Badge variant="secondary">Featured</Badge>
                </div>
                <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                <CardDescription className="line-clamp-3">{blog.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center"><User className="h-4 w-4 mr-1" />{blog.author}</span>
                    <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" />{blog.publishedAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center"><Eye className="h-4 w-4 mr-1" />{blog.views}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleLike(blog.id); }}
                      className="flex items-center hover:text-red-600 transition-colors"
                    >
                      <Heart className="h-4 w-4 mr-1" />{blog.likes}
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Blogs */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Posts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map(blog => (
            <Card key={blog.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedBlog(blog)}>
              <CardHeader>
                <Badge className="bg-red-100 text-red-700 w-fit">{blog.category}</Badge>
                <CardTitle className="line-clamp-2 text-lg">{blog.title}</CardTitle>
                <CardDescription className="line-clamp-3">{blog.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1 mb-3">
                  {blog.tags.slice(0, 3).map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center"><User className="h-4 w-4 mr-1" />{blog.author}</span>
                  <div className="flex items-center space-x-2">
                    <span className="flex items-center"><Eye className="h-4 w-4 mr-1" />{blog.views}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleLike(blog.id); }}
                      className="flex items-center hover:text-red-600 transition-colors"
                    >
                      <Heart className="h-4 w-4 mr-1" />{blog.likes}
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Blog Detail Modal */}
      {selectedBlog && (
        <Dialog open={!!selectedBlog} onOpenChange={() => setSelectedBlog(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center space-x-2 mb-2">
                <Badge className="bg-red-100 text-red-700">{selectedBlog.category}</Badge>
                {selectedBlog.featured && <Badge variant="secondary">Featured</Badge>}
              </div>
              <DialogTitle className="text-2xl">{selectedBlog.title}</DialogTitle>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center"><User className="h-4 w-4 mr-1" />{selectedBlog.author}</span>
                <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" />{selectedBlog.publishedAt.toLocaleDateString()}</span>
                <span className="flex items-center"><Eye className="h-4 w-4 mr-1" />{selectedBlog.views}</span>
              </div>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedBlog.content}</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {selectedBlog.tags.map(tag => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => handleLike(selectedBlog.id)}
                    className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <Heart className="h-5 w-5" />
                    <span>{selectedBlog.likes}</span>
                  </button>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MessageCircle className="h-5 w-5" />
                    <span>{selectedBlog.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};
