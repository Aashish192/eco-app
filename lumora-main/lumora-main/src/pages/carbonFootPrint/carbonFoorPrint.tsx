import React, { useState, useEffect } from 'react';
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
  UploadCloud,
  CheckCircle,
  Loader2,
  Camera,
  Leaf,
  Trophy,
  Target,
  Award,
  TrendingUp,
  Sparkles,
  Crown,
  Brain,
  Image as ImageIcon,
  Zap,
  Star,
  Upload,
  FileImage,
  AlertCircle,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

const CarbonImageUpload = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [userTotalScore, setUserTotalScore] = useState<number | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  // Fetch user total score on mount or when user changes
  useEffect(() => {
    if (!user?.email) {
      setUserTotalScore(null);
      return;
    }

    // Fetch user's total carbon footprint score from backend
    const fetchUserScore = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/user-carbon-score/?email=${encodeURIComponent(user.email)}`);
        if (!res.ok) throw new Error('Failed to fetch user score');
        const data = await res.json();
        setUserTotalScore(data.total_carbon_score ?? 0);
      } catch (e) {
        console.error(e);
        setUserTotalScore(null);
      }
    };

    fetchUserScore();
  }, [user]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        setImage(file);
        setPreviewUrl(URL.createObjectURL(file));
      }
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResponse(null);

    if (!image) {
      setError('Please select an image to upload.');
      return;
    }
    if (!user?.email) {
      setError('Please log in to submit an image.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', image);
    formData.append('user_email', user.email);

    try {
      const res = await fetch('http://localhost:8000/api/analyze-image/', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Something went wrong.');

      setResponse(data);
      // Update user total score after submission
      if (data.total_carbon_score != null) {
        setUserTotalScore(data.total_carbon_score);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setImage(null);
    setPreviewUrl('');
    setResponse(null);
    setError('');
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
            <span className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground/50 cursor-not-allowed">
              <User className="h-4 w-4" />
              <span className="font-medium">Profile</span>
            </span>
          )}
          <Link 
            to="/quiz"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <Brain className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Take Quiz</span>
          </Link>
          <Link 
            to="/quiz-leaderboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <Crown className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Quiz Leaderboard</span>
          </Link>
          <Link 
            to="/carbon-footprint"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10"
          >
            <Camera className="h-4 w-4" />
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
              <Leaf className="h-8 w-8 text-green-400 animate-pulse" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 via-primary to-neon-green bg-clip-text text-transparent">
                Carbon Footprint Analyzer
              </h1>
              <Camera className="h-8 w-8 text-primary animate-bounce" />
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Upload images of your eco-friendly actions and earn points for your sustainable lifestyle choices!
            </p>
          </div>

          {/* User Score Card */}
          {user?.email && (
            <Card className="p-6 bg-gradient-to-br from-green-500/20 via-surface-dark/80 to-green-600/10 border-2 border-green-400/30 shadow-2xl shadow-green-500/10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-green-400" />
                    <h3 className="text-xl font-bold text-green-400">Your Environmental Impact</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-400" />
                      <span className="text-2xl font-bold text-green-400">
                        {userTotalScore ?? 'Loading...'}
                      </span>
                      <span className="text-green-400/80">points</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">Keep contributing to make a difference!</p>
                </div>
                <div className="text-right space-y-2">
                  <Button asChild className="bg-green-500/20 hover:bg-green-500/30 border border-green-500/30">
                    <Link to="/carbon-footprint-leaderboard">
                      <Crown className="h-4 w-4 mr-2" />
                      View Leaderboard
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Upload Section */}
          <Card className="p-8 bg-surface-dark/60 border-primary/20 backdrop-blur-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Upload Zone */}
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
                  dragActive
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : image
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-muted-foreground/30 hover:border-primary/50 hover:bg-primary/5'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                
                {!previewUrl ? (
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="h-8 w-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-lg font-semibold text-primary">
                        Drop your image here or click to browse
                      </p>
                      <p className="text-muted-foreground">
                        Upload photos of your eco-friendly activities
                      </p>
                      <div className="flex justify-center gap-2 text-sm text-muted-foreground">
                        <span>•</span>
                        <span>Recycling</span>
                        <span>•</span>
                        <span>Solar panels</span>
                        <span>•</span>
                        <span>Public transport</span>
                        <span>•</span>
                        <span>Gardening</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative group">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-auto max-h-96 object-contain rounded-xl shadow-lg"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <Button
                          type="button"
                          onClick={clearImage}
                          className="bg-red-500/80 hover:bg-red-500 text-white"
                        >
                          Remove Image
                        </Button>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 text-green-400">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Image ready for analysis</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary to-neon-green hover:shadow-lg hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-300 text-black font-semibold text-lg"
                disabled={loading || !image}
              >
                {loading ? (
                  <div className="flex items-center gap-3">
                    <Loader2 className="animate-spin h-5 w-5" />
                    <span>Analyzing your eco-impact...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5" />
                    <span>Analyze Environmental Impact</span>
                  </div>
                )}
              </Button>
            </form>
          </Card>

          {/* Error State */}
          {error && (
            <Card className="p-6 bg-red-500/10 border-red-500/30">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-6 w-6 text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-red-400 font-semibold">Analysis Failed</p>
                  <p className="text-red-400/80">{error}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Success Response */}
          {response && (
            <Card className="p-8 bg-gradient-to-br from-green-500/20 via-surface-dark/80 to-green-600/10 border-2 border-green-500/30 shadow-2xl shadow-green-500/10 backdrop-blur-md">
              <div className="space-y-6">
                {/* Success Header */}
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Star className="h-8 w-8 text-yellow-400 animate-pulse" />
                    <h3 className="text-2xl font-bold text-green-400">Great Job!</h3>
                    <Star className="h-8 w-8 text-yellow-400 animate-pulse" />
                  </div>
                  <p className="text-muted-foreground">Your eco-friendly action has been recognized!</p>
                </div>

                {/* Points Award */}
                <div className="text-center p-6 bg-green-500/10 rounded-2xl border border-green-500/30">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <Award className="h-8 w-8 text-green-400" />
                    <span className="text-3xl font-bold text-green-400">
                      +{response.points_awarded}
                    </span>
                    <span className="text-xl text-green-400">points</span>
                  </div>
                  <p className="text-green-400/80">Added to your environmental impact score</p>
                </div>

                {/* Actions */}
                <div className="flex gap-4 justify-center">
                  <Button onClick={clearImage} className="bg-primary/20 hover:bg-primary/30">
                    <Camera className="h-4 w-4 mr-2" />
                    Upload Another
                  </Button>
                  <Button asChild className="bg-green-500/20 hover:bg-green-500/30 border border-green-500/30">
                    <Link to="/carbon-footprint-leaderboard">
                      <Trophy className="h-4 w-4 mr-2" />
                      View Leaderboard
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Info Cards */}
          {!response && (
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-surface-dark/30 border-primary/20 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <FileImage className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-semibold text-primary">What to Upload</h3>
                    <p className="text-muted-foreground text-sm">
                      Photos of recycling, renewable energy use, sustainable transportation, gardening, or any eco-friendly activities.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-surface-dark/30 border-primary/20 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-6 w-6 text-green-400 flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-semibold text-green-400">Earn Points</h3>
                    <p className="text-muted-foreground text-sm">
                      Get rewarded for your sustainable actions and compete with others to make the biggest environmental impact.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CarbonImageUpload;