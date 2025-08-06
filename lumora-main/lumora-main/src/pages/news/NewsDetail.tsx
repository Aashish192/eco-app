import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Eye, MessageCircle, Send } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const NewsDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  // Fetch article
  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();
      if (!error && data) {
        setArticle(data);
        // Increment view count
        await supabase.rpc('increment_news_views', { news_id: data.id });
      }
      setLoading(false);
    };
    fetchArticle();
    // eslint-disable-next-line
  }, [id]);

  // Fetch comments
  useEffect(() => {
    const fetchComments = async () => {
      const { data, error } = await supabase
        .from('comments')
        .select('*, user:auth.users(email)')
        .eq('news_id', id)
        .order('created_at', { ascending: true });
      if (!error) setComments(data || []);
    };
    fetchComments();
  }, [id, commentLoading]);

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault();
    if (!user || !commentText.trim()) return;
    setCommentLoading(true);
    await supabase.from('comments').insert({
      news_id: id,
      user_id: user.id,
      content: commentText.trim(),
    });
    setCommentText('');
    setCommentLoading(false);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  }
  if (!article) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">Post not found.</div>;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20 p-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary mb-2">{article.title}</CardTitle>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-2">
                <Badge variant="outline">{article.category || 'Vlog'}</Badge>
                <span className="flex items-center space-x-1">
                  <User className="h-3 w-3" />
                  <span>{article.author || 'Admin'}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{article.published_at ? new Date(article.published_at).toLocaleDateString() : ''}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Eye className="h-3 w-3" />
                  <span>{article.views || 0} views</span>
                </span>
              </div>
            </CardHeader>
            <CardContent>
              {article.image && (
                <img src={article.image} alt={article.title} className="w-full h-64 object-cover rounded-lg mb-6" />
              )}
              <div className="prose prose-invert max-w-none mb-8">
                {article.content}
              </div>
            </CardContent>
          </Card>

          {/* Comments Section */}
          <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageCircle className="h-5 w-5 text-primary" /> Comments
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user ? (
                <form onSubmit={handleComment} className="flex gap-2 mb-6">
                  <Input
                    value={commentText}
                    onChange={e => setCommentText(e.target.value)}
                    placeholder="Write a comment..."
                    disabled={commentLoading}
                  />
                  <Button type="submit" disabled={commentLoading || !commentText.trim()}>
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              ) : (
                <div className="text-muted-foreground mb-6">Log in to comment.</div>
              )}
              <div className="space-y-4">
                {comments.length === 0 && <div className="text-muted-foreground">No comments yet.</div>}
                {comments.map((comment) => (
                  <div key={comment.id} className="p-3 bg-surface-darker/30 rounded-lg">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                      <User className="h-3 w-3" />
                      <span>{comment.user?.email || 'User'}</span>
                      <span>·</span>
                      <span>{new Date(comment.created_at).toLocaleString()}</span>
                    </div>
                    <div className="text-foreground text-sm">{comment.content}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;