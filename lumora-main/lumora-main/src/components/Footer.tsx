import React from 'react';
import logo from '@/assets/Lumora_Full_Logo.png';

const developers = [
  {
    name: 'Anchit Gautam',
    phone: '+977 9761888533',
    email: 'dada.anchit.357@gmail.com',
  },
  {
    name: 'Aashish Adhikari',
    phone: '+977 9765989610',
    email: 'aashish1347@xavier.edu.np',
  },
  {
    name: 'Bipen Shakya',
    phone: '+977 9840783122',
    email: 'bipenshakya239@gmail.com',
  },
];

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-8 pb-4 px-4 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-start gap-8">
        {/* Left: Logo and tagline */}
        <div className="flex flex-col items-center md:items-start mb-4 md:mb-0">
          <img
            src={logo}
            alt="Lumora Logo"
            className="h-14 w-auto mb-2"
          />
          <p className="text-sm text-gray-300 max-w-xs text-center md:text-left">
            Lumora: Advancing environmental monitoring and eco-innovation for a sustainable future.
          </p>
        </div>
        {/* Right: Developer details */}
        <div className="flex-1 flex flex-col md:flex-row md:justify-end gap-8">
          {developers.map((dev) => (
            <div key={dev.email} className="mb-4 md:mb-0">
              <h3 className="font-semibold text-lg mb-1">{dev.name}</h3>
              <div className="flex items-center text-sm text-gray-400 mb-1">
                <span className="mr-2">📞</span>
                <span>{dev.phone}</span>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <span className="mr-2">✉️</span>
                <span>{dev.email}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-gray-800 pt-4 text-center text-xs text-gray-400">
        © 2025 Lumora. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;