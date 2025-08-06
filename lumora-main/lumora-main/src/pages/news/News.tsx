import React, { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { Link } from 'react-router-dom';

const News = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false });
      if (!error) setArticles(data || []);
      setLoading(false);
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-cyber-blue bg-clip-text text-transparent mb-4">
            Eco News & Updates
          </h1>
          <p className="text-xl text-muted-foreground">
            Stay informed about the latest in environmental technology and sustainability
          </p>
        </div>

        {loading ? (
          <div className="text-center text-muted-foreground py-12">Loading news...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link to={`/news/${article.id}`} key={article.id}>
                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20 hover:border-primary/40 transition-all duration-300 group cursor-pointer">
                  <div className="space-y-4">
                    {article.image && (
                      <img src={article.image} alt={article.title} className="w-full h-40 object-cover rounded-lg mb-2" />
                    )}
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        {article.category || 'Vlog'}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {article.published_at ? new Date(article.published_at).toLocaleDateString() : ''}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-primary group-hover:text-neon-green transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                      {article.content.slice(0, 120)}{article.content.length > 120 ? '...' : ''}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-primary/20">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>{article.author || 'Admin'}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{article.published_at ? new Date(article.published_at).toLocaleDateString() : ''}</span>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}

        <Card className="p-8 bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <h2 className="text-2xl font-bold text-primary mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">
            Subscribe to our newsletter for the latest environmental news and innovations.
          </p>
          <div className="flex max-w-md mx-auto space-x-2">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 bg-surface-darker/50 border border-primary/20 rounded-lg focus:border-primary/50 focus:outline-none text-foreground"
            />
            <button className="px-6 py-2 bg-gradient-to-r from-primary to-neon-green text-primary-foreground rounded-lg hover:scale-105 transition-transform">
              Subscribe
            </button>
          </div>
        </Card>
      </div>
      </div>
    </div>
  );
};

export default News;