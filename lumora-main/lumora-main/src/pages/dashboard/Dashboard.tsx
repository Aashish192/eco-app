import React, { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import {
  BarChart3,
  TrendingUp,
  Leaf,
  AlertCircle,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface ApiData {
  city: string;
  aqi: number;
  temperature: number;
  humidity: number;
  pressure: number;
  visibility: number;
  wind_speed: number;
}

interface AiResponses {
  response1: string; // Improving environment & air quality
  response2: string; // Health improvement tips
  response3: string; // Facts about the selected city
  response4: Record<string, number>;
}

interface ApiResponse {
  data: ApiData;
  ai: AiResponses;
}

type ModalItem =
  | 'emission'
  | 'renewables'
  | 'co2Emission'
  | 'ghgEmission'
  | null;

const Dashboard = () => {
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [city, setCity] = useState<string>('kathmandu');
  const [inputCity, setInputCity] = useState<string>('kathmandu');
  const [loading, setLoading] = useState<boolean>(false);
  const [modalItem, setModalItem] = useState<ModalItem>(null);

  const fetchData = async (selectedCity: string) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8000/api/dashboard/${selectedCity}`);
      const json = await response.json();
      setApiData(json);
    } catch (error) {
      console.error('Error fetching data:', error);
      setApiData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(city);
  }, [city]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCity(inputCity.toLowerCase().trim());
  };

  const tips = apiData?.ai;
  const data = apiData?.data;

  const emissionData =
    tips?.response4
      ? Object.entries(tips.response4).map(([key, value]) => ({
          source: key,
          percentage: value,
        }))
      : [];

  // Modal content for detailed graph/image only (no AI responses here)
  const renderModalContent = () => {
    if (!modalItem) return null;

    if (modalItem === 'emission') {
      return (
        <>
          <h2 className="text-2xl font-bold mb-4 text-primary">Emission Source Breakdown (Detailed)</h2>
          <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
              <BarChart data={emissionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="source" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="percentage" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-muted-foreground">
            This chart shows the detailed breakdown of emission sources by percentage.
          </p>
        </>
      );
    }

    if (modalItem === 'renewables') {
      return (
        <>
          <h2 className="text-2xl font-bold mb-4 text-primary">% of Electricity from Renewables (Detailed)</h2>
          <img
            src="/renewable-electricity-percent.png"
            alt="Percent of electricity from renewables"
            className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
            style={{ maxHeight: 400, objectFit: 'contain' }}
          />
          <p className="mt-4 text-muted-foreground">
            Detailed view of electricity generated from renewable sources.
          </p>
        </>
      );
    }

    if (modalItem === 'co2Emission') {
      return (
        <>
          <h2 className="text-2xl font-bold mb-4 text-primary">CO2 Emmission by year of Nepal (Detailed)</h2>
          <img
            src="/co-emissions-per-capita.png"
            alt="CO2 Emission by year"
            className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
            style={{ maxHeight: 400, objectFit: 'contain' }}
          />
          <p className="mt-4 text-muted-foreground">
            Yearly CO2 emissions per capita in Nepal.
          </p>
        </>
      );
    }

    if (modalItem === 'ghgEmission') {
      return (
        <>
          <h2 className="text-2xl font-bold mb-4 text-primary">Nepal's Greenhouse Gas Emissions (Detailed)</h2>
          <img
            src="/Nepal-Greenhouse-Gas-GHG-Emissions-kt-of-CO2-equivalent-2025-08-05-08-13.png"
            alt="Nepal Greenhouse Gas Emissions"
            className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
            style={{ maxHeight: 400, objectFit: 'contain' }}
          />
          <p className="mt-4 text-muted-foreground">
            Greenhouse gas emissions in Nepal over recent years.
          </p>
        </>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20 p-6 cyber-grid">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent mb-4">
              Environmental Dashboard
            </h1>
            <p className="text-xl text-muted-foreground">
              Real-time monitoring of environmental metrics
            </p>
          </div>

          {/* City Input Form */}
          <form onSubmit={handleSubmit} className="flex justify-center items-center gap-4">
            <input
              type="text"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              placeholder="Enter city name"
              className="px-4 py-2 border border-primary bg-background text-white rounded-xl"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-primary text-black font-semibold hover:bg-opacity-80 transition"
            >
              Load
            </button>
          </form>

          {/* Loading or Error */}
          {loading && <p className="text-center text-muted-foreground">Loading data...</p>}
          {!loading && !apiData && (
            <p className="text-center text-destructive">No data available for "{city}".</p>
          )}

          {/* Data Cards */}
          {!loading && apiData && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <BarChart3 className="h-10 w-10 text-primary glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">{data?.aqi ?? '—'}</p>
                      <p className="text-sm text-muted-foreground">AQI Level</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <TrendingUp className="h-10 w-10 text-neon-green glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        {data?.temperature ?? '—'} °C
                      </p>
                      <p className="text-sm text-muted-foreground">Temperature</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <Leaf className="h-10 w-10 text-eco-secondary glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">{data?.humidity ?? '—'}%</p>
                      <p className="text-sm text-muted-foreground">Humidity</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <AlertCircle className="h-10 w-10 text-cyber-blue glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">{data?.pressure ?? '—'} hPa</p>
                      <p className="text-sm text-muted-foreground">Pressure</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <Leaf className="h-10 w-10 text-cyber-blue glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">{data?.visibility ?? '—'} m</p>
                      <p className="text-sm text-muted-foreground">Visibility</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <div className="flex items-center space-x-4">
                    <TrendingUp className="h-10 w-10 text-cyber-blue glow-effect" />
                    <div>
                      <p className="text-2xl font-bold text-primary">{data?.wind_speed ?? '—'} m/s</p>
                      <p className="text-sm text-muted-foreground">Wind Speed</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* AI Responses Cards below the grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <h3 className="text-xl font-bold text-primary mb-3">Improving the Environment &amp; Air Quality</h3>
                  <p className="text-muted-foreground">{tips?.response1 || 'No data available.'}</p>
                </Card>
                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <h3 className="text-xl font-bold text-primary mb-3">Health Improvement Tips</h3>
                  <p className="text-muted-foreground">{tips?.response2 || 'No data available.'}</p>
                </Card>
                <Card className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20">
                  <h3 className="text-xl font-bold text-primary mb-3">Facts About {data?.city || 'the City'}</h3>
                  <p className="text-muted-foreground">{tips?.response3 || 'No data available.'}</p>
                </Card>
              </div>

              {/* Grid for charts and images, 2 columns with hover zoom and click */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {/* Emission Bar Chart */}
                {emissionData.length > 0 && (
                  <Card
                    className="p-4 bg-surface-dark/50 backdrop-blur-md border-primary/20 transform transition-transform duration-300 hover:scale-110 origin-center cursor-pointer"
                    onClick={() => setModalItem('emission')}
                  >
                    <h2 className="text-lg font-bold text-primary mb-3">Emission Source Breakdown</h2>
                    <div style={{ width: '100%', height: 250 }}>
                      <ResponsiveContainer>
                        <BarChart data={emissionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="source" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="percentage" fill="#22c55e" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                )}

                {/* % of Electricity from Renewables */}
                <Card
                  className="p-4 bg-surface-dark/50 backdrop-blur-md border-primary/20 transform transition-transform duration-300 hover:scale-110 origin-center cursor-pointer"
                  onClick={() => setModalItem('renewables')}
                >
                  <h2 className="text-lg font-bold text-primary mb-3">% of Electricity from Renewables</h2>
                  <img
                    src="/renewable-electricity-percent.png"
                    alt="Percent of electricity from renewables"
                    className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
                    style={{ maxHeight: 250, objectFit: 'contain' }}
                  />
                </Card>

                {/* CO2 Emission by Year */}
                <Card
                  className="p-4 bg-surface-dark/50 backdrop-blur-md border-primary/20 transform transition-transform duration-300 hover:scale-110 origin-center cursor-pointer"
                  onClick={() => setModalItem('co2Emission')}
                >
                  <h2 className="text-lg font-bold text-primary mb-3">CO2 Emmission by year of Nepal</h2>
                  <img
                    src="/co-emissions-per-capita.png"
                    alt="CO2 Emission by year"
                    className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
                    style={{ maxHeight: 250, objectFit: 'contain' }}
                  />
                </Card>

                {/* Nepal's Greenhouse Gas Emissions */}
                <Card
                  className="p-4 bg-surface-dark/50 backdrop-blur-md border-primary/20 transform transition-transform duration-300 hover:scale-110 origin-center cursor-pointer"
                  onClick={() => setModalItem('ghgEmission')}
                >
                  <h2 className="text-lg font-bold text-primary mb-3">Nepals Greenhouse Gas Emissions by year</h2>
                  <img
                    src="/Nepal-Greenhouse-Gas-GHG-Emissions-kt-of-CO2-equivalent-2025-08-05-08-13.png"
                    alt="Nepal Greenhouse Gas Emissions"
                    className="w-full max-w-full rounded-lg border border-primary/20 shadow-md"
                    style={{ maxHeight: 250, objectFit: 'contain' }}
                  />
                </Card>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal Overlay */}
      {modalItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
          onClick={() => setModalItem(null)}
        >
          <div
            className="bg-surface-dark/90 rounded-lg p-6 max-w-3xl w-full max-h-[90vh] overflow-auto relative"
            onClick={(e) => e.stopPropagation()} // prevent closing modal when clicking inside
          >
            <button
              onClick={() => setModalItem(null)}
              className="absolute top-3 right-3 text-primary hover:text-neon-green text-2xl font-bold"
              aria-label="Close modal"
            >
              &times;
            </button>
            {renderModalContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
