import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SideNav = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      {/* Hover target strip */}
      <div
        className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-4 z-50"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      ></div>

      {/* SideNav panel */}
      <div
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-surface-dark p-6 space-y-4 border-r border-primary/10
          transform transition-transform duration-300 ease-in-out
          ${hovered ? 'translate-x-0' : '-translate-x-[100%]'}
          z-40
        `}
      >
        <h2 className="text-xl font-bold text-primary mb-4">📚 Menu</h2>
        <nav className="flex flex-col space-y-2 text-muted-foreground font-medium">
          <Link to="/profile">👤 Profile</Link>
          <Link to="/quiz">🧠 Take Quiz</Link>
          <Link to="/quiz-leaderboard">🏆 Quiz Leaderboard</Link>
          <Link to="/carbon-footprint">🌿 Carbon Upload</Link>
          <Link to="/carbon-footprint-leaderboard">📊 Carbon Leaderboard</Link>
        </nav>
      </div>
    </>
  );
};

export default SideNav;
