import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { OrganizationList } from './components/OrganizationList';
import { GeographicMaster } from './components/GeographicMaster';
import { MasterDataTable } from './components/MasterDataTable';
import { SecurityAnnotations } from './components/SecurityAnnotations';
import { TestCases } from './components/TestCases';
import { APIdocs } from './components/APIdocs';
import { DepartmentDrawer } from './components/DepartmentDrawer';
import { DesignationDrawer } from './components/DesignationDrawer';
import { BusinessUnitDrawer } from './components/BusinessUnitDrawer';
import { LocationDrawer } from './components/LocationDrawer';
import { ProfitCenterDrawer } from './components/ProfitCenterDrawer';
import { CostCenterDrawer } from './components/CostCenterDrawer';
import { Toaster } from './components/ui/sonner';
import {
  Users,
  FileText,
  Landmark,
  MapPin,
} from 'lucide-react';
import {
  mockDepartments,
  mockDesignations,
  mockBusinessUnits,
  mockLocations,
  mockProfitCenters,
  mockCostCenters,
  mockUsers,
} from './lib/mockData';
import { Badge } from './components/ui/badge';
import { toast } from 'sonner@2.0.3';
import { ProfitCenter, CostCenter, Department, Designation, BusinessUnit, Location } from './types';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [profitCenters, setProfitCenters] = useState(mockProfitCenters);
  const [costCenters, setCostCenters] = useState(mockCostCenters);
  const [departments, setDepartments] = useState(mockDepartments);
  const [designations, setDesignations] = useState(mockDesignations);
  const [businessUnits, setBusinessUnits] = useState(mockBusinessUnits);
  const [locations, setLocations] = useState(mockLocations);
  
  // Edit state and drawer open states
  const [editingProfitCenter, setEditingProfitCenter] = useState<ProfitCenter | null>(null);
  const [editingCostCenter, setEditingCostCenter] = useState<CostCenter | null>(null);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);
  const [editingDesignation, setEditingDesignation] = useState<Designation | null>(null);
  const [editingBusinessUnit, setEditingBusinessUnit] = useState<BusinessUnit | null>(null);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  
  const [departmentDrawerOpen, setDepartmentDrawerOpen] = useState(false);
  const [designationDrawerOpen, setDesignationDrawerOpen] = useState(false);
  const [businessUnitDrawerOpen, setBusinessUnitDrawerOpen] = useState(false);
  const [locationDrawerOpen, setLocationDrawerOpen] = useState(false);
  const [profitCenterDrawerOpen, setProfitCenterDrawerOpen] = useState(false);
  const [costCenterDrawerOpen, setCostCenterDrawerOpen] = useState(false);

  // Edit handlers
  const handleEditProfitCenter = (item: ProfitCenter) => {
    setEditingProfitCenter(item);
    setProfitCenterDrawerOpen(true);
  };

  const handleEditCostCenter = (item: CostCenter) => {
    setEditingCostCenter(item);
    setCostCenterDrawerOpen(true);
  };

  const handleEditDepartment = (item: Department) => {
    setEditingDepartment(item);
    setDepartmentDrawerOpen(true);
  };

  const handleEditDesignation = (item: Designation) => {
    setEditingDesignation(item);
    setDesignationDrawerOpen(true);
  };

  const handleEditBusinessUnit = (item: BusinessUnit) => {
    setEditingBusinessUnit(item);
    setBusinessUnitDrawerOpen(true);
  };

  const handleEditLocation = (item: Location) => {
    setEditingLocation(item);
    setLocationDrawerOpen(true);
  };

  // Delete handlers
  const handleDeleteProfitCenter = (item: ProfitCenter) => {
    setProfitCenters(prev => prev.filter(pc => pc.id !== item.id));
    toast.success('Profit center deleted successfully');
  };

  const handleDeleteCostCenter = (item: CostCenter) => {
    setCostCenters(prev => prev.filter(cc => cc.id !== item.id));
    toast.success('Cost center deleted successfully');
  };

  const handleDeleteDepartment = (item: Department) => {
    setDepartments(prev => prev.filter(d => d.id !== item.id));
    toast.success('Department deleted successfully');
  };

  const handleDeleteDesignation = (item: Designation) => {
    setDesignations(prev => prev.filter(d => d.id !== item.id));
    toast.success('Designation deleted successfully');
  };

  const handleDeleteBusinessUnit = (item: BusinessUnit) => {
    setBusinessUnits(prev => prev.filter(bu => bu.id !== item.id));
    toast.success('Business unit deleted successfully');
  };

  const handleDeleteLocation = (item: Location) => {
    setLocations(prev => prev.filter(l => l.id !== item.id));
    toast.success('Location deleted successfully');
  };

  // Save handlers for drawers
  const handleSaveDepartment = (department: Department) => {
    const exists = departments.find(d => d.id === department.id);
    if (exists) {
      setDepartments(prev => prev.map(d => d.id === department.id ? department : d));
    } else {
      setDepartments(prev => [...prev, department]);
    }
  };

  const handleSaveDesignation = (designation: Designation) => {
    const exists = designations.find(d => d.id === designation.id);
    if (exists) {
      setDesignations(prev => prev.map(d => d.id === designation.id ? designation : d));
    } else {
      setDesignations(prev => [...prev, designation]);
    }
  };

  const handleSaveBusinessUnit = (businessUnit: BusinessUnit) => {
    const exists = businessUnits.find(bu => bu.id === businessUnit.id);
    if (exists) {
      setBusinessUnits(prev => prev.map(bu => bu.id === businessUnit.id ? businessUnit : bu));
    } else {
      setBusinessUnits(prev => [...prev, businessUnit]);
    }
  };

  const handleSaveLocation = (location: Location) => {
    const exists = locations.find(l => l.id === location.id);
    if (exists) {
      setLocations(prev => prev.map(l => l.id === location.id ? location : l));
    } else {
      setLocations(prev => [...prev, location]);
    }
  };

  const handleSaveProfitCenter = (profitCenter: ProfitCenter) => {
    const exists = profitCenters.find(pc => pc.id === profitCenter.id);
    if (exists) {
      setProfitCenters(prev => prev.map(pc => pc.id === profitCenter.id ? profitCenter : pc));
    } else {
      setProfitCenters(prev => [...prev, profitCenter]);
    }
  };

  const handleSaveCostCenter = (costCenter: CostCenter) => {
    const exists = costCenters.find(cc => cc.id === costCenter.id);
    if (exists) {
      setCostCenters(prev => prev.map(cc => cc.id === costCenter.id ? costCenter : cc));
    } else {
      setCostCenters(prev => [...prev, costCenter]);
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      
      case 'organizations':
        return <OrganizationList />;
      
      case 'profit-centers':
        return (
          <MasterDataTable
            title="Profit Centers"
            description="Manage profit center hierarchy"
            icon={Users}
            data={profitCenters}
            columns={[
              { key: 'profitCenterName', label: 'Name' },
              { key: 'code', label: 'Code' },
              { key: 'organizationId', label: 'Organization' },
              { key: 'region', label: 'Region' },
              { key: 'functionalCurrency', label: 'Currency' },
              {
                key: 'costingMethod',
                label: 'Costing Method',
                render: (item) => <Badge variant="outline">{item.costingMethod}</Badge>,
              },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['profitCenterName', 'code', 'region']}
            exportFilename="profit-centers"
            onAdd={() => {
              setEditingProfitCenter(null);
              setProfitCenterDrawerOpen(true);
            }}
            onEdit={handleEditProfitCenter}
            onDelete={handleDeleteProfitCenter}
          />
        );
      
      case 'cost-centers':
        return (
          <MasterDataTable
            title="Cost Centers"
            description="Manage cost centers"
            icon={Users}
            data={costCenters}
            columns={[
              { key: 'costCenterName', label: 'Name' },
              { key: 'code', label: 'Code' },
              { key: 'function', label: 'Function' },
              {
                key: 'costCategory',
                label: 'Category',
                render: (item) => <Badge variant="outline">{item.costCategory}</Badge>,
              },
              {
                key: 'budgetAllocation',
                label: 'Budget',
                render: (item) => `£${item.budgetAllocation.toLocaleString()}`,
              },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['costCenterName', 'code', 'function']}
            exportFilename="cost-centers"
            onAdd={() => toast.info('Add Cost Center - Opens drawer')}
            onEdit={handleEditCostCenter}
            onDelete={handleDeleteCostCenter}
          />
        );
      
      case 'departments':
        return (
          <MasterDataTable
            title="Departments"
            description="Manage organizational departments and functions"
            icon={Users}
            data={departments}
            columns={[
              { key: 'departmentName', label: 'Department Name' },
              { key: 'code', label: 'Code' },
              {
                key: 'headId',
                label: 'Head',
                render: (item) => {
                  const user = mockUsers.find(u => u.id === item.headId);
                  return user?.name || item.headId;
                },
              },
              { key: 'function', label: 'Function' },
              { key: 'description', label: 'Description' },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['departmentName', 'code', 'function']}
            exportFilename="departments"
            onAdd={() => {
              setEditingDepartment(null);
              setDepartmentDrawerOpen(true);
            }}
            onEdit={handleEditDepartment}
            onDelete={handleDeleteDepartment}
          />
        );
      
      case 'designations':
        return (
          <MasterDataTable
            title="Designations"
            description="Manage job titles and role hierarchy"
            icon={FileText}
            data={designations}
            columns={[
              { key: 'jobTitle', label: 'Job Title' },
              { key: 'code', label: 'Code' },
              {
                key: 'gradeLevel',
                label: 'Grade',
                render: (item) => <Badge variant="secondary">{item.gradeLevel}</Badge>,
              },
              { key: 'function', label: 'Function' },
              { key: 'description', label: 'Description' },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['jobTitle', 'code', 'function']}
            exportFilename="designations"
            onAdd={() => {
              setEditingDesignation(null);
              setDesignationDrawerOpen(true);
            }}
            onEdit={handleEditDesignation}
            onDelete={handleDeleteDesignation}
          />
        );
      
      case 'business-units':
        return (
          <MasterDataTable
            title="Business Units"
            description="Manage business unit structure"
            icon={Landmark}
            data={businessUnits}
            columns={[
              { key: 'businessUnitName', label: 'Business Unit' },
              { key: 'code', label: 'Code' },
              { key: 'parentOrganizationId', label: 'Parent Org' },
              {
                key: 'headId',
                label: 'Head',
                render: (item) => {
                  const user = mockUsers.find(u => u.id === item.headId);
                  return user?.name || item.headId;
                },
              },
              { key: 'region', label: 'Region' },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['businessUnitName', 'code', 'region']}
            exportFilename="business-units"
            onAdd={() => {
              setEditingBusinessUnit(null);
              setBusinessUnitDrawerOpen(true);
            }}
            onEdit={handleEditBusinessUnit}
            onDelete={handleDeleteBusinessUnit}
          />
        );
      
      case 'locations':
        return (
          <MasterDataTable
            title="Locations"
            description="Manage office locations and facilities"
            icon={MapPin}
            data={locations}
            columns={[
              { key: 'locationName', label: 'Location Name' },
              { key: 'code', label: 'Code' },
              { key: 'address', label: 'Address' },
              { key: 'cityId', label: 'City' },
              { key: 'countryId', label: 'Country' },
              { key: 'timezone', label: 'Timezone' },
              { key: 'currency', label: 'Currency' },
              { key: 'status', label: 'Status' },
            ]}
            searchFields={['locationName', 'code', 'address']}
            exportFilename="locations"
            onAdd={() => {
              setEditingLocation(null);
              setLocationDrawerOpen(true);
            }}
            onEdit={handleEditLocation}
            onDelete={handleDeleteLocation}
          />
        );
      
      case 'countries':
        return <GeographicMaster view="countries" />;
      
      case 'states':
        return <GeographicMaster view="states" />;
      
      case 'cities':
        return <GeographicMaster view="cities" />;
      
      case 'api-docs':
        return <APIdocs />;
      
      case 'security':
        return <SecurityAnnotations />;
      
      case 'test-cases':
        return <TestCases />;
      
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <div className="flex h-screen flex-col bg-gradient-to-br from-neutral-50 via-blue-50/30 to-purple-50/20">
        <Header />
        <div className="flex flex-1 overflow-hidden relative">
          <Sidebar activeView={activeView} onViewChange={setActiveView} />
          <main className="flex-1 overflow-hidden bg-gradient-to-br from-white via-neutral-50/50 to-blue-50/30">
            {renderContent()}
          </main>
        </div>
        <Footer />
      </div>
      <Toaster position="top-right" richColors />
      
      {/* Master Data Drawers */}
      <DepartmentDrawer
        open={departmentDrawerOpen}
        onOpenChange={setDepartmentDrawerOpen}
        department={editingDepartment}
        onSave={handleSaveDepartment}
      />
      
      <DesignationDrawer
        open={designationDrawerOpen}
        onOpenChange={setDesignationDrawerOpen}
        designation={editingDesignation}
        onSave={handleSaveDesignation}
      />
      
      <BusinessUnitDrawer
        open={businessUnitDrawerOpen}
        onOpenChange={setBusinessUnitDrawerOpen}
        businessUnit={editingBusinessUnit}
        onSave={handleSaveBusinessUnit}
      />
      
      <LocationDrawer
        open={locationDrawerOpen}
        onOpenChange={setLocationDrawerOpen}
        location={editingLocation}
        onSave={handleSaveLocation}
      />
      
      <ProfitCenterDrawer
        open={profitCenterDrawerOpen}
        onOpenChange={setProfitCenterDrawerOpen}
        profitCenter={editingProfitCenter}
        onSave={handleSaveProfitCenter}
      />
      
      <CostCenterDrawer
        open={costCenterDrawerOpen}
        onOpenChange={setCostCenterDrawerOpen}
        costCenter={editingCostCenter}
        onSave={handleSaveCostCenter}
      />
    </>
  );
}