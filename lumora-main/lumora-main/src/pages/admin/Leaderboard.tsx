import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Clock, Users } from 'lucide-react';

const Leaderboard = () => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <Trophy className="h-24 w-24 text-primary opacity-50" />
        </div>
        <h2 className="text-4xl font-bold text-primary">Leaderboard</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          User rankings and achievements system coming soon. Track user engagement, 
          contributions, and create competitive challenges for your eco-community.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle>User Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Leaderboards based on user activity, contributions, and achievements
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <Trophy className="h-12 w-12 text-neon-green mx-auto mb-4" />
            <CardTitle>Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Badges, points, and rewards for active community members
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <Clock className="h-12 w-12 text-cyber-blue mx-auto mb-4" />
            <CardTitle>Real-time Updates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Live leaderboard updates and notifications
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Development Status</CardTitle>
          <CardDescription className="text-center">
            This feature is currently under development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>User Ranking System</span>
              <span className="text-yellow-500">In Progress</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Achievement System</span>
              <span className="text-yellow-500">In Progress</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Real-time Updates</span>
              <span className="text-gray-500">Planned</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Admin Controls</span>
              <span className="text-gray-500">Planned</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard; 