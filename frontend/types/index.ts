export interface Parcel {
  id: string;
  name: string;
  area: number;
  zoneId: string;
  coordinates?: { lat: number; lng: number }[];
}

export interface Zone {
  id: string;
  name: string;
  parcelIds: string[];
}

export interface Tree {
  id: string;
  parcelId: string;
  zoneId: string;
  species: string;
  plantingDate: string;
  healthStatus: "healthy" | "at-risk" | "critical";
  growthStage: string;
}

export interface Pipeline {
  id: string;
  name: string;
  status: "active" | "inactive" | "maintenance";
  flowMeterId?: string;
}

export interface Asset {
  id: string;
  type: "pump" | "sensor" | "tank";
  name: string;
  status: string;
  location?: string;
}

export interface SoilTest {
  id: string;
  zoneId: string;
  date: string;
  pH: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicCarbon: number;
}

export interface WaterUsage {
  zoneId: string;
  date: string;
  volume: number;
  pipelineId?: string;
}

export interface FertilizerLog {
  id: string;
  treeId?: string;
  zoneId?: string;
  product: string;
  quantity: number;
  date: string;
}

export interface FertilizerInventory {
  product: string;
  quantity: number;
  unit: string;
}

export interface PestReport {
  id: string;
  treeId?: string;
  zoneId?: string;
  pestType: string;
  date: string;
  status: "open" | "treated" | "resolved";
}

export interface ClimateReading {
  date: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: "info" | "warning" | "critical";
  date: string;
  module?: string;
}
