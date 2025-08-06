import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Eye, MessageCircle, Calendar, Image as ImageIcon, Save, X, Check, Clock, Newspaper } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';

const NewsManagement = () => {
  const { user } = useAuth();
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: '',
    status: 'draft'
  });
  const [loading, setLoading] = useState(false);

  // Fetch articles from Supabase
  const fetchArticles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false });
    if (!error) setArticles(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  // Create or update article
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (editingArticle) {
      // Update
      const { error } = await supabase
        .from('news')
        .update({
          ...formData,
          updated_at: new Date().toISOString(),
          published_at: formData.status === 'published' ? new Date().toISOString() : null,
        })
        .eq('id', editingArticle.id);
      if (!error) {
        setEditingArticle(null);
        setShowForm(false);
        setFormData({ title: '', content: '', image: '', status: 'draft' });
        fetchArticles();
      }
    } else {
      // Create
      const { error } = await supabase
        .from('news')
        .insert({
          ...formData,
          author: user?.email || 'admin',
          published_at: formData.status === 'published' ? new Date().toISOString() : null,
        });
      if (!error) {
        setShowForm(false);
        setFormData({ title: '', content: '', image: '', status: 'draft' });
        fetchArticles();
      }
    }
    setLoading(false);
  };

  // Edit article
  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      image: article.image,
      status: article.status
    });
    setShowForm(true);
  };

  // Delete article
  const handleDelete = async (id) => {
    setLoading(true);
    await supabase.from('news').delete().eq('id', id);
    fetchArticles();
    setLoading(false);
  };

  const getStatusBadge = (status) => {
    const variants = {
      published: 'bg-green-500/20 text-green-500 border-green-500/30',
      draft: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
      archived: 'bg-gray-500/20 text-gray-500 border-gray-500/30'
    };
    return (
      <Badge className={variants[status]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-primary">Vlogs Management</h2>
          <p className="text-muted-foreground">Create and manage vlogs and blog posts</p>
        </div>
        <Button 
          onClick={() => {
            setShowForm(true);
            setEditingArticle(null);
            setFormData({ title: '', content: '', image: '', status: 'draft' });
          }}
          className="bg-gradient-to-r from-primary to-neon-green"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Article
        </Button>
      </div>

      {/* Create/Edit Form */}
      {showForm && (
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {editingArticle ? 'Edit Article' : 'Create New Article'}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setShowForm(false);
                  setEditingArticle(null);
                  setFormData({ title: '', content: '', image: '', status: 'draft' });
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Article Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter article title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full p-2 bg-surface-darker/50 border border-primary/20 rounded-md text-primary"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Featured Image URL</Label>
                <div className="flex space-x-2">
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                  <Button type="button" variant="outline" size="icon">
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Article Content</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your article content here..."
                  rows={8}
                  required
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingArticle(null);
                    setFormData({ title: '', content: '', image: '', status: 'draft' });
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-gradient-to-r from-primary to-neon-green" disabled={loading}>
                  <Save className="h-4 w-4 mr-2" />
                  {editingArticle ? 'Update Article' : 'Create Article'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Articles List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-primary">All Articles ({articles.length})</h3>
          <div className="flex space-x-2">
            <Badge variant="outline">All</Badge>
            <Badge variant="outline">Published</Badge>
            <Badge variant="outline">Drafts</Badge>
          </div>
        </div>

        <div className="grid gap-4">
          {articles.map((article) => (
            <Card key={article.id} className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  {article.image && (
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-primary text-lg">{article.title}</h4>
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {article.content}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        {getStatusBadge(article.status)}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(article)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(article.id)}
                          className="text-red-500 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {article.published_at 
                            ? new Date(article.published_at).toLocaleDateString()
                            : 'Not published'
                          }
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>{article.views} views</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-3 w-3" />
                        <span>{article.comments_count || 0} comments</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Newspaper className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-primary">{articles.length}</p>
                <p className="text-sm text-muted-foreground">Total Articles</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Check className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-primary">
                  {articles.filter(a => a.status === 'published').length}
                </p>
                <p className="text-sm text-muted-foreground">Published</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold text-primary">
                  {articles.filter(a => a.status === 'draft').length}
                </p>
                <p className="text-sm text-muted-foreground">Drafts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5 text-cyber-blue" />
              <div>
                <p className="text-2xl font-bold text-primary">
                  {/* This would require a join or count from comments table for all articles */}
                  {/* For now, show 0 or implement a count query if needed */}
                  0
                </p>
                <p className="text-sm text-muted-foreground">Total Comments</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewsManagement; 