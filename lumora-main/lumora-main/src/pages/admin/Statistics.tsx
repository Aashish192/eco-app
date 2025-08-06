import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  UserCheck, 
  Newspaper, 
  TrendingUp, 
  Eye, 
  MessageCircle,
  Calendar,
  Activity
} from 'lucide-react';

// Mock data - replace with real Supabase queries
const mockStats = {
  totalUsers: 1247,
  activeUsers: 892,
  totalNews: 45,
  totalComments: 234,
  userGrowthRate: 12.5,
  monthlyGrowth: [120, 135, 142, 156, 178, 201, 234, 267, 289, 312, 345, 378],
  dailyActiveUsers: [45, 52, 48, 61, 58, 67, 72, 68, 75, 82, 79, 85],
  newsPublished: [3, 5, 2, 7, 4, 6, 8, 3, 5, 7, 4, 6]
};

const Statistics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(false);

  // Mock function to fetch data
  const fetchStats = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  useEffect(() => {
    fetchStats();
  }, [timeRange]);

  const StatCard = ({ title, value, change, icon: Icon, color = 'primary' }) => {
    const getColorClass = (color) => {
      switch (color) {
        case 'neon-green': return 'text-neon-green';
        case 'cyber-blue': return 'text-cyber-blue';
        case 'eco-secondary': return 'text-eco-secondary';
        default: return 'text-primary';
      }
    };

    return (
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <Icon className={`h-4 w-4 ${getColorClass(color)}`} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{value}</div>
          {change && (
            <p className={`text-xs ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {change >= 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </CardContent>
      </Card>
    );
  };

  const ChartCard = ({ title, data, color = 'primary' }) => {
    const getColorClass = (color) => {
      switch (color) {
        case 'neon-green': return 'bg-gradient-to-t from-neon-green to-neon-green/50';
        case 'cyber-blue': return 'bg-gradient-to-t from-cyber-blue to-cyber-blue/50';
        case 'eco-secondary': return 'bg-gradient-to-t from-eco-secondary to-eco-secondary/50';
        default: return 'bg-gradient-to-t from-primary to-primary/50';
      }
    };

    return (
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-primary">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-end justify-between space-x-1">
            {data.map((value, index) => (
              <div
                key={index}
                className={`flex-1 ${getColorClass(color)} rounded-t transition-all duration-300 hover:opacity-80`}
                style={{ height: `${(value / Math.max(...data)) * 100}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Jan</span>
            <span>Mar</span>
            <span>Jun</span>
            <span>Sep</span>
            <span>Dec</span>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-primary">Platform Statistics</h2>
          <p className="text-muted-foreground">Real-time analytics and user insights</p>
        </div>
        <div className="flex space-x-2">
          <Button
            variant={timeRange === '7d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('7d')}
          >
            7 Days
          </Button>
          <Button
            variant={timeRange === '30d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('30d')}
          >
            30 Days
          </Button>
          <Button
            variant={timeRange === '90d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange('90d')}
          >
            90 Days
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={mockStats.totalUsers.toLocaleString()}
          change={mockStats.userGrowthRate}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Active Users"
          value={mockStats.activeUsers.toLocaleString()}
          change={8.2}
          icon={UserCheck}
          color="neon-green"
        />
        <StatCard
          title="Total News"
          value={mockStats.totalNews}
          change={15.3}
          icon={Newspaper}
          color="cyber-blue"
        />
        <StatCard
          title="Total Comments"
          value={mockStats.totalComments}
          change={-2.1}
          icon={MessageCircle}
          color="eco-secondary"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="User Growth Trend"
          data={mockStats.monthlyGrowth}
          color="primary"
        />
        <ChartCard
          title="Daily Active Users"
          data={mockStats.dailyActiveUsers}
          color="neon-green"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-primary" />
              <span>Engagement Rate</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">78.5%</div>
            <p className="text-sm text-muted-foreground">
              Average time spent: 12.3 minutes
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5 text-neon-green" />
              <span>Page Views</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">45.2K</div>
            <p className="text-sm text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-cyber-blue" />
              <span>News Published</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">6</div>
            <p className="text-sm text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest platform activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'New user registered', time: '2 minutes ago', user: 'john@example.com' },
              { action: 'News article published', time: '15 minutes ago', user: 'admin@lumora.com' },
              { action: 'Comment added', time: '1 hour ago', user: 'sarah@example.com' },
              { action: 'User completed profile', time: '2 hours ago', user: 'mike@example.com' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-surface-darker/30 rounded-lg">
                <div>
                  <p className="font-medium text-primary">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Statistics; 