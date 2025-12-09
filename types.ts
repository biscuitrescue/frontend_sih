
export enum UserRole {
  FARMER = 'FARMER',
  FPO = 'FPO',
  PROCESSOR = 'PROCESSOR',
  RETAILER = 'RETAILER',
  GOVERNMENT = 'GOVERNMENT',
  NONE = 'NONE'
}

export interface CropData {
  name: string;
  season: string;
  sowingMonth: string;
  msp: number;
  marketPrice: number;
  demandLevel: 'High' | 'Medium' | 'Low';
  supplyLevel: 'High' | 'Medium' | 'Low';
}

export interface Scheme {
  name: string;
  benefit: string;
  eligibility: string;
}

export interface AdvisoryPlan {
  cropName: string;
  localName: string;
  suitabilityReason: string;
  duration: string;
  roi: string;
  economics: {
    netProfit: number;
    revenue: number;
    cost: number;
    comparisonText: string;
  };
  marketOutlook: {
    demand: 'High' | 'Medium' | 'Low';
    supply: 'High' | 'Medium' | 'Low';
    msp: number;
    marketPrice: number;
    strategy: string;
  };
  timeline: { day: string; task: string }[];
  shoppingList: string[];
  subsidies: { name: string; details: string }[];
}

export interface Warehouse {
  id: string;
  name: string;
  location: { lat: number; lng: number }; // Real GPS coordinates
  capacity: number;
  utilization: number;
  cropType: string[];
  lastUpdated?: string;
}

export interface Farm {
  id: string;
  farmerName: string;
  location: { lat: number; lng: number };
  crop: string;
  harvestReady: boolean;
  quantity: number; // in tonnes
}

export interface ConnectedFarmer {
  id: string;
  name: string;
  location: string;
  district: string;
  cropType: string;
  acreage: number;
  production: number; // quintals
  revenue: number;
  profit: number;
  engagementScore: number;
  lastActivity: string;
  status: 'active' | 'inactive';
  totalTransactions: number;
  totalValue: number;
  coordinates?: { lat: number; lng: number }; // Optional GPS coordinates for distance calculation
}

export interface FPOFinance {
  totalFunds: number;
  availableFunds: number;
  committedFunds: number;
  pendingPayments: number;
  revenue: number;
  expenses: number;
  profit: number;
  transactions: {
    date: string;
    type: 'income' | 'expense';
    amount: number;
    description: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  isVoice?: boolean;
}

export interface SoilHealthCard {
  landType: 'upland' | 'lowland' | 'midland';
  // Chemical parameters
  nitrogen: number; // N (kg/ha)
  phosphorus: number; // P (kg/ha)
  potassium: number; // K (kg/ha)
  organicCarbon: number; // OC (%)
  electricalConductivity: number; // EC (dS/m)
  pH: number; // pH value
  // Micronutrients
  boron: number; // Boron (ppm)
  sulphur: number; // Sulphur (ppm)
}

export interface PricePrediction {
  cropName: string;
  currentPrice: number;
  predictedPrice: number; // Predicted price at harvest time
  confidence: number; // 0-100
  trend: 'increasing' | 'decreasing' | 'stable';
  factors: string[];
  predictionDate: string;
  harvestDate: string;
  timeSeriesData?: PriceTimeSeriesPoint[]; // For chart visualization
}

export interface PriceTimeSeriesPoint {
  date: string; // ISO date string
  msp: number;
  predictedPrice: number;
  label: string; // e.g., "Current", "1 Month", "Harvest"
}

export interface InvestmentBreakdown {
  seeds: number;
  fertilizers: number;
  pesticides: number;
  labor: number;
  irrigation: number;
  machinery: number;
  other: number;
  total: number;
}

export interface ExpectedReturns {
  totalInvestment: number;
  expectedYield: number; // in quintals
  expectedPrice: number; // per quintal
  totalRevenue: number;
  netProfit: number;
  roi: number; // percentage
  breakEvenPrice: number; // minimum price needed
}

export interface SellingRecommendation {
  location: string;
  recommendedPrice: number;
  reason: string;
  demandLevel: 'High' | 'Medium' | 'Low';
  supplyLevel: 'High' | 'Medium' | 'Low';
  distance: number; // in km
  contactInfo?: string;
}

export interface FarmerListing {
  id: string;
  farmerId: string;
  farmerName: string;
  cropName: string;
  quantity: number; // in quintals
  minimumPrice: number; // per quintal
  quality: 'Organic' | 'Chemical Based';
  location: string;
  expectedHarvestDate: string;
  status: 'active' | 'sold' | 'closed';
  createdAt: string;
  bids: Bid[];
}

export interface Bid {
  id: string;
  fpoId: string;
  fpoName: string;
  bidPrice: number; // per quintal
  quantity: number; // quintals they want to buy
  message?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface EntityPerformance {
  id: string;
  name: string;
  type: 'farmer' | 'fpo' | 'processor';
  location: string;
  district: string;
  // Performance metrics
  oilseedAcreage: number; // acres
  production: number; // quintals
  revenue: number; // rupees
  profit: number; // rupees
  engagementScore: number; // 0-100 based on platform usage
  lastActivity: string; // ISO date
  // NMEO-OP alignment
  schemeUtilization: number; // percentage of eligible schemes used
  mspCompliance: number; // percentage of produce sold at/above MSP
  // Status
  status: 'on-track' | 'at-risk' | 'lagging' | 'excellent';
  supportNeeded: string[];
  recommendations: string[];
}

export interface GovernmentStats {
  totalFarmers: number;
  activeFarmers: number;
  totalFPOs: number;
  activeFPOs: number;
  totalProcessors: number;
  activeProcessors: number;
  totalOilseedAcreage: number;
  totalProduction: number; // quintals
  totalRevenue: number;
  averageProfitPerAcre: number;
  nmeoCompliance: number; // percentage
  laggingEntities: EntityPerformance[];
  districtWiseStats: {
    district: string;
    farmers: number;
    fpos: number;
    processors: number;
    production: number;
    status: 'on-track' | 'at-risk' | 'lagging';
  }[];
}

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  type: 'truck' | 'tractor' | 'tempo';
  brand?: string; // Vehicle brand (e.g., "Tata", "Mahindra", "Ashok Leyland")
  capacity: number; // in quintals
  currentLocation: { lat: number; lng: number };
  status: 'available' | 'in-transit' | 'loading' | 'maintenance';
  driverName?: string;
  driverPhone?: string;
  currentLoad?: number; // in quintals
  assignedRoute?: string;
  lastUpdated: string;
}

export interface LogisticsAssignment {
  id: string;
  vehicleId: string;
  vehicleNumber: string;
  quantity: number; // in quintals
  source: {
    type: 'farm' | 'warehouse';
    id: string;
    name: string;
    location: { lat: number; lng: number };
  };
  destination: {
    type: 'warehouse' | 'processor' | 'market';
    id: string;
    name: string;
    location: { lat: number; lng: number };
  };
  cropType: string;
  status: 'pending' | 'assigned' | 'in-transit' | 'completed' | 'cancelled';
  assignedDate: string;
  estimatedArrival?: string;
  actualArrival?: string;
  priority: 'high' | 'medium' | 'low';
}
