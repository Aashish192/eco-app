import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  Sun, 
  Droplets, 
  Wind, 
  Eye, 
  Thermometer,
  Gauge,
  AlertTriangle
} from 'lucide-react';

interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  aqi: number;
  condition: string;
  description: string;
}

interface WeatherCardProps {
  data: WeatherData;
}

const getAQIColor = (aqi: number) => {
  if (aqi <= 50) return 'bg-green-500';
  if (aqi <= 100) return 'bg-yellow-500';
  if (aqi <= 150) return 'bg-orange-500';
  return 'bg-red-500';
};

const getAQILabel = (aqi: number) => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive';
  return 'Unhealthy';
};

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  const WeatherIcon = data.condition === 'Clear' ? Sun : Cloud;

  return (
    <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20 shadow-xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-primary">{data.city}</h3>
            <p className="text-sm text-muted-foreground">{data.description}</p>
          </div>
          <WeatherIcon className="h-12 w-12 text-primary glow-effect" />
        </div>

        {/* Temperature and AQI */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary">{data.temperature}°C</div>
            <p className="text-sm text-muted-foreground">Temperature</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${getAQIColor(data.aqi)}`}></div>
              <span className="text-2xl font-bold text-primary">{data.aqi}</span>
            </div>
            <Badge variant="outline" className="mt-1">
              {getAQILabel(data.aqi)}
            </Badge>
            <p className="text-xs text-muted-foreground mt-1">Air Quality Index</p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-2 p-3 rounded-lg bg-surface-darker/50">
            <Droplets className="h-5 w-5 text-cyber-blue" />
            <div>
              <p className="text-sm font-semibold text-primary">{data.humidity}%</p>
              <p className="text-xs text-muted-foreground">Humidity</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 rounded-lg bg-surface-darker/50">
            <Wind className="h-5 w-5 text-cyber-blue" />
            <div>
              <p className="text-sm font-semibold text-primary">{data.windSpeed} km/h</p>
              <p className="text-xs text-muted-foreground">Wind Speed</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 rounded-lg bg-surface-darker/50">
            <Eye className="h-5 w-5 text-cyber-blue" />
            <div>
              <p className="text-sm font-semibold text-primary">{data.visibility} km</p>
              <p className="text-xs text-muted-foreground">Visibility</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 rounded-lg bg-surface-darker/50">
            <Gauge className="h-5 w-5 text-cyber-blue" />
            <div>
              <p className="text-sm font-semibold text-primary">{data.pressure} hPa</p>
              <p className="text-xs text-muted-foreground">Pressure</p>
            </div>
          </div>
        </div>

        {/* Air Quality Alert */}
        {data.aqi > 100 && (
          <div className="flex items-center space-x-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <p className="text-sm text-destructive">
              Air quality is unhealthy. Consider limiting outdoor activities.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default WeatherCard;