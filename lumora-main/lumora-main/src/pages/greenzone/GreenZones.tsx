import React from 'react';
import Navigation from '@/components/Navigation';
import GreenZoneFinder from '@/components/GreenZoneFinder';

const GreenZones = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 p-6">
        <div className="max-w-7xl mx-auto">
          <GreenZoneFinder />
        </div>
      </div>
    </div>
  );
};

export default GreenZones;