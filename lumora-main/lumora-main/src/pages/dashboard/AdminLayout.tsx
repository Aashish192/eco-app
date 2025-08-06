import React from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from '@/components/Navigation';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent mb-4">
              Admin Dashboard
            </h1>
            <p className="text-xl text-muted-foreground">
              Manage your eco-hub platform
            </p>
          </div>

          {/* Content Area */}
          <div className="min-h-[600px]">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;