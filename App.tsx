
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Droplet, 
  Truck, 
  Package, 
  DollarSign, 
  Users, 
  Settings, 
  Bell, 
  Search, 
  Menu,
  ChevronDown,
  Filter,
  Plus,
  FileText,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  MapPin,
  Wrench,
  Navigation,
  Clock,
  X,
  Gauge,
  Calendar,
  Edit3,
  Activity,
  User as UserIcon,
  Save,
  Trash2,
  MoreHorizontal,
  ClipboardList,
  Loader2,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  Map,
  Fuel,
  Upload,
  Camera,
  FileSpreadsheet,
  Eye,
  CreditCard,
  Building,
  Shield,
  Smartphone,
  Mail,
  Lock,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { ChatWidget } from './components/ChatWidget';
import { Well, Vehicle, InventoryBatch, Transaction, User, Trip, MaintenanceLog, StorageTank, Staff, Report, SystemSettings, FuelTransaction } from './types';
import { jsPDF } from "jspdf";
import { 
  WellsDashboard, 
  FleetDashboard, 
  InventoryDashboard, 
  FinanceDashboard, 
  HRDashboard, 
  SuperAdminDashboard 
} from './components/ModuleDashboards';
import { OperatorDashboard } from './components/OperatorDashboard';

// --- MOCK DATA ---

// Defined specifically for the Login Request
const MOCK_USERS = [
  { 
    username: 'admin', 
    password: 'admin123', 
    user: { id: 'U-001', name: 'Abdi Hassan', email: 'admin@waayeel.com', role: 'Super Admin', avatar: 'AH', allowedModules: ['dashboard', 'wells', 'fleet', 'inventory', 'finance', 'hr', 'reports', 'settings'] }
  },
  { 
    username: 'wells', 
    password: 'wells123', 
    user: { id: 'U-002', name: 'Farah Gedi', email: 'wells@waayeel.com', role: 'Wells Manager', avatar: 'FG', allowedModules: ['dashboard', 'wells', 'reports', 'settings'] }
  },
  { 
    username: 'fleet', 
    password: 'fleet123', 
    user: { id: 'U-003', name: 'Marian Ali', email: 'fleet@waayeel.com', role: 'Fleet Manager', avatar: 'MA', allowedModules: ['dashboard', 'fleet', 'reports', 'settings'] }
  },
  { 
    username: 'inventory', 
    password: 'inv123', 
    user: { id: 'U-004', name: 'Yasin Omar', email: 'inventory@waayeel.com', role: 'Inventory Manager', avatar: 'YO', allowedModules: ['dashboard', 'inventory', 'reports', 'settings'] }
  },
  { 
    username: 'finance', 
    password: 'fin123', 
    user: { id: 'U-005', name: 'Khadra Nur', email: 'finance@waayeel.com', role: 'Finance', avatar: 'KN', allowedModules: ['dashboard', 'finance', 'reports', 'settings'] }
  },
  { 
    username: 'hr', 
    password: 'hr123', 
    user: { id: 'U-006', name: 'Hassan Jibril', email: 'hr@waayeel.com', role: 'HR Manager', avatar: 'HJ', allowedModules: ['dashboard', 'hr', 'reports', 'settings'] }
  },
  {
    username: 'operator',
    password: 'op123',
    user: { id: 'U-007', name: 'Omar Dube', email: 'operator@waayeel.com', role: 'Operator', avatar: 'OD', allowedModules: ['dashboard', 'reports'] }
  }
];

const MOCK_SETTINGS: SystemSettings = {
  general: {
    companyName: 'Waayeel Fuel Company',
    address: 'KM4 Mogadishu, Somalia',
    contactEmail: 'info@waayeel.com',
    currency: 'USD',
    timezone: 'EAT (UTC+3)'
  },
  hr: {
    departments: 'Operations, Finance, Logistics, HR, Engineering, Sales',
    defaultProbationPeriodMonths: 3
  },
  fleet: {
    vehicleTypes: 'Tanker, Rig Truck, Pickup, SUV, Van',
    maintenanceIntervalKm: 5000,
    speedLimitAlert: 80
  },
  finance: {
    taxRatePercentage: 5,
    fiscalYearStart: 'January'
  },
  notifications: {
    emailAlerts: true,
    smsAlerts: true,
    maintenanceReminders: true
  },
  lastUpdated: '2024-01-10 14:30'
};

const MOCK_WELLS: Well[] = [
  { id: 'W-001', name: 'Ceel-Bardaale #1', location: 'Nugaal Block', status: 'Active', dailyCapacity: 1200, currentOutput: 1150, lastInspection: '2023-12-10', nextInspectionDate: '2024-03-10' },
  { id: 'W-002', name: 'Ceel-Gaalkacyo #4', location: 'Mudug Zone', status: 'Maintenance', dailyCapacity: 800, currentOutput: 0, lastInspection: '2023-12-28', nextInspectionDate: '2024-01-15' },
  { id: 'W-003', name: 'Ceel-Dharoor #2', location: 'Bari Region', status: 'Active', dailyCapacity: 1500, currentOutput: 1480, lastInspection: '2023-11-15', nextInspectionDate: '2024-02-15' },
  { id: 'W-004', name: 'Ceel-Xarfo #1', location: 'Nugaal Block', status: 'Inactive', dailyCapacity: 1000, currentOutput: 0, lastInspection: '2023-06-20', nextInspectionDate: '2023-12-20' },
];

const MOCK_FLEET: Vehicle[] = [
  { id: 'V-101', plate: 'PL 4032', brand: 'Volvo', model: 'FMX', type: 'Tanker', capacityLiters: 20000, status: 'In-Transit', location: 'On Route', driverName: 'Farah Ali', currentOdometer: 124000, fuelLevel: 65, branchId: 'BR-01', gpsTrackerId: 'GPS-001' },
  { id: 'V-102', plate: 'PL 1190', brand: 'Mercedes', model: 'Actros', type: 'Rig Truck', capacityLiters: 0, status: 'Available', location: 'Depot A', driverName: 'Mohamed Nur', currentOdometer: 89000, fuelLevel: 90, branchId: 'BR-01', gpsTrackerId: 'GPS-002' },
  { id: 'V-103', plate: 'PL 5521', brand: 'Toyota', model: 'Hilux', type: 'Pickup', capacityLiters: 0, status: 'Maintenance', location: 'Main Workshop', currentOdometer: 210000, fuelLevel: 40, branchId: 'BR-02', gpsTrackerId: 'GPS-003' },
  { id: 'V-104', plate: 'PL 3388', brand: 'Scania', model: 'R500', type: 'Tanker', capacityLiters: 25000, status: 'Available', location: 'Bosaso Port', driverName: 'Yasin Omar', currentOdometer: 45000, fuelLevel: 100, branchId: 'BR-03', gpsTrackerId: 'GPS-004' },
  { id: 'V-105', plate: 'PL 9922', brand: 'Isuzu', model: 'NQR', type: 'Rig Truck', capacityLiters: 5000, status: 'In-Transit', location: 'On Route', driverName: 'Hassan Geedi', currentOdometer: 156000, fuelLevel: 20, branchId: 'BR-01', gpsTrackerId: 'GPS-005' },
];

const MOCK_TRIPS: Record<string, Trip> = {
  'V-101': {
    id: 'TR-5001',
    vehicleId: 'V-101',
    driverId: 'D-202',
    routeStart: 'Garowe Depot',
    routeEnd: 'Bosaso Port',
    departureTime: '2024-01-10T08:00:00',
    eta: '2024-01-10T16:30:00',
    cargoType: 'Diesel',
    loadedQuantity: 20000,
    progress: 65
  },
  'V-105': {
    id: 'TR-5002',
    vehicleId: 'V-105',
    driverId: 'D-205',
    routeStart: 'Well #4',
    routeEnd: 'Refinery A',
    departureTime: '2024-01-10T09:30:00',
    eta: '2024-01-10T14:00:00',
    cargoType: 'Crude Oil',
    loadedQuantity: 5000,
    progress: 80
  }
};

const MOCK_BATCHES: InventoryBatch[] = [
  { id: 'B-2024-001', batchNumber: 'DSL-998', fuelType: 'Diesel', quantityLiters: 45000, storageLocation: 'Main Tank A', entryDate: '2024-01-02', supplier: 'Global Oil Co', status: 'Released', receivedBy: 'Ahmed Yasin' },
  { id: 'B-2024-002', batchNumber: 'PTR-112', fuelType: 'Petrol', quantityLiters: 12000, storageLocation: 'Sub Tank 3', entryDate: '2024-01-03', supplier: 'Regional Supply Ltd', status: 'Quality Check', receivedBy: 'Farah Abdi' },
  { id: 'B-2024-003', batchNumber: 'JET-005', fuelType: 'Jet A1', quantityLiters: 8500, storageLocation: 'Aviation Tank 1', entryDate: '2024-01-05', supplier: 'Aviation Fuels Inc', status: 'Received', receivedBy: 'Khadra Ali' },
];

const MOCK_TANKS: StorageTank[] = [
  { id: 'T-001', name: 'Main Tank A', fuelType: 'Diesel', capacityLiters: 100000, currentLevel: 75000, location: 'Garowe HQ', status: 'Operational' },
  { id: 'T-002', name: 'Sub Tank 3', fuelType: 'Petrol', capacityLiters: 50000, currentLevel: 12000, location: 'Garowe HQ', status: 'Operational' },
  { id: 'T-003', name: 'Aviation Tank 1', fuelType: 'Jet A1', capacityLiters: 20000, currentLevel: 8500, location: 'Bosaso Airport', status: 'Operational' },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'T-9901', description: 'Bulk Sale - Hormuud Telecom', type: 'Income', amount: 15000, currency: 'USD', date: '2024-01-05', status: 'Approved' },
  { id: 'T-9902', description: 'Spare Parts - Filter Kits', type: 'Expense', amount: 1200, currency: 'USD', date: '2024-01-04', status: 'Pending' },
  { id: 'T-9903', description: 'Staff Payroll - Dec 2023', type: 'Expense', amount: 45000, currency: 'USD', date: '2023-12-31', status: 'Approved' },
];

const MOCK_STAFF: Staff[] = [
  { id: 'S-001', fullName: 'Farah Ali', employeeId: 'EMP-101', department: 'Logistics', monthlySalary: 1200, assignedVehicleId: 'V-101', status: 'Active', profilePhoto: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=150&h=150&fit=crop', joiningDate: '2022-03-15' },
  { id: 'S-002', fullName: 'Amina Warsame', employeeId: 'EMP-102', department: 'Finance', monthlySalary: 1500, status: 'Active', profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop', joiningDate: '2021-06-01' },
  { id: 'S-003', fullName: 'Mohamed Nur', employeeId: 'EMP-103', department: 'Operations', monthlySalary: 1100, assignedVehicleId: 'V-102', status: 'Active', joiningDate: '2023-01-10' },
  { id: 'S-004', fullName: 'Hassan Geedi', employeeId: 'EMP-104', department: 'Logistics', monthlySalary: 1250, assignedVehicleId: 'V-105', status: 'Inactive', profilePhoto: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop', joiningDate: '2020-11-20' },
];

const MOCK_REPORTS: Report[] = [
  { id: 'R-001', reportName: 'Monthly Fleet Maintenance', module: 'Fleet', type: 'Summary', dateGenerated: '2024-01-01', generatedBy: 'Abdi Hassan', format: 'PDF', status: 'Ready' },
  { id: 'R-002', reportName: 'Q4 Financial Overview', module: 'Finance', type: 'Detailed', dateGenerated: '2024-01-05', generatedBy: 'Amina Warsame', format: 'CSV', status: 'Ready' },
  { id: 'R-003', reportName: 'Stock Level Alert Log', module: 'Inventory', type: 'Custom', dateGenerated: '2024-01-10', generatedBy: 'Abdi Hassan', format: 'PDF', status: 'Ready' },
];

const MOCK_FUEL_TRANSACTIONS: FuelTransaction[] = [
  { id: 'FT-1', operatorId: 'U-007', operatorName: 'Omar Dube', customerName: 'Local Transport Co', vehicleId: 'PL 8812', fuelType: 'Diesel', amount: 50, cost: 75, date: '2024-01-12T10:00:00', status: 'APPROVED' },
  { id: 'FT-2', operatorId: 'U-007', operatorName: 'Omar Dube', customerName: 'Private Citizen', vehicleId: 'PL 1102', fuelType: 'Petrol', amount: 20, cost: 32, date: '2024-01-12T11:30:00', status: 'PENDING' }
];

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Active': 'bg-green-100 text-green-700',
    'Available': 'bg-green-100 text-green-700',
    'Approved': 'bg-green-100 text-green-700',
    'Released': 'bg-green-100 text-green-700',
    'Operational': 'bg-green-100 text-green-700',
    'Ready': 'bg-green-100 text-green-700',
    'Received': 'bg-blue-100 text-blue-700',
    'In-Transit': 'bg-blue-100 text-blue-700',
    'Maintenance': 'bg-red-100 text-red-700',
    'Rejected': 'bg-red-100 text-red-700',
    'Pending': 'bg-orange-100 text-orange-700',
    'Quality Check': 'bg-yellow-100 text-yellow-700',
    'Inactive': 'bg-red-100 text-red-700',
    'Quarantined': 'bg-orange-100 text-orange-700',
    'Generating': 'bg-blue-50 text-blue-600 animate-pulse',
    'Processing': 'bg-blue-50 text-blue-600 animate-pulse',
  };
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border border-transparent whitespace-nowrap ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
};

// --- SETTINGS MODULE COMPONENTS ---
const SettingsModal = ({ 
  isOpen, 
  onClose, 
  category, 
  currentSettings, 
  onSave 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  category: string, 
  currentSettings: any, 
  onSave: (cat: string, data: any) => void 
}) => {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (isOpen) {
      setFormData({ ...currentSettings });
    }
  }, [isOpen, currentSettings]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(category, formData);
  };

  const renderFormFields = () => {
    return (
       <div className="space-y-4">
         <p className="text-sm text-gray-500">Edit settings for {category}...</p>
         {Object.keys(formData).map(key => (
           <div key={key}>
             <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
             <input 
                type={typeof formData[key] === 'number' ? 'number' : 'text'}
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData[key]}
                onChange={e => setFormData({...formData, [key]: typeof formData[key] === 'number' ? Number(e.target.value) : e.target.value})}
             />
           </div>
         ))}
       </div>
    )
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl flex flex-col max-h-[80vh]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-bold text-gray-900 capitalize">Edit {category} Settings</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          <form id="settings-form" onSubmit={handleSubmit}>
            {renderFormFields()}
          </form>
        </div>
        <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
          <button type="button" onClick={onClose} className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg">Cancel</button>
          <button type="submit" form="settings-form" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const SettingsModule = ({ settings, onUpdate }: { settings: SystemSettings, onUpdate: (newSettings: SystemSettings) => void }) => {
  const [editingCategory, setEditingCategory] = useState<string | null>(null);

  const handleSave = (category: string, data: any) => {
    const updatedSettings = {
      ...settings,
      [category]: data,
      lastUpdated: new Date().toLocaleString()
    };
    onUpdate(updatedSettings);
    setEditingCategory(null);
  };

  const categories = [
    { id: 'general', name: 'General Settings', icon: Building, desc: 'Company profile, currency, timezone.' },
    { id: 'hr', name: 'HR & Staff', icon: Users, desc: 'Departments, job roles, ID templates.' },
    { id: 'fleet', name: 'Fleet Logistics', icon: Truck, desc: 'Vehicle types, maintenance rules.' },
    { id: 'finance', name: 'Finance', icon: DollarSign, desc: 'Tax rates, fiscal year config.' },
    { id: 'notifications', name: 'Notifications', icon: Bell, desc: 'Email & SMS alert preferences.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Settings</h2>
          <p className="text-sm text-gray-500">Configure global application parameters.</p>
        </div>
        <div className="text-xs text-gray-400">
           Last Updated: {settings.lastUpdated}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
           <div key={cat.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                 <cat.icon size={24} />
               </div>
               <button 
                 onClick={() => setEditingCategory(cat.id)}
                 className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors"
               >
                 <Edit3 size={18} />
               </button>
             </div>
             <h3 className="text-lg font-bold text-gray-900 mb-1">{cat.name}</h3>
             <p className="text-sm text-gray-500 mb-4">{cat.desc}</p>
           </div>
        ))}
      </div>

      {editingCategory && (
        <SettingsModal 
          isOpen={true} 
          onClose={() => setEditingCategory(null)} 
          category={editingCategory} 
          currentSettings={(settings as any)[editingCategory]} 
          onSave={handleSave} 
        />
      )}
    </div>
  );
};

// --- REPORTS MODULE COMPONENTS ---
const GenerateReportModal = ({ onClose, onGenerate, currentUser }: { onClose: () => void, onGenerate: (r: Report) => void, currentUser: User }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newReport: Report = {
            id: `R-${Date.now()}`,
            reportName: `New Report`,
            module: 'Fleet',
            type: 'Summary',
            format: 'PDF',
            dateGenerated: new Date().toISOString().split('T')[0],
            generatedBy: currentUser.name,
            status: 'Ready'
        };
        onGenerate(newReport);
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-lg text-gray-900">Generate New Report</h3>
                  <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Module</label>
                      <select className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                        <option>Fleet Logistics</option>
                        <option>Finance</option>
                        <option>Wells & Production</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                      <select className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                        <option>Summary Overview</option>
                        <option>Detailed Transaction Log</option>
                        <option>Audit Trail</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <FileText size={16}/> Generate Report
                    </button>
                </form>
            </div>
        </div>
    )
};

const ReportsModule = ({ currentUser }: { currentUser: User }) => {
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Reports Center</h2>
           <p className="text-sm text-gray-500">Generate, download and manage system reports.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2 shadow-sm transition-all hover:shadow-md">
            <Plus size={16} /> New Report
        </button>
      </div>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
           <thead className="bg-gray-50">
             <tr>
               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Module</th>
               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
               <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-200 bg-white">
             {reports.map(r => (
               <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                 <td className="px-6 py-4 whitespace-nowrap">
                   <div className="flex items-center">
                     <div className="flex-shrink-0 h-8 w-8 bg-red-100 text-red-600 rounded flex items-center justify-center mr-3">
                       <FileText size={16} />
                     </div>
                     <span className="font-medium text-gray-900 text-sm">{r.reportName}</span>
                   </div>
                 </td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.module}</td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{r.dateGenerated}</td>
                 <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={r.status}/></td>
                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                   <button className="text-indigo-600 hover:text-indigo-900 flex items-center gap-1 ml-auto">
                     <Download size={14} /> Download
                   </button>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
      {isModalOpen && <GenerateReportModal onClose={() => setIsModalOpen(false)} onGenerate={(r) => { setReports([r, ...reports]); setIsModalOpen(false); }} currentUser={currentUser} />}
    </div>
  );
};


// Simple placeholders for the CRUD Modules to ensure the file is complete
const WellsModule = () => <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">Detailed Wells Management Grid (CRUD) goes here.</div>;
const FleetModule = () => <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">Detailed Fleet Management Grid (CRUD) goes here.</div>;
const InventoryModule = ({ currentUser }: any) => <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">Detailed Inventory Management Grid (CRUD) goes here.</div>;
const FinanceModule = () => <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">Detailed Finance Management Grid (CRUD) goes here.</div>;
const StaffModule = () => <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">Detailed HR Management Grid (CRUD) goes here.</div>;

const LoginScreen = ({ onLogin }: { onLogin: (u: User) => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const match = MOCK_USERS.find(
        (u) => u.username === username && u.password === password
      );

      if (match) {
        onLogin(match.user as User);
      } else {
        setError('Invalid credentials. Please try again.');
        setLoading(false);
      }
    }, 800);
  };

  const handleDemoFill = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        <div className="md:w-1/2 bg-indigo-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm"><Droplet size={32} /></div>
              <h1 className="text-2xl font-bold tracking-wide">WAAYEEL ERP</h1>
            </div>
            <h2 className="text-4xl font-bold mb-4 leading-tight">Manage Your Fuel Operations Efficiently.</h2>
          </div>
        </div>

        <div className="md:w-1/2 p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Welcome Back</h3>
            <p className="text-gray-500">Please sign in to your account.</p>
          </div>
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3 text-red-700 text-sm">
              <AlertTriangle size={18} />{error}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Enter your username" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
              {loading ? <Loader2 size={20} className="animate-spin" /> : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100">
             <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">Demo Credentials</p>
             <div className="grid grid-cols-2 gap-2">
                {MOCK_USERS.map((u) => (
                  <button key={u.username} onClick={() => handleDemoFill(u.username, u.password)} className="text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-xs text-gray-600 flex items-center justify-between group border border-transparent hover:border-gray-200">
                    <span className="font-medium">{u.user.role}</span>
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Layout
function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeModule, setActiveModule] = useState<'dashboard' | 'wells' | 'fleet' | 'inventory' | 'finance' | 'hr' | 'reports' | 'settings'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(MOCK_SETTINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // State
  const [wells, setWells] = useState<Well[]>(MOCK_WELLS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_FLEET);
  const [batches, setBatches] = useState<InventoryBatch[]>(MOCK_BATCHES);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [staffList, setStaffList] = useState<Staff[]>(MOCK_STAFF);
  const [tanks, setTanks] = useState<StorageTank[]>(MOCK_TANKS);
  const [fuelTransactions, setFuelTransactions] = useState<FuelTransaction[]>(MOCK_FUEL_TRANSACTIONS);

  // Helper for fuel stocks calculated from tanks
  const fuelStocks = useMemo(() => {
    return tanks.map(t => ({
      type: t.fuelType,
      currentLevel: t.currentLevel,
      capacity: t.capacityLiters,
      unit: 'L',
      status: (t.currentLevel / t.capacityLiters) < 0.2 ? 'LOW' : 'OK'
    } as any));
  }, [tanks]);

  const handleSettingsUpdate = (newSettings: SystemSettings) => {
    setSystemSettings(newSettings);
    setToastMessage("System settings updated successfully!");
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setActiveModule('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleDispense = (newTx: any) => {
     const txWithId = {
       ...newTx,
       id: `FT-${Date.now()}`,
       date: new Date().toISOString(),
       status: 'PENDING'
     };
     setFuelTransactions([txWithId, ...fuelTransactions]);
     setToastMessage("Fuel dispensed successfully! Transaction pending approval.");
     setTimeout(() => setToastMessage(null), 3000);
  };
  
  const handleFinanceAction = (id: string, action: 'approve' | 'reject') => {
      setTransactions(transactions.map(t => 
          t.id === id ? { ...t, status: action === 'approve' ? 'Approved' : 'Rejected' } : t
      ));
      setToastMessage(`Transaction ${action}d successfully.`);
      setTimeout(() => setToastMessage(null), 3000);
  }

  const renderContent = () => {
    if (!user) return null;

    if (activeModule !== 'dashboard' && activeModule !== 'reports' && activeModule !== 'settings') {
      if (user.allowedModules && !user.allowedModules.includes(activeModule)) {
         return (
           <div className="flex flex-col items-center justify-center h-[60vh] text-center">
             <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4"><Lock size={32} /></div>
             <h2 className="text-xl font-bold text-gray-900 mb-2">Access Denied</h2>
             <p className="text-gray-500 max-w-md">You do not have permission to access {activeModule}.</p>
             <button onClick={() => setActiveModule('dashboard')} className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg">Return to Dashboard</button>
           </div>
         );
      }
    }

    // --- DASHBOARD ROUTING LOGIC ---
    if (activeModule === 'dashboard') {
      switch(user.role) {
        case 'Operator':
          return <OperatorDashboard currentUser={user} transactions={fuelTransactions} stocks={fuelStocks} onDispense={handleDispense} />;
        case 'Wells Manager':
          return <WellsDashboard wells={wells} />;
        case 'Fleet Manager':
          return <FleetDashboard vehicles={vehicles} trips={MOCK_TRIPS} />;
        case 'Inventory Manager':
          return <InventoryDashboard batches={batches} tanks={tanks} />;
        case 'Finance':
          return <FinanceDashboard transactions={transactions} onAction={handleFinanceAction} />;
        case 'HR Manager':
          return <HRDashboard staffList={staffList} />;
        case 'Super Admin':
        default:
          return <SuperAdminDashboard wells={wells} vehicles={vehicles} batches={batches} transactions={transactions} staffList={staffList} />;
      }
    }

    switch (activeModule) {
      case 'wells': return <WellsModule />;
      case 'fleet': return <FleetModule />;
      case 'inventory': return <InventoryModule currentUser={user} />;
      case 'finance': return <FinanceModule />;
      case 'hr': return <StaffModule />;
      case 'reports': return <ReportsModule currentUser={user} />;
      case 'settings': return <SettingsModule settings={systemSettings} onUpdate={handleSettingsUpdate} />;
      default: return <SuperAdminDashboard wells={wells} vehicles={vehicles} batches={batches} transactions={transactions} staffList={staffList} />;
    }
  };

  const NavItem = ({ id, label, icon: Icon }: { id: typeof activeModule, label: string, icon: any }) => {
    if (!user) return null;
    const isPublicModule = ['dashboard', 'reports', 'settings'].includes(id);
    const hasPermission = user.allowedModules?.includes(id);
    if (!isPublicModule && !hasPermission) return null;

    return (
      <button 
        onClick={() => setActiveModule(id)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
          activeModule === id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
        }`}
      >
        <Icon size={20} />
        {isSidebarOpen && <span className="font-medium">{label}</span>}
      </button>
    );
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <aside className={`bg-[#111827] text-white transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-64' : 'w-20'} fixed h-full z-30`}>
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-indigo-600 p-1.5 rounded text-white shrink-0"><Droplet size={20} fill="currentColor" /></div>
            {isSidebarOpen && <span className="font-bold text-lg tracking-wide whitespace-nowrap">WAAYEEL ERP</span>}
          </div>
        </div>

        <div className="flex-1 py-6 px-3 space-y-2 overflow-y-auto scrollbar-hide">
          <NavItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
          <NavItem id="wells" label="Wells & Production" icon={Activity} />
          <NavItem id="fleet" label="Fleet Logistics" icon={Truck} />
          <NavItem id="inventory" label="Inventory" icon={Package} />
          <NavItem id="finance" label="Finance" icon={DollarSign} />
          <NavItem id="hr" label="HR & Staff" icon={Users} />
          <NavItem id="reports" label="Reports Center" icon={FileText} />
          <div className="my-4 border-t border-gray-800"></div>
          <NavItem id="settings" label="Settings" icon={Settings} />
        </div>

        <div className="p-4 border-t border-gray-800">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center'} mb-3`}>
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center font-bold text-gray-300">{user.avatar}</div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.role}</p>
              </div>
            )}
          </div>
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-300 transition-colors">
            <LogOut size={14} /> {isSidebarOpen && 'Sign Out'}
          </button>
        </div>
      </aside>

      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-20 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Menu size={20} /></button>
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-64">
              <Search size={18} className="text-gray-400" />
              <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm text-gray-700 w-full placeholder-gray-400" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm font-medium text-gray-700 hidden sm:block">Waayeel HQ</span>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {toastMessage && (
            <div className="fixed top-20 right-6 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
              <CheckCircle size={20} />
              <div><p className="font-medium">Success</p><p className="text-sm opacity-90">{toastMessage}</p></div>
            </div>
          )}
          {renderContent()}
        </main>
      </div>
      <ChatWidget />
    </div>
  );
}

export default App;
