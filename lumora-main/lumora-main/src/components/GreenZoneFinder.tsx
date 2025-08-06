import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MapPin, 
  Filter, 
  Globe, 
  Leaf, 
  TrendingUp,
  Info
} from 'lucide-react';
import MapDisplay from './MapDisplay';
import ZoneDetails from './ZoneDetails';
import { 
  LandUse, 
  nepalDistricts, 
  landUseTypes, 
  filterByDistrict, 
  filterByLandUse,
  mockGreenZones 
} from '@/data/nepalGreenZones';

const GreenZoneFinder: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');
  const [selectedLandUse, setSelectedLandUse] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedZone, setSelectedZone] = useState<LandUse | null>(null);

  // Filter zones based on selections
  const filteredZones = useMemo(() => {
    let zones = filterByDistrict(selectedDistrict);
    zones = filterByLandUse(selectedLandUse, zones);
    
    if (searchQuery) {
      zones = zones.filter(zone => 
        zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        zone.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        zone.previousUse.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return zones;
  }, [selectedDistrict, selectedLandUse, searchQuery]);

  const handleZoneSelect = (zone: LandUse) => {
    setSelectedZone(zone);
  };

  const clearFilters = () => {
    setSelectedDistrict('All Districts');
    setSelectedLandUse('all');
    setSearchQuery('');
    setSelectedZone(null);
  };

  const getStats = () => {
    const totalZones = mockGreenZones.length;
    const highSuitabilityZones = filteredZones.filter(zone => {
      if (selectedLandUse === 'all') return true;
      return zone.suitability[selectedLandUse as keyof typeof zone.suitability] >= 80;
    }).length;
    
    return { totalZones, highSuitabilityZones, filteredZones: filteredZones.length };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Leaf className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent">
            Green Zone Finder
          </h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover degraded green areas in Nepal and analyze their suitability for sustainable land reuse
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Zones</p>
                <p className="text-2xl font-bold text-primary">{stats.totalZones}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-neon-green" />
              <div>
                <p className="text-sm text-muted-foreground">High Suitability</p>
                <p className="text-2xl font-bold text-neon-green">{stats.highSuitabilityZones}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-cyber-blue" />
              <div>
                <p className="text-sm text-muted-foreground">Filtered Results</p>
                <p className="text-2xl font-bold text-cyber-blue">{stats.filteredZones}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Search & Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search zones..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-surface-darker/50 border-primary/20 focus:border-primary/50"
              />
            </div>

            {/* District Filter */}
            <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
              <SelectTrigger className="bg-surface-darker/50 border-primary/20 focus:border-primary/50">
                <SelectValue placeholder="Select District" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Districts">All Districts</SelectItem>
                {nepalDistricts.map((district) => (
                  <SelectItem key={district} value={district}>
                    {district}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Land Use Filter */}
            <Select value={selectedLandUse} onValueChange={setSelectedLandUse}>
              <SelectTrigger className="bg-surface-darker/50 border-primary/20 focus:border-primary/50">
                <SelectValue placeholder="Land Use Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Land Uses</SelectItem>
                {landUseTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="border-primary/20 text-primary hover:bg-primary/10"
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 h-[600px]">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Nepal Green Zones Map</span>
                <Badge variant="secondary" className="ml-auto">
                  {filteredZones.length} zones
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-[500px]">
              <MapDisplay
                greenZones={filteredZones}
                selectedZone={selectedZone}
                onZoneSelect={handleZoneSelect}
                selectedLandUse={selectedLandUse}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <ZoneDetails 
              zone={selectedZone} 
              selectedLandUse={selectedLandUse} 
            />
          </div>
        </div>
      </div>

      {/* Info Section */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <Info className="h-5 w-5" />
            <span>How to Use</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">1. Explore the Map</h4>
              <p className="text-sm text-muted-foreground">
                Use the interactive map to explore green zones across Nepal. Each marker shows the suitability score for your selected land use type.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">2. Filter & Search</h4>
              <p className="text-sm text-muted-foreground">
                Filter by district or land use type, or search for specific areas. The map will update to show only relevant zones.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-primary">3. Analyze Details</h4>
              <p className="text-sm text-muted-foreground">
                Click on any marker to view detailed analysis including environmental factors, recommendations, and suitability scores.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GreenZoneFinder; 