import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import {
  Home,
  BarChart3,
  MapPin,
  ShoppingBag,
  Newspaper,
  User,
  ChevronDown,
  LogOut,
  Trophy,
  Medal,
  Award,
  Crown,
  Calendar,
  Users,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

interface LeaderboardEntry {
  user_email: string;
  score: number;
  last_updated: string;
}

const QuizLeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const { user, signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/user-quiz-leaderboard/');
        if (!res.ok) throw new Error('Failed to fetch leaderboard.');
        const data = await res.json();
        setLeaderboard(data);
      } catch (error: any) {
        setErrorMsg(error.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-400" />;
      case 2:
        return <Trophy className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return <Award className="h-4 w-4 text-primary/60" />;
    }
  };

  const getRankBadge = (position: number) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1";
    switch (position) {
      case 1:
        return `${baseClasses} bg-gradient-to-r from-yellow-500/20 to-yellow-300/20 text-yellow-300 border border-yellow-400/30 shadow-lg shadow-yellow-500/20`;
      case 2:
        return `${baseClasses} bg-gradient-to-r from-gray-500/20 to-gray-300/20 text-gray-300 border border-gray-400/30 shadow-lg shadow-gray-500/20`;
      case 3:
        return `${baseClasses} bg-gradient-to-r from-amber-600/20 to-amber-400/20 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/20`;
      default:
        return `${baseClasses} bg-gradient-to-r from-primary/20 to-primary/10 text-primary border border-primary/30`;
    }
  };

  const getCardStyles = (position: number) => {
    const baseClasses = "p-6 backdrop-blur-md transition-all duration-500 hover:scale-[1.02] group relative overflow-hidden";
    switch (position) {
      case 1:
        return `${baseClasses} bg-gradient-to-br from-yellow-500/10 via-surface-dark/80 to-yellow-600/5 border-2 border-yellow-400/30 shadow-2xl shadow-yellow-500/10 hover:shadow-yellow-500/20`;
      case 2:
        return `${baseClasses} bg-gradient-to-br from-gray-500/10 via-surface-dark/80 to-gray-600/5 border-2 border-gray-400/30 shadow-xl shadow-gray-500/10 hover:shadow-gray-500/20`;
      case 3:
        return `${baseClasses} bg-gradient-to-br from-amber-600/10 via-surface-dark/80 to-amber-700/5 border-2 border-amber-500/30 shadow-xl shadow-amber-500/10 hover:shadow-amber-500/20`;
      default:
        return `${baseClasses} bg-surface-dark/60 border border-primary/20 hover:border-primary/40 shadow-lg hover:shadow-primary/10`;
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-background via-background to-surface-dark/20 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-surface-dark via-surface-dark to-surface-dark/80 p-6 space-y-4 border-r border-primary/10 min-h-screen sticky top-0 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">Menu</h2>
        </div>
        <nav className="flex flex-col space-y-3">
          {user?.id ? (
            <Link 
              to={`/profile/${user.id}`}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
            >
              <User className="h-4 w-4 group-hover:scale-110 transition-transform" />
              <span className="font-medium">Profile</span>
            </Link>
          ) : (
            <span className="cursor-not-allowed flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground/50">
              <User className="h-4 w-4" />
              <span className="font-medium">Profile</span>
            </span>
          )}
          <Link 
            to="/quiz"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <Trophy className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Take Quiz</span>
          </Link>
          <Link 
            to="/quiz-leaderboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10"
          >
            <Crown className="h-4 w-4" />
            <span className="font-medium">Quiz Leaderboard</span>
          </Link>
          <Link 
            to="/carbon-footprint"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <TrendingUp className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Carbon Upload</span>
          </Link>
          <Link 
            to="/carbon-footprint-leaderboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <BarChart3 className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Carbon Leaderboard</span>
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <nav className="bg-surface-darker/95 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center group">
                <img
                  src="/src/assets/Lumora_Full_Logo.png"
                  alt="Lumora"
                  className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Nav Links */}
              <div className="hidden md:flex items-center space-x-6">
                <Link
                  to="/"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive('/')
                      ? 'bg-primary/20 text-primary border border-primary/40 shadow-lg shadow-primary/20'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span className="text-sm font-medium">Home</span>
                </Link>
                <Link
                  to="/dashboard"
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive('/dashboard')
                      ? 'bg-primary/20 text-primary border border-primary/40 shadow-lg shadow-primary/20'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  <BarChart3 className="h-4 w-4" />
                  <span className="text-sm font-medium">Dashboard</span>
                </Link>
                <Link
                  to="/green-zones"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium">Green Zones</span>
                </Link>
                <Link
                  to="/shop"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span className="text-sm font-medium">Shop</span>
                </Link>
                <Link
                  to="/news"
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <Newspaper className="h-4 w-4" />
                  <span className="text-sm font-medium">News</span>
                </Link>
              </div>

              {/* Auth Area */}
              <div className="hidden md:flex items-center">
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-neon-green flex items-center justify-center">
                          <span className="text-xs font-bold text-white">
                            {user.email?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-sm text-muted-foreground">{user.email}</span>
                        <ChevronDown className="h-3 w-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-surface-dark border-primary/20">
                      <DropdownMenuItem>
                        <Link to={`/profile/${user.id}`} className="flex items-center space-x-2">
                          <User className="h-4 w-4 mr-2" />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="bg-primary/20" />
                      <DropdownMenuItem
                        onClick={() => signOut()}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link to="/login">
                    <Button variant="hero" size="sm">
                      <User className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1 p-8 pt-8 max-w-5xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Trophy className="h-8 w-8 text-primary animate-pulse" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-neon-green to-primary bg-clip-text text-transparent">
                Quiz Leaderboard
              </h1>
              <Trophy className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compete with fellow learners and climb your way to the top! Test your knowledge and earn your place among the champions.
            </p>
            
            {/* Stats Bar */}
            {!loading && leaderboard.length > 0 && (
              <div className="flex items-center justify-center gap-8 mt-6 p-4 bg-surface-dark/30 rounded-2xl backdrop-blur-sm border border-primary/10">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="h-4 w-4" />
                  <span className="text-sm font-medium">{leaderboard.length} Participants</span>
                </div>
                <div className="w-px h-4 bg-primary/30"></div>
                <div className="flex items-center gap-2 text-green-400">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">Top Score: {leaderboard[0]?.score || 0}</span>
                </div>
              </div>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
              <p className="text-muted-foreground text-lg">Loading the champions...</p>
            </div>
          )}

          {/* Error State */}
          {errorMsg && (
            <Card className="p-8 bg-red-500/10 border-red-500/30 text-center">
              <div className="space-y-2">
                <p className="text-red-400 font-semibold text-lg" role="alert">
                  Oops! Something went wrong
                </p>
                <p className="text-red-400/80">{errorMsg}</p>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {!loading && leaderboard.length === 0 && !errorMsg && (
            <Card className="p-12 bg-surface-dark/30 border-primary/20 text-center">
              <div className="space-y-4">
                <Trophy className="h-16 w-16 text-muted-foreground/50 mx-auto" />
                <h3 className="text-xl font-semibold text-muted-foreground">No Champions Yet</h3>
                <p className="text-muted-foreground">Be the first to take the quiz and claim your spot on the leaderboard!</p>
                <Button className="mt-4" asChild>
                  <Link to="/quiz">Take Quiz Now</Link>
                </Button>
              </div>
            </Card>
          )}

          {/* Leaderboard */}
          {!loading && leaderboard.length > 0 && (
            <div className="space-y-4">
              {leaderboard.map((entry, idx) => {
                const position = idx + 1;
                return (
                  <Card
                    key={entry.user_email}
                    className={getCardStyles(position)}
                    style={{
                      animationDelay: `${idx * 100}ms`,
                      animation: 'fadeInUp 0.6s ease-out forwards',
                    }}
                  >
                    {/* Sparkle effect for top 3 */}
                    {position <= 3 && (
                      <div className="absolute top-2 right-2 opacity-20">
                        <Sparkles className="h-4 w-4 text-current animate-pulse" />
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Rank Badge */}
                        <div className={getRankBadge(position)}>
                          {getRankIcon(position)}
                          <span>#{position}</span>
                        </div>
                        
                        {/* User Info */}
                        <div className="space-y-1">
                          <p className="font-semibold text-lg group-hover:text-primary transition-colors">
                            {entry.user_email}
                          </p>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <Calendar className="h-3 w-3" />
                            <span>
                              Updated {new Date(entry.last_updated).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Score */}
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-400 group-hover:scale-110 transition-transform">
                          {entry.score}
                        </div>
                        <div className="text-xs text-muted-foreground">points</div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </main>
      </div>
      
      {/* Keyframes for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default QuizLeaderboardPage;