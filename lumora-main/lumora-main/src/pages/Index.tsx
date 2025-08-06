import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import CitySelector from '@/components/CitySelector';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Zap, Leaf, Globe, TrendingUp } from 'lucide-react';

interface ApiData {
  city: string;
  aqi: number;
  temperature: number;
  humidity: number;
  pressure: number;
  visibility: number;
  wind_speed: number;
}

interface ApiResponse {
  data: ApiData;
}

const Index = () => {
  const [selectedCity, setSelectedCity] = useState('kathmandu');
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCitySelect = async (city: string) => {
    setIsLoading(true);
    setError(null);
    setSelectedCity(city);

    try {
      const response = await fetch(`http://127.0.0.1:8000/api/dashboard/${city.toLowerCase()}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch data for ${city}`);
      }
      const json: ApiResponse = await response.json();
      setApiResponse(json);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      setApiResponse(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleCitySelect(selectedCity);
  }, []);

  return (
    <div className="min-h-screen bg-background text-white">
      {user && <Navigation />}

      {/* Hero Section */}
      <section className="pt-20 pb-12 px-6 cyber-grid">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <div className="flex justify-center mb-4">
              <img 
                src="/src/assets/Lumora_Full_Logo.png" 
                alt="Lumora" 
                className="h-20 md:h-32 w-auto"
              />
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Advanced environmental monitoring and eco-innovation platform for a sustainable future
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                variant="hero" 
                size="lg" 
                className="pulse-glow"
                onClick={() => user ? navigate('/dashboard') : navigate('/login')}
              >
                <Zap className="h-5 w-5 mr-2" />
                Explore Dashboard
              </Button>
              <Button 
                variant="cyber" 
                size="lg"
                onClick={() => user ? navigate('/green-zones') : navigate('/login')}
              >
                <Globe className="h-5 w-5 mr-2" />
                Find Green Zones
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[{
                icon: TrendingUp,
                title: 'Real-time AQI',
                description: 'Live air quality monitoring',
                path: '/dashboard'
              },
              {
                icon: Globe,
                title: 'Global Coverage',
                description: 'Worldwide environmental data',
                path: '/green-zones'
              },
              {
                icon: Leaf,
                title: 'Eco Solutions',
                description: 'Sustainable recommendations',
                path: '/shop'
              },
              {
                icon: Zap,
                title: 'Smart Analytics',
                description: 'AI-powered insights',
                path: '/news'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center hover:border-primary/40 transition-all duration-300 cursor-pointer"
                  onClick={() => user ? navigate(feature.path) : navigate('/login')}
                >
                  <Icon className="h-10 w-10 text-primary mx-auto mb-4 glow-effect" />
                  <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Environmental Monitor Section */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent mb-4">
              Environmental Monitor
            </h2>
            <p className="text-lg text-muted-foreground">
              Track weather conditions, air quality, and environmental metrics for any city worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* City selector */}
            <div className="lg:col-span-1">
              <CitySelector onCitySelect={handleCitySelect} currentCity={selectedCity} />
            </div>

            {/* Data Display */}
            <div className="lg:col-span-2">
              {isLoading && (
                <Card className="p-12 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-primary">Loading environmental data...</p>
                  </div>
                </Card>
              )}

              {error && (
                <Card className="p-6 bg-red-900/60 text-red-400 border-red-500 border rounded">
                  <p className="text-center font-semibold">{error}</p>
                </Card>
              )}

              {apiResponse && !isLoading && (
                <Card className="p-8 bg-surface-dark/50 backdrop-blur-md border-primary/20 space-y-6">
                  <h3 className="text-2xl font-bold text-primary mb-4">{apiResponse.data.city.toUpperCase()}</h3>

                  {/* Basic Info */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-primary">AQI</h4>
                      <p>{apiResponse.data.aqi}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Temperature</h4>
                      <p>{apiResponse.data.temperature} °C</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Humidity</h4>
                      <p>{apiResponse.data.humidity} %</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Pressure</h4>
                      <p>{apiResponse.data.pressure} hPa</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Visibility</h4>
                      <p>{apiResponse.data.visibility} m</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Wind Speed</h4>
                      <p>{apiResponse.data.wind_speed} m/s</p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 bg-gradient-to-r from-surface-darker to-surface-dark">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Join the Eco Revolution
          </h2>
          <p className="text-lg text-muted-foreground">
            Access advanced environmental analytics, discover green zones, and shop sustainable products
          </p>
          <Button
            variant="hero"
            size="lg"
            className="pulse-glow"
            onClick={() => (user ? navigate('/dashboard') : navigate('/signup'))}
          >
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
