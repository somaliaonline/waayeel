
export type Role = 'Super Admin' | 'Branch Manager' | 'Operator' | 'Driver' | 'Finance' | 'HR Manager' | 'Inventory Manager' | 'Fleet Manager' | 'Wells Manager';

export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  BRANCH_MANAGER = 'Branch Manager',
  OPERATOR = 'Operator',
  DRIVER = 'Driver',
  FINANCE = 'Finance',
  HR_MANAGER = 'HR Manager',
  INVENTORY_MANAGER = 'Inventory Manager',
  FLEET_MANAGER = 'Fleet Manager',
  WELLS_MANAGER = 'Wells Manager'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  allowedModules?: string[]; // List of module IDs this user can access
}

export interface FuelStock {
  type: string;
  currentLevel: number;
  capacity: number;
  unit: string;
  status: 'OK' | 'LOW' | 'CRITICAL';
}

export interface FuelTransaction {
  id: string;
  operatorId: string;
  operatorName: string;
  customerName: string;
  vehicleId: string;
  fuelType: string;
  amount: number;
  cost: number;
  date: string; // ISO Date string
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface SystemLog {
  id: string;
  timestamp: string | number;
  user: string;
  action: string;
  details: string;
}

export interface Well {
  id: string;
  name: string;
  location: string;
  status: 'Active' | 'Maintenance' | 'Inactive'; 
  dailyCapacity: number; // Barrels
  currentOutput: number;
  lastInspection: string;
  nextInspectionDate?: string; 
}

export interface Vehicle {
  id: string;
  plate: string; // e.g., PL 4032
  brand: string;
  model: string; // e.g., Volvo FMX
  type: 'Tanker' | 'Rig Truck' | 'Pickup' | 'SUV';
  capacityLiters: number;
  status: 'Available' | 'In-Transit' | 'Maintenance';
  location: string; // Depot, Workshop, or Route
  driverName?: string;
  assignedDriverId?: string;
  branchId?: string; // Assigned Branch/Depot
  gpsTrackerId?: string;
  currentOdometer: number;
  fuelLevel?: number; // Telemetry data %
}

export interface Route {
  id: string;
  vehicleId: string;
  source: string;
  destination: string;
  progress: number;
  eta: string;
}

export interface Trip {
  id: string;
  vehicleId: string;
  driverId: string;
  routeStart: string; // Origin
  routeEnd: string; // Destination
  departureTime: string;
  eta: string;
  cargoType: string;
  loadedQuantity: number;
  progress: number; // 0-100% journey completion
}

export interface MaintenanceLog {
  id: string;
  vehicleId: string;
  issue: string; // Maintenance Type
  workshop: string;
  startDate: string;
  estimatedCompletion: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

export interface InventoryBatch {
  id: string;
  batchNumber: string;
  fuelType: 'Diesel' | 'Petrol' | 'Jet A1' | 'Heavy Fuel Oil';
  quantityLiters: number;
  storageLocation: string; // Tank Name/ID
  entryDate: string;
  supplier?: string;
  receivedBy?: string;
  status: 'Received' | 'Quality Check' | 'Released' | 'Quarantined';
  notes?: string;
}

export interface StorageTank {
  id: string;
  name: string;
  fuelType: 'Diesel' | 'Petrol' | 'Jet A1' | 'Heavy Fuel Oil';
  capacityLiters: number;
  currentLevel: number;
  location: string; // e.g. Main Depot
  status: 'Operational' | 'Maintenance';
}

export interface Transaction {
  id: string;
  description: string;
  type: 'Income' | 'Expense';
  amount: number;
  currency: 'USD' | 'SOS';
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface Staff {
  id: string;
  fullName: string;
  employeeId: string; // Unique ID e.g. EMP-001
  department: string;
  monthlySalary: number;
  assignedVehicleId?: string;
  status: 'Active' | 'Inactive';
  profilePhoto?: string; // Base64 or URL
  joiningDate?: string;
}

export interface Report {
  id: string;
  reportName: string;
  module: 'Fleet' | 'Wells' | 'Inventory' | 'Finance' | 'HR' | 'Operations';
  type: 'Summary' | 'Detailed' | 'Custom';
  dateGenerated: string;
  generatedBy: string;
  format: 'PDF' | 'CSV';
  status: 'Ready' | 'Processing';
  fileUrl?: string; // In a real app, this would be a link to S3/Blob storage
}

export interface SystemSettings {
  general: {
    companyName: string;
    address: string;
    contactEmail: string;
    currency: string;
    timezone: string;
  };
  hr: {
    departments: string; // Comma separated for mock
    defaultProbationPeriodMonths: number;
  };
  fleet: {
    vehicleTypes: string; // Comma separated
    maintenanceIntervalKm: number;
    speedLimitAlert: number;
  };
  finance: {
    taxRatePercentage: number;
    fiscalYearStart: string;
  };
  notifications: {
    emailAlerts: boolean;
    smsAlerts: boolean;
    maintenanceReminders: boolean;
  };
  lastUpdated: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}