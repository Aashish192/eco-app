export interface LandUse {
  id: string;
  name: string;
  district: string;
  previousUse: string;
  currentStatus: string;
  coordinates: [number, number]; // [latitude, longitude]
  suitability: {
    agriculture: number; // 1-100
    housing: number; // 1-100
    industry: number; // 1-100
  };
  factors: {
    elevation: number; // meters
    soilFertility: number; // 1-100
    proximityToWater: number; // km
    deforestationTrend: number; // percentage lost
    accessibility: number; // 1-100
  };
  environmentalStatus: string;
  recommendations: string[];
}

export const nepalDistricts = [
  'Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara', 'Biratnagar',
  'Dharan', 'Bharatpur', 'Hetauda', 'Butwal', 'Nepalgunj',
  'Dhangadhi', 'Tikapur', 'Mahendranagar', 'Birendranagar', 'Surkhet',
  'Tansen', 'Ghorahi', 'Tulsipur', 'Dang', 'Gulariya'
];

export const landUseTypes = [
  { value: 'agriculture', label: '🧑‍🌾 Agriculture', icon: '🌾' },
  { value: 'housing', label: '🏠 Housing', icon: '🏘️' },
  { value: 'industry', label: '🏭 Industry', icon: '🏭' }
];

export const mockGreenZones: LandUse[] = [
  {
    id: 'kathmandu-valley-1',
    name: 'Kathmandu Valley Forest Area',
    district: 'Kathmandu',
    previousUse: 'Dense Forest',
    currentStatus: 'Urbanized',
    coordinates: [27.7172, 85.3240],
    suitability: {
      agriculture: 45,
      housing: 85,
      industry: 70
    },
    factors: {
      elevation: 1400,
      soilFertility: 60,
      proximityToWater: 2.5,
      deforestationTrend: 80,
      accessibility: 95
    },
    environmentalStatus: 'High urbanization pressure, significant forest loss',
    recommendations: [
      'Implement green building standards',
      'Create urban parks and green corridors',
      'Develop rooftop gardens',
      'Establish waste management systems'
    ]
  },
  {
    id: 'pokhara-lakeside',
    name: 'Pokhara Lakeside Area',
    district: 'Pokhara',
    previousUse: 'Wetland & Forest',
    currentStatus: 'Tourism Development',
    coordinates: [28.2096, 83.9856],
    suitability: {
      agriculture: 75,
      housing: 60,
      industry: 30
    },
    factors: {
      elevation: 827,
      soilFertility: 85,
      proximityToWater: 0.1,
      deforestationTrend: 40,
      accessibility: 80
    },
    environmentalStatus: 'Moderate environmental impact, good for eco-tourism',
    recommendations: [
      'Develop sustainable tourism infrastructure',
      'Protect remaining wetland areas',
      'Implement organic farming practices',
      'Create eco-friendly accommodation'
    ]
  },
  {
    id: 'chitwan-plains',
    name: 'Chitwan Plains',
    district: 'Bharatpur',
    previousUse: 'Grassland & Forest',
    currentStatus: 'Agricultural Land',
    coordinates: [27.6833, 84.4167],
    suitability: {
      agriculture: 95,
      housing: 40,
      industry: 50
    },
    factors: {
      elevation: 415,
      soilFertility: 90,
      proximityToWater: 1.0,
      deforestationTrend: 60,
      accessibility: 70
    },
    environmentalStatus: 'Good for sustainable agriculture, moderate biodiversity loss',
    recommendations: [
      'Implement organic farming methods',
      'Develop irrigation systems',
      'Create wildlife corridors',
      'Establish agricultural cooperatives'
    ]
  },
  {
    id: 'biratnagar-industrial',
    name: 'Biratnagar Industrial Zone',
    district: 'Biratnagar',
    previousUse: 'Agricultural Land',
    currentStatus: 'Industrial Development',
    coordinates: [26.4525, 87.2718],
    suitability: {
      agriculture: 20,
      housing: 30,
      industry: 90
    },
    factors: {
      elevation: 72,
      soilFertility: 30,
      proximityToWater: 3.0,
      deforestationTrend: 70,
      accessibility: 85
    },
    environmentalStatus: 'High industrial pollution, poor air quality',
    recommendations: [
      'Implement strict environmental regulations',
      'Develop green industrial practices',
      'Create buffer zones with vegetation',
      'Establish pollution monitoring systems'
    ]
  },
  {
    id: 'dharan-hills',
    name: 'Dharan Hill Forest',
    district: 'Dharan',
    previousUse: 'Hill Forest',
    currentStatus: 'Residential Development',
    coordinates: [26.8144, 87.2795],
    suitability: {
      agriculture: 60,
      housing: 75,
      industry: 25
    },
    factors: {
      elevation: 1200,
      soilFertility: 70,
      proximityToWater: 1.5,
      deforestationTrend: 50,
      accessibility: 75
    },
    environmentalStatus: 'Moderate forest loss, good for sustainable housing',
    recommendations: [
      'Develop eco-friendly residential areas',
      'Preserve remaining forest patches',
      'Implement rainwater harvesting',
      'Create community gardens'
    ]
  },
  {
    id: 'surkhet-valley',
    name: 'Surkhet Valley',
    district: 'Surkhet',
    previousUse: 'Mixed Forest',
    currentStatus: 'Agricultural Expansion',
    coordinates: [28.5175, 81.7789],
    suitability: {
      agriculture: 85,
      housing: 50,
      industry: 35
    },
    factors: {
      elevation: 720,
      soilFertility: 80,
      proximityToWater: 2.0,
      deforestationTrend: 45,
      accessibility: 60
    },
    environmentalStatus: 'Good agricultural potential, moderate environmental impact',
    recommendations: [
      'Implement sustainable farming practices',
      'Develop irrigation infrastructure',
      'Create agroforestry systems',
      'Establish farmer training programs'
    ]
  },
  {
    id: 'dhangadhi-plains',
    name: 'Dhangadhi Plains',
    district: 'Dhangadhi',
    previousUse: 'Grassland & Shrubland',
    currentStatus: 'Urban Development',
    coordinates: [28.7014, 80.5898],
    suitability: {
      agriculture: 70,
      housing: 65,
      industry: 55
    },
    factors: {
      elevation: 180,
      soilFertility: 75,
      proximityToWater: 4.0,
      deforestationTrend: 35,
      accessibility: 70
    },
    environmentalStatus: 'Balanced development potential, moderate environmental impact',
    recommendations: [
      'Plan sustainable urban development',
      'Preserve natural grasslands',
      'Develop green infrastructure',
      'Implement water conservation measures'
    ]
  },
  {
    id: 'hetauda-industrial',
    name: 'Hetauda Industrial Corridor',
    district: 'Hetauda',
    previousUse: 'Agricultural Land',
    currentStatus: 'Industrial Zone',
    coordinates: [27.4283, 85.0322],
    suitability: {
      agriculture: 25,
      housing: 35,
      industry: 85
    },
    factors: {
      elevation: 467,
      soilFertility: 40,
      proximityToWater: 2.5,
      deforestationTrend: 65,
      accessibility: 90
    },
    environmentalStatus: 'High industrial development, significant environmental impact',
    recommendations: [
      'Implement green manufacturing practices',
      'Develop environmental monitoring systems',
      'Create industrial waste management',
      'Establish green certification programs'
    ]
  }
];

export const getSuitabilityColor = (score: number): string => {
  if (score >= 80) return '#22c55e'; // Green - Excellent
  if (score >= 60) return '#eab308'; // Yellow - Good
  if (score >= 40) return '#f97316'; // Orange - Moderate
  return '#ef4444'; // Red - Poor
};

export const getSuitabilityLabel = (score: number): string => {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Moderate';
  return 'Poor';
};

export const filterByDistrict = (district: string): LandUse[] => {
  if (!district || district === 'All Districts') return mockGreenZones;
  return mockGreenZones.filter(zone => zone.district === district);
};

export const filterByLandUse = (landUse: string, zones: LandUse[]): LandUse[] => {
  if (!landUse || landUse === 'all') return zones;
  return zones.filter(zone => zone.suitability[landUse as keyof typeof zone.suitability] >= 60);
}; 