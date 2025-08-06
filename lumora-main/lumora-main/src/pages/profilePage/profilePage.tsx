import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import Navigation from '@/components/Navigation';

const ProfilePage = () => {
  const { user } = useAuth();
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [carbonScore, setCarbonScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    if (!user?.email) return;

    try {
      const [quizRes, carbonRes] = await Promise.all([
        fetch(`http://localhost:8000/api/user-quiz-leaderboard/`),
        fetch(`http://localhost:8000/api/carbon-footprint-leaderboard/`),
      ]);

      const quizData = await quizRes.json();
      const carbonData = await carbonRes.json();

      const userQuizEntry = quizData.find((entry: any) => entry.user_email === user.email);
      const userCarbonEntry = carbonData.find((entry: any) => entry.user_email === user.email);

      setQuizScore(userQuizEntry?.score ?? 0);
      setCarbonScore(userCarbonEntry?.score ?? 0);
    } catch (error) {
      console.error('Failed to fetch scores:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();
  }, [user?.email]);

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Top Navbar */}
      <Navigation />

      <div className="flex pt-16">
        {/* Side Navbar */}
        <div className="w-64 bg-surface-dark p-6 space-y-4 border-r border-primary/10 min-h-screen">
          <h2 className="text-xl font-bold text-primary mb-4">👤 Profile</h2>
          <nav className="flex flex-col space-y-2 text-muted-foreground font-medium">
            <Link to="/quiz">🧠 Take Quiz</Link>
            <Link to="/quiz-leaderboard">🏆 Quiz Leaderboard</Link>
            <Link to="/carbon-footprint">🌿 Carbon Upload</Link>
            <Link to="/carbon-footprint-leaderboard">📊 Carbon Leaderboard</Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 space-y-8">
          <h1 className="text-3xl font-bold text-primary">Welcome, {user?.email}</h1>

          {loading ? (
            <p className="text-muted-foreground">Loading scores...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-surface-dark/50 backdrop-blur border border-primary/20">
                <h3 className="text-xl font-semibold text-green-400">🧠 Quiz Score</h3>
                <p className="text-2xl font-bold mt-2">{quizScore} pts</p>
              </Card>

              <Card className="p-6 bg-surface-dark/50 backdrop-blur border border-primary/20">
                <h3 className="text-xl font-semibold text-cyan-400">🌱 Carbon Score</h3>
                <p className="text-2xl font-bold mt-2">{carbonScore} pts</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
