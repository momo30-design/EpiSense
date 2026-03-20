export interface PathogenData {
  name: string;
  cases: number;
  growthRate: number;
  transmissionMode: 'airborne' | 'vector' | 'waterborne' | 'contact';
  incubationPeriod: number; // days
}

export interface EnvironmentalData {
  temperature: number; // Celsius
  rainfall: number; // mm
  humidity: number; // %
  populationDensity: number; // people/km2
  travelVolume: number; // index 0-100
}

export interface Region {
  id: string;
  name: string;
  riskScore: number; // 0-100
  trend: 'increasing' | 'stable' | 'decreasing';
  pathogens: PathogenData[];
  environmental: EnvironmentalData;
  coordinates: [number, number]; // [lat, lng]
}

export interface OutbreakPrediction {
  pathogenName: string;
  probability: number; // 0-1
  estimatedPeakDate: string;
  projectedCases: number;
  riskFactors: string[];
  heatmapPoints: { lat: number; lng: number; intensity: number }[];
  historicalData?: { date: string; cases: number }[];
}

export interface Resource {
  id: string;
  name: string;
  total: number;
  available: number;
  predictedDemand: number;
  predictedTrend: 'increasing' | 'stable' | 'decreasing';
  status: 'critical' | 'warning' | 'stable';
}

export interface Recommendation {
  id: string;
  type: 'vaccination' | 'travel' | 'testing' | 'resource';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
}

export interface Alert {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: string;
  regionId: string;
}
