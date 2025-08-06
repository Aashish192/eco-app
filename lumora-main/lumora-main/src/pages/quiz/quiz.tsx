import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Card } from '@/components/ui/card';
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
  Brain,
  CheckCircle,
  AlertCircle,
  Clock,
  Target,
  Sparkles,
  Crown,
  Zap,
  TrendingUp,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct_answer: string;
}

const QuizPage = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [quizId, setQuizId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const [score, setScore] = useState<number | null>(null);
  const [totalScore, setTotalScore] = useState<number | null>(null);

  // Fetch quiz questions (also used on Play Again)
  const fetchQuiz = () => {
    setLoading(true);
    setError('');
    setSelectedAnswers({});
    setSubmitStatus('idle');
    setSubmitError('');
    setScore(null);
    setTotalScore(null);

    fetch('http://localhost:8000/api/quiz/')
      .then((res) => res.json())
      .then((data) => {
        if (data?.questions && Array.isArray(data.questions)) {
          setQuestions(data.questions);
          setQuizId(data.quiz_id);
        } else {
          setError('Unexpected response format from server.');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load quiz questions.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchQuiz();
  }, []);

  const handleSelectAnswer = (questionId: number, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    if (Object.keys(selectedAnswers).length !== questions.length) {
      setSubmitError('Please answer all questions before submitting.');
      return;
    }
    setSubmitStatus('submitting');
    setSubmitError('');

    try {
      const response = await fetch('http://localhost:8000/api/submit-quiz/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Send answers as dictionary keyed by question ID (number keys will be serialized as strings)
        body: JSON.stringify({
          quiz_id: quizId,
          user_email: user?.email,
          answers: selectedAnswers,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Submission failed');
      }

      const result = await response.json();
      setScore(result.score);
      setTotalScore(result.total_score);
      setSubmitStatus('success');
    } catch (err: any) {
      setSubmitError(err.message || 'An error occurred during submission.');
      setSubmitStatus('error');
    }
  };

  const handlePlayAgain = () => {
    fetchQuiz();
  };

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3, protected: true },
    { name: 'Green Zone Finder', path: '/green-zones', icon: MapPin, protected: true },
    { name: 'Shop', path: '/shop', icon: ShoppingBag, protected: true },
    { name: 'News', path: '/news', icon: Newspaper, protected: true },
  ];

  const isActivePath = (path: string) => location.pathname === path;

  const getCompletionPercentage = () => {
    if (questions.length === 0) return 0;
    return Math.round((Object.keys(selectedAnswers).length / questions.length) * 100);
  };

  const isQuestionAnswered = (questionId: number) => selectedAnswers.hasOwnProperty(questionId);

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
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10"
          >
            <Brain className="h-4 w-4" />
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
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <BarChart3 className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Carbon Upload</span>
          </Link>
          <Link
            to="/carbon-footprint-leaderboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 group"
          >
            <TrendingUp className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Carbon Leaderboard</span>
          </Link>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <nav className="bg-surface-darker/95 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link to="/" className="flex items-center group">
                <img
                  src="/src/assets/Lumora_Full_Logo.png"
                  alt="Lumora"
                  className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                        isActivePath(item.path)
                          ? 'bg-primary/20 text-primary border border-primary/40 shadow-lg shadow-primary/20'
                          : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center">
                {user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-neon-green flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{user.email?.charAt(0).toUpperCase()}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{user.email}</span>
                        <ChevronDown className="h-3 w-3 text-muted-foreground" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-surface-dark border-primary/20">
                      <DropdownMenuItem className="text-muted-foreground">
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

        {/* Main Content */}
        <main className="flex-1 p-8 pt-8 max-w-5xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Brain className="h-8 w-8 text-primary animate-pulse" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-neon-green to-primary bg-clip-text text-transparent">
                AI Knowledge Quiz
              </h1>
              <Zap className="h-8 w-8 text-neon-green animate-bounce" />
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Test your knowledge and compete with others! Answer all questions to earn your spot on the leaderboard.
            </p>
          </div>

          {/* Progress Section */}
          {!loading && questions.length > 0 && (
            <div className="bg-surface-dark/30 rounded-2xl p-6 backdrop-blur-sm border border-primary/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">Progress</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-green-400">
                    <CheckCircle className="h-4 w-4" />
                    <span>{Object.keys(selectedAnswers).length} answered</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{questions.length - Object.keys(selectedAnswers).length} remaining</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-surface-darker rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-neon-green transition-all duration-500 ease-out relative overflow-hidden"
                  style={{ width: `${getCompletionPercentage()}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                </div>
              </div>
              <div className="text-center mt-2">
                <span className="text-sm font-medium text-primary">{getCompletionPercentage()}% Complete</span>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 space-y-4">
              <div className="relative">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
                <Brain className="absolute inset-0 m-auto h-6 w-6 text-primary animate-pulse" />
              </div>
              <p className="text-muted-foreground text-lg">Loading quiz questions...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <Card className="p-8 bg-red-500/10 border border-red-500/30 text-center">
              <div className="space-y-4">
                <AlertCircle className="h-12 w-12 text-red-400 mx-auto" />
                <div className="space-y-2">
                  <p className="text-red-400 font-semibold text-lg">Oops! Something went wrong</p>
                  <p className="text-red-400/80">{error}</p>
                </div>
                <Button
                  onClick={() => window.location.reload()}
                  className="mt-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30"
                >
                  Try Again
                </Button>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {!loading && questions.length === 0 && !error && (
            <Card className="p-12 bg-surface-dark/30 border border-primary/20 text-center">
              <div className="space-y-4">
                <Brain className="h-16 w-16 text-muted-foreground/50 mx-auto" />
                <h3 className="text-xl font-semibold text-muted-foreground">No Questions Available</h3>
                <p className="text-muted-foreground">There are currently no quiz questions to display. Please try again later.</p>
              </div>
            </Card>
          )}

          {/* Questions */}
          {!loading && questions.length > 0 && (
            <div className="space-y-6">
              {questions.map((q, idx) => (
                <Card
                  key={q.id}
                  className={`p-6 backdrop-blur-md transition-all duration-500 hover:shadow-lg group relative overflow-hidden ${
                    isQuestionAnswered(q.id)
                      ? 'bg-green-500/5 border-green-500/30 shadow-lg shadow-green-500/10'
                      : 'bg-surface-dark/60 border-primary/20 hover:border-primary/40'
                  }`}
                  style={{
                    animationDelay: `${idx * 100}ms`,
                    animation: 'fadeInUp 0.6s ease-out forwards',
                  }}
                >
                  {/* Question Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          isQuestionAnswered(q.id)
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-primary/20 text-primary border border-primary/30'
                        }`}
                      >
                        {isQuestionAnswered(q.id) ? <CheckCircle className="h-4 w-4" /> : idx + 1}
                      </div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-primary/90 transition-colors">
                        {q.question}
                      </h3>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid gap-3 ml-11">
                    {q.options.map((opt) => {
                      const isSelected = selectedAnswers[q.id] === opt;
                      return (
                        <label
                          key={`${q.id}-${opt}`}
                          className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-all duration-300 group/option ${
                            isSelected
                              ? 'bg-primary/20 border-2 border-primary/50 shadow-lg shadow-primary/20'
                              : 'bg-surface-darker/50 border border-surface-darker/80 hover:bg-primary/10 hover:border-primary/30'
                          }`}
                        >
                          <div className="relative">
                            <input
                              type="radio"
                              name={`question-${q.id}`} // unique name per question
                              value={opt}
                              checked={isSelected}
                              onChange={() => handleSelectAnswer(q.id, opt)}
                              className="sr-only"
                            />
                            <div
                              className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                                isSelected ? 'border-primary bg-primary shadow-lg shadow-primary/30' : 'border-muted-foreground/30'
                              }`}
                            />
                          </div>
                          <span className="select-none">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Submit Button */}
          {!loading && questions.length > 0 && submitStatus !== 'success' && (
            <div className="pt-8 flex justify-center">
              <Button
                onClick={handleSubmit}
                disabled={submitStatus === 'submitting'}
                className={`px-10 py-3 rounded-full text-lg font-semibold ${
                  submitStatus === 'success'
                    ? 'bg-green-600 text-white cursor-default'
                    : 'bg-primary hover:bg-neon-green hover:text-black transition-all'
                }`}
              >
                {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Answers'}
              </Button>
            </div>
          )}

          {/* Show results & play again button after success */}
          {submitStatus === 'success' && (
            <div className="pt-8 text-center space-y-4">
              <p className="text-green-400 font-bold text-xl">
                You scored {score} / {questions.length}!
              </p>
              <Button
                onClick={handlePlayAgain}
                className="px-10 py-3 rounded-full text-lg font-semibold bg-primary hover:bg-neon-green hover:text-black transition-all"
              >
                Play Again
              </Button>
            </div>
          )}

          {/* Submit Error */}
          {submitError && <p className="text-center text-destructive mt-4 font-semibold">{submitError}</p>}
        </main>
      </div>
    </div>
  );
};

export default QuizPage;
