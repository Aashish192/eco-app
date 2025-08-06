import React from 'react';
import Navigation from './Navigation';
import SideNav from './SideNav';

interface Props {
  children: React.ReactNode;
}

const LayoutWithSideNav = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navigation />
      <div className="flex pt-16">
        <SideNav />
        <main className="flex-1 ml-64 p-8">{children}</main>
      </div>
    </div>
  );
};

export default LayoutWithSideNav;
