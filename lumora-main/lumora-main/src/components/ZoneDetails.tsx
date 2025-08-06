import React from 'react';
import { LandUse, getSuitabilityColor, getSuitabilityLabel } from '@/data/nepalGreenZones';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Leaf, 
  Factory, 
  Home, 
  Droplets, 
  Mountain, 
  TrendingDown,
  Lightbulb,
  AlertTriangle
} from 'lucide-react';

interface ZoneDetailsProps {
  zone: LandUse | null;
  selectedLandUse: string;
}

const ZoneDetails: React.FC<ZoneDetailsProps> = ({ zone, selectedLandUse }) => {
  if (!zone) {
    return (
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">
            <MapPin className="h-12 w-12 mx-auto mb-4 text-primary/50" />
            <h3 className="text-lg font-semibold mb-2">Select a Location</h3>
            <p className="text-sm">
              Click on any marker on the map to view detailed land analysis and recommendations.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const suitabilityScore = zone.suitability[selectedLandUse as keyof typeof zone.suitability] || 0;
  const suitabilityColor = getSuitabilityColor(suitabilityScore);
  const suitabilityLabel = getSuitabilityLabel(suitabilityScore);

  const getLandUseIcon = (type: string) => {
    switch (type) {
      case 'agriculture': return '🌾';
      case 'housing': return '🏠';
      case 'industry': return '🏭';
      default: return '📍';
    }
  };

  const getEnvironmentalStatusColor = (status: string) => {
    if (status.includes('High') || status.includes('poor')) return 'text-red-400';
    if (status.includes('Moderate')) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="space-y-4">
      {/* Zone Header */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg text-primary mb-2">{zone.name}</CardTitle>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{zone.district}</span>
              </div>
            </div>
            <Badge 
              variant="outline" 
              className="border-primary/30 text-primary"
            >
              {zone.currentStatus}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Suitability Score */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center space-x-2">
            <span>{getLandUseIcon(selectedLandUse)}</span>
            <span>{selectedLandUse.charAt(0).toUpperCase() + selectedLandUse.slice(1)} Suitability</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div 
              className="text-3xl font-bold mb-2"
              style={{ color: suitabilityColor }}
            >
              {suitabilityScore}/100
            </div>
            <Badge 
              className="text-white"
              style={{ backgroundColor: suitabilityColor }}
            >
              {suitabilityLabel}
            </Badge>
          </div>
          <Progress 
            value={suitabilityScore} 
            className="h-2"
            style={{ 
              '--progress-background': suitabilityColor 
            } as React.CSSProperties}
          />
        </CardContent>
      </Card>

      {/* Land Use History */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
                  <CardTitle className="text-base flex items-center space-x-2">
          <Leaf className="h-4 w-4" />
          <span>Land Use History</span>
        </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Previous Use:</span>
            <Badge variant="secondary">{zone.previousUse}</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Current Status:</span>
            <Badge variant="outline">{zone.currentStatus}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Environmental Factors */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center space-x-2">
            <Mountain className="h-4 w-4" />
            <span>Environmental Factors</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center space-x-1">
              <Mountain className="h-3 w-3" />
              <span>Elevation</span>
            </span>
            <span className="text-sm font-medium">{zone.factors.elevation}m</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center space-x-1">
              <Leaf className="h-3 w-3" />
              <span>Soil Fertility</span>
            </span>
            <span className="text-sm font-medium">{zone.factors.soilFertility}/100</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center space-x-1">
              <Droplets className="h-3 w-3" />
              <span>Proximity to Water</span>
            </span>
            <span className="text-sm font-medium">{zone.factors.proximityToWater}km</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center space-x-1">
              <TrendingDown className="h-3 w-3" />
              <span>Deforestation Trend</span>
            </span>
            <span className="text-sm font-medium text-red-400">{zone.factors.deforestationTrend}% lost</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>Accessibility</span>
            </span>
            <span className="text-sm font-medium">{zone.factors.accessibility}/100</span>
          </div>
        </CardContent>
      </Card>

      {/* Environmental Status */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Environmental Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`text-sm ${getEnvironmentalStatusColor(zone.environmentalStatus)}`}>
            {zone.environmentalStatus}
          </p>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-base flex items-center space-x-2">
            <Lightbulb className="h-4 w-4" />
            <span>Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {zone.recommendations.map((recommendation, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start space-x-2">
                <span className="text-primary mt-0.5">•</span>
                <span>{recommendation}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* All Suitability Scores */}
      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-base">All Land Use Suitability</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(zone.suitability).map(([use, score]) => (
            <div key={use} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground flex items-center space-x-2">
                <span>{getLandUseIcon(use)}</span>
                <span className="capitalize">{use}</span>
              </span>
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getSuitabilityColor(score) }}
                ></div>
                <span className="text-sm font-medium">{score}/100</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ZoneDetails; 