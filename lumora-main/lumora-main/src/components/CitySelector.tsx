import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin } from 'lucide-react';

interface CitySelectorProps {
  onCitySelect: (city: string) => void;
  currentCity: string;
}

const popularCities = [
  'New York', 'London', 'Tokyo', 'Paris', 'Sydney', 
  'Mumbai', 'São Paulo', 'Cairo', 'Berlin', 'Singapore'
];

const CitySelector: React.FC<CitySelectorProps> = ({ onCitySelect, currentCity }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onCitySelect(searchTerm.trim());
      setSearchTerm('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary mb-2">
          Select a City
        </h2>
        <p className="text-muted-foreground">
          Choose a city to view its environmental data
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="flex space-x-2">
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter city name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-surface-dark/50 border-primary/20 focus:border-primary/50"
          />
        </div>
        <Button type="submit" variant="hero">
          <Search className="h-4 w-4" />
        </Button>
      </form>

      {/* Popular Cities */}
      <div>
        <h3 className="text-lg font-semibold text-primary mb-3">
          Popular Cities
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {popularCities.map((city) => (
            <Button
              key={city}
              variant={currentCity === city ? "hero" : "glass"}
              size="sm"
              onClick={() => onCitySelect(city)}
              className="text-xs"
            >
              {city}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CitySelector;