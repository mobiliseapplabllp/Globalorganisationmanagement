import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { OrganizationList } from './components/OrganizationList';
import { GeographicMaster } from './components/GeographicMaster_NEW';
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
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';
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

function AppContent() {
  const { t } = useLanguage();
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
    toast.success(t('toast.profitCenterDeleted'));
  };

  const handleDeleteCostCenter = (item: CostCenter) => {
    setCostCenters(prev => prev.filter(cc => cc.id !== item.id));
    toast.success(t('toast.costCenterDeleted'));
  };

  const handleDeleteDepartment = (item: Department) => {
    setDepartments(prev => prev.filter(d => d.id !== item.id));
    toast.success(t('toast.departmentDeleted'));
  };

  const handleDeleteDesignation = (item: Designation) => {
    setDesignations(prev => prev.filter(d => d.id !== item.id));
    toast.success(t('toast.designationDeleted'));
  };

  const handleDeleteBusinessUnit = (item: BusinessUnit) => {
    setBusinessUnits(prev => prev.filter(bu => bu.id !== item.id));
    toast.success(t('toast.businessUnitDeleted'));
  };

  const handleDeleteLocation = (item: Location) => {
    setLocations(prev => prev.filter(l => l.id !== item.id));
    toast.success(t('toast.locationDeleted'));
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
            title={t('profitCenter.title')}
            description={t('profitCenter.description')}
            icon={Users}
            data={profitCenters}
            columns={[
              { key: 'profitCenterName', label: t('table.name') },
              { key: 'code', label: t('table.code') },
              { key: 'organizationId', label: t('table.organization') },
              { key: 'region', label: t('table.region') },
              { key: 'functionalCurrency', label: t('table.currency') },
              {
                key: 'costingMethod',
                label: t('table.costingMethod'),
                render: (item) => <Badge variant="outline">{item.costingMethod}</Badge>,
              },
              { key: 'status', label: t('table.status') },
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
            title={t('costCenter.title')}
            description={t('costCenter.description')}
            icon={Users}
            data={costCenters}
            columns={[
              { key: 'costCenterName', label: t('table.name') },
              { key: 'code', label: t('table.code') },
              { key: 'function', label: t('table.function') },
              {
                key: 'costCategory',
                label: t('table.category'),
                render: (item) => <Badge variant="outline">{item.costCategory}</Badge>,
              },
              {
                key: 'budgetAllocation',
                label: t('table.budget'),
                render: (item) => `£${item.budgetAllocation.toLocaleString()}`,
              },
              { key: 'status', label: t('table.status') },
            ]}
            searchFields={['costCenterName', 'code', 'function']}
            exportFilename="cost-centers"
            onAdd={() => toast.info(t('toast.addCostCenter'))}
            onEdit={handleEditCostCenter}
            onDelete={handleDeleteCostCenter}
          />
        );
      
      case 'departments':
        return (
          <MasterDataTable
            title={t('department.title')}
            description={t('department.description')}
            icon={Users}
            data={departments}
            columns={[
              { key: 'departmentName', label: t('table.departmentName') },
              { key: 'code', label: t('table.code') },
              {
                key: 'headId',
                label: t('table.head'),
                render: (item) => {
                  const user = mockUsers.find(u => u.id === item.headId);
                  return user?.name || item.headId;
                },
              },
              { key: 'function', label: t('table.function') },
              { key: 'description', label: t('table.description') },
              { key: 'status', label: t('table.status') },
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
            title={t('designation.title')}
            description={t('designation.description')}
            icon={FileText}
            data={designations}
            columns={[
              { key: 'jobTitle', label: t('table.jobTitle') },
              { key: 'code', label: t('table.code') },
              {
                key: 'gradeLevel',
                label: t('table.grade'),
                render: (item) => <Badge variant="secondary">{item.gradeLevel}</Badge>,
              },
              { key: 'function', label: t('table.function') },
              { key: 'description', label: t('table.description') },
              { key: 'status', label: t('table.status') },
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
            title={t('businessUnit.title')}
            description={t('businessUnit.description')}
            icon={Landmark}
            data={businessUnits}
            columns={[
              { key: 'businessUnitName', label: t('table.businessUnit') },
              { key: 'code', label: t('table.code') },
              { key: 'parentOrganizationId', label: t('table.parentOrg') },
              {
                key: 'headId',
                label: t('table.head'),
                render: (item) => {
                  const user = mockUsers.find(u => u.id === item.headId);
                  return user?.name || item.headId;
                },
              },
              { key: 'region', label: t('table.region') },
              { key: 'status', label: t('table.status') },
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
            title={t('location.title')}
            description={t('location.description')}
            icon={MapPin}
            data={locations}
            columns={[
              { key: 'locationName', label: t('table.locationName') },
              { key: 'code', label: t('table.code') },
              { key: 'address', label: t('table.address') },
              { key: 'cityId', label: t('table.city') },
              { key: 'countryId', label: t('table.country') },
              { key: 'timezone', label: t('table.timezone') },
              { key: 'currency', label: t('table.currency') },
              { key: 'status', label: t('table.status') },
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
    <div className="flex h-screen flex-col bg-gradient-to-br from-neutral-50 via-blue-50/30 to-purple-50/20">
      <Header />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <main className="flex-1 overflow-hidden bg-gradient-to-br from-white via-neutral-50/50 to-blue-50/30">
          {renderContent()}
        </main>
      </div>
      <Footer />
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
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ErrorBoundary>
  );
}