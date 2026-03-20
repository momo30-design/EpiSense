import { Region, Resource, Alert } from '../types';

export const mockRegions: Region[] = [
  {
    id: 'reg-1',
    name: 'North Metropolitan',
    riskScore: 78,
    trend: 'increasing',
    pathogens: [
      { name: 'Influenza A', cases: 1250, growthRate: 1.2, transmissionMode: 'airborne', incubationPeriod: 2 },
      { name: 'SARS-CoV-2', cases: 450, growthRate: 0.9, transmissionMode: 'airborne', incubationPeriod: 5 }
    ],
    environmental: {
      temperature: 18,
      rainfall: 45,
      humidity: 65,
      populationDensity: 4500,
      travelVolume: 85
    },
    coordinates: [-37.8136, 144.9631]
  },
  {
    id: 'reg-2',
    name: 'East Coastal District',
    riskScore: 42,
    trend: 'stable',
    pathogens: [
      { name: 'Influenza A', cases: 320, growthRate: 1.0, transmissionMode: 'airborne', incubationPeriod: 2 },
      { name: 'Dengue', cases: 15, growthRate: 1.1, transmissionMode: 'vector', incubationPeriod: 7 }
    ],
    environmental: {
      temperature: 28,
      rainfall: 120,
      humidity: 85,
      populationDensity: 2800,
      travelVolume: 65
    },
    coordinates: [-33.8688, 151.2093]
  },
  {
    id: 'reg-3',
    name: 'Western Hub',
    riskScore: 15,
    trend: 'decreasing',
    pathogens: [
      { name: 'SARS-CoV-2', cases: 80, growthRate: 0.7, transmissionMode: 'airborne', incubationPeriod: 5 }
    ],
    environmental: {
      temperature: 22,
      rainfall: 10,
      humidity: 40,
      populationDensity: 1200,
      travelVolume: 45
    },
    coordinates: [-31.9505, 115.8605]
  }
];

export const mockResources: Resource[] = [
  { id: 'res-1', name: 'ICU Beds', total: 500, available: 42, predictedDemand: 480, predictedTrend: 'increasing', status: 'critical' },
  { id: 'res-2', name: 'Ventilators', total: 200, available: 85, predictedDemand: 150, predictedTrend: 'stable', status: 'warning' },
  { id: 'res-3', name: 'PPE Kits (k)', total: 50, available: 12, predictedDemand: 45, predictedTrend: 'increasing', status: 'critical' },
  { id: 'res-4', name: 'Antivirals', total: 10000, available: 8500, predictedDemand: 2000, predictedTrend: 'decreasing', status: 'stable' }
];

export const mockAlerts: Alert[] = [
  {
    id: 'alt-1',
    severity: 'critical',
    message: 'Sudden spike in Influenza A cases detected in North Metropolitan.',
    timestamp: new Date().toISOString(),
    regionId: 'reg-1'
  },
  {
    id: 'alt-2',
    severity: 'warning',
    message: 'ICU bed capacity reaching 90% in East Coastal District.',
    timestamp: new Date().toISOString(),
    regionId: 'reg-2'
  }
];
