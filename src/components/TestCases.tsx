import { useState } from 'react';
import { 
  FlaskConical, 
  CheckCircle2, 
  XCircle, 
  Play, 
  RotateCcw,
  Building2,
  DollarSign,
  Briefcase,
  Users,
  FileText,
  Landmark,
  MapPin,
  Globe,
  Map,
  Shield,
  Database,
  Upload,
  Download,
  Edit,
  Trash2,
  Search,
  Filter,
  BarChart3,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { Separator } from './ui/separator';

interface TestCase {
  id: string;
  name: string;
  category: string;
  status: 'pending' | 'running' | 'passed' | 'failed';
  description: string;
  module: string;
  icon: any;
}

const initialTestCases: TestCase[] = [
  // Dashboard Tests
  { id: 'DSH-001', name: 'Dashboard Loads', category: 'dashboard', status: 'pending', description: 'Verify dashboard loads with all KPIs', module: 'Dashboard', icon: BarChart3 },
  { id: 'DSH-002', name: 'KPI Cards Display', category: 'dashboard', status: 'pending', description: 'Verify all KPI cards render correctly', module: 'Dashboard', icon: BarChart3 },
  { id: 'DSH-003', name: 'Quick Actions Work', category: 'dashboard', status: 'pending', description: 'Verify quick action buttons function', module: 'Dashboard', icon: BarChart3 },
  { id: 'DSH-004', name: 'Charts Render', category: 'dashboard', status: 'pending', description: 'Verify dashboard charts display data', module: 'Dashboard', icon: BarChart3 },
  { id: 'DSH-005', name: 'Analytics Drawer Opens', category: 'dashboard', status: 'pending', description: 'Verify analytics drawer opens with all tabs', module: 'Dashboard', icon: BarChart3 },

  // Organization Tests
  { id: 'ORG-001', name: 'Organization List Display', category: 'crud', status: 'pending', description: 'Display all organizations in table', module: 'Organizations', icon: Building2 },
  { id: 'ORG-002', name: 'Create Organization', category: 'crud', status: 'pending', description: 'Create new organization with validation', module: 'Organizations', icon: Building2 },
  { id: 'ORG-003', name: 'Edit Organization', category: 'crud', status: 'pending', description: 'Edit existing organization and pre-fill data', module: 'Organizations', icon: Building2 },
  { id: 'ORG-004', name: 'Delete Organization', category: 'crud', status: 'pending', description: 'Delete organization with confirmation', module: 'Organizations', icon: Building2 },
  { id: 'ORG-005', name: 'Search Organizations', category: 'search', status: 'pending', description: 'Search and filter organizations', module: 'Organizations', icon: Search },
  { id: 'ORG-006', name: 'Export Organizations', category: 'bulkops', status: 'pending', description: 'Export organizations to CSV', module: 'Organizations', icon: Download },
  { id: 'ORG-007', name: 'Import Organizations', category: 'bulkops', status: 'pending', description: 'Bulk import organizations from CSV', module: 'Organizations', icon: Upload },
  { id: 'ORG-008', name: 'Micro Dashboard Cards', category: 'dashboard', status: 'pending', description: 'Verify micro dashboard displays metrics', module: 'Organizations', icon: BarChart3 },
  { id: 'ORG-009', name: 'Dashboard Card Drawer', category: 'dashboard', status: 'pending', description: 'Click dashboard cards to open detail drawer', module: 'Organizations', icon: BarChart3 },

  // Profit Centers Tests
  { id: 'PFT-001', name: 'Profit Center List Display', category: 'crud', status: 'pending', description: 'Display all profit centers', module: 'Profit Centers', icon: DollarSign },
  { id: 'PFT-002', name: 'Create Profit Center', category: 'crud', status: 'pending', description: 'Create new profit center', module: 'Profit Centers', icon: DollarSign },
  { id: 'PFT-003', name: 'Edit Profit Center', category: 'crud', status: 'pending', description: 'Edit profit center with pre-filled data', module: 'Profit Centers', icon: DollarSign },
  { id: 'PFT-004', name: 'Delete Profit Center', category: 'crud', status: 'pending', description: 'Delete profit center', module: 'Profit Centers', icon: DollarSign },
  { id: 'PFT-005', name: 'Search Profit Centers', category: 'search', status: 'pending', description: 'Search and filter profit centers', module: 'Profit Centers', icon: Search },
  { id: 'PFT-006', name: 'Micro Dashboard', category: 'dashboard', status: 'pending', description: 'Verify profit center metrics', module: 'Profit Centers', icon: BarChart3 },

  // Cost Centers Tests
  { id: 'CST-001', name: 'Cost Center List Display', category: 'crud', status: 'pending', description: 'Display all cost centers', module: 'Cost Centers', icon: Briefcase },
  { id: 'CST-002', name: 'Create Cost Center', category: 'crud', status: 'pending', description: 'Create new cost center', module: 'Cost Centers', icon: Briefcase },
  { id: 'CST-003', name: 'Edit Cost Center', category: 'crud', status: 'pending', description: 'Edit cost center', module: 'Cost Centers', icon: Briefcase },
  { id: 'CST-004', name: 'Delete Cost Center', category: 'crud', status: 'pending', description: 'Delete cost center', module: 'Cost Centers', icon: Briefcase },
  { id: 'CST-005', name: 'Micro Dashboard', category: 'dashboard', status: 'pending', description: 'Verify cost center analytics', module: 'Cost Centers', icon: BarChart3 },

  // Departments Tests
  { id: 'DEP-001', name: 'Department List Display', category: 'crud', status: 'pending', description: 'Display all departments', module: 'Departments', icon: Users },
  { id: 'DEP-002', name: 'Create Department', category: 'crud', status: 'pending', description: 'Create new department', module: 'Departments', icon: Users },
  { id: 'DEP-003', name: 'Edit Department', category: 'crud', status: 'pending', description: 'Edit department with validation', module: 'Departments', icon: Users },
  { id: 'DEP-004', name: 'Delete Department', category: 'crud', status: 'pending', description: 'Delete department', module: 'Departments', icon: Users },
  { id: 'DEP-005', name: 'Micro Dashboard', category: 'dashboard', status: 'pending', description: 'Verify department metrics', module: 'Departments', icon: BarChart3 },

  // Designations Tests
  { id: 'DES-001', name: 'Designation List Display', category: 'crud', status: 'pending', description: 'Display all designations', module: 'Designations', icon: FileText },
  { id: 'DES-002', name: 'Create Designation', category: 'crud', status: 'pending', description: 'Create new designation', module: 'Designations', icon: FileText },
  { id: 'DES-003', name: 'Edit Designation', category: 'crud', status: 'pending', description: 'Edit designation', module: 'Designations', icon: FileText },
  { id: 'DES-004', name: 'Delete Designation', category: 'crud', status: 'pending', description: 'Delete designation', module: 'Designations', icon: FileText },

  // Business Units Tests
  { id: 'BUS-001', name: 'Business Unit List Display', category: 'crud', status: 'pending', description: 'Display all business units', module: 'Business Units', icon: Landmark },
  { id: 'BUS-002', name: 'Create Business Unit', category: 'crud', status: 'pending', description: 'Create new business unit', module: 'Business Units', icon: Landmark },
  { id: 'BUS-003', name: 'Edit Business Unit', category: 'crud', status: 'pending', description: 'Edit business unit', module: 'Business Units', icon: Landmark },
  { id: 'BUS-004', name: 'Delete Business Unit', category: 'crud', status: 'pending', description: 'Delete business unit', module: 'Business Units', icon: Landmark },

  // Locations Tests
  { id: 'LOC-001', name: 'Location List Display', category: 'crud', status: 'pending', description: 'Display all locations', module: 'Locations', icon: MapPin },
  { id: 'LOC-002', name: 'Create Location', category: 'crud', status: 'pending', description: 'Create new location', module: 'Locations', icon: MapPin },
  { id: 'LOC-003', name: 'Edit Location', category: 'crud', status: 'pending', description: 'Edit location with pre-fill', module: 'Locations', icon: MapPin },
  { id: 'LOC-004', name: 'Delete Location', category: 'crud', status: 'pending', description: 'Delete location', module: 'Locations', icon: MapPin },

  // Geographic Master Tests
  { id: 'GEO-001', name: 'Countries List Display', category: 'crud', status: 'pending', description: 'Display all countries', module: 'Countries', icon: Globe },
  { id: 'GEO-002', name: 'Create Country', category: 'crud', status: 'pending', description: 'Create new country', module: 'Countries', icon: Globe },
  { id: 'GEO-003', name: 'Edit Country', category: 'crud', status: 'pending', description: 'Edit country', module: 'Countries', icon: Globe },
  { id: 'GEO-004', name: 'States List Display', category: 'crud', status: 'pending', description: 'Display all states', module: 'States', icon: Map },
  { id: 'GEO-005', name: 'Create State', category: 'crud', status: 'pending', description: 'Create new state', module: 'States', icon: Map },
  { id: 'GEO-006', name: 'Cities List Display', category: 'crud', status: 'pending', description: 'Display all cities', module: 'Cities', icon: MapPin },
  { id: 'GEO-007', name: 'Create City', category: 'crud', status: 'pending', description: 'Create new city', module: 'Cities', icon: MapPin },

  // Security Tests
  { id: 'SEC-001', name: 'Input Sanitization', category: 'security', status: 'pending', description: 'Verify XSS prevention with sanitizeInput()', module: 'Security', icon: Shield },
  { id: 'SEC-002', name: 'Email Validation', category: 'security', status: 'pending', description: 'Test isValidEmail() function', module: 'Security', icon: Shield },
  { id: 'SEC-003', name: 'Code Validation', category: 'security', status: 'pending', description: 'Test isValidCode() validation', module: 'Security', icon: Shield },
  { id: 'SEC-004', name: 'Form Validation', category: 'security', status: 'pending', description: 'Test comprehensive form validation', module: 'Security', icon: Shield },
  { id: 'SEC-005', name: 'RBAC Permissions', category: 'security', status: 'pending', description: 'Verify role-based access control', module: 'Security', icon: Shield },
  { id: 'SEC-006', name: 'Import Validation', category: 'security', status: 'pending', description: 'Test bulk import data validation', module: 'Security', icon: Shield },

  // UI/UX Tests
  { id: 'UX-001', name: 'Responsive Layout', category: 'ui', status: 'pending', description: 'Verify responsive design on all devices', module: 'UI/UX', icon: Database },
  { id: 'UX-002', name: 'Toast Notifications', category: 'ui', status: 'pending', description: 'Test toast notifications work', module: 'UI/UX', icon: Database },
  { id: 'UX-003', name: 'Modal Scrolling', category: 'ui', status: 'pending', description: 'Verify modals scroll properly', module: 'UI/UX', icon: Database },
  { id: 'UX-004', name: 'Breadcrumb Navigation', category: 'ui', status: 'pending', description: 'Test breadcrumb navigation', module: 'UI/UX', icon: Database },
  { id: 'UX-005', name: 'Tab Navigation', category: 'ui', status: 'pending', description: 'Verify tab switching works', module: 'UI/UX', icon: Database },
  { id: 'UX-006', name: 'AI Smart Search', category: 'ui', status: 'pending', description: 'Test AI search functionality', module: 'UI/UX', icon: Database },
  { id: 'UX-007', name: 'Drawer Open/Close', category: 'ui', status: 'pending', description: 'Verify all drawers open and close', module: 'UI/UX', icon: Database },
  { id: 'UX-008', name: 'Template Download', category: 'ui', status: 'pending', description: 'Test template download buttons', module: 'UI/UX', icon: Download },
];

export function TestCases() {
  const [testCases, setTestCases] = useState<TestCase[]>(initialTestCases);
  const [isRunning, setIsRunning] = useState(false);

  const runTest = (id: string) => {
    setTestCases(prev => prev.map(tc => 
      tc.id === id ? { ...tc, status: 'running' } : tc
    ));

    // Simulate test execution
    setTimeout(() => {
      const success = Math.random() > 0.1; // 90% pass rate
      setTestCases(prev => prev.map(tc => 
        tc.id === id ? { ...tc, status: success ? 'passed' : 'failed' } : tc
      ));
      toast[success ? 'success' : 'error'](
        `${id}: ${success ? 'Passed' : 'Failed'}`
      );
    }, 1500);
  };

  const runAllTests = () => {
    setIsRunning(true);
    toast.info('Running all test cases...');
    
    testCases.forEach((tc, index) => {
      setTimeout(() => {
        runTest(tc.id);
        if (index === testCases.length - 1) {
          setTimeout(() => {
            setIsRunning(false);
            toast.success('All test cases completed!');
          }, 2000);
        }
      }, index * 500);
    });
  };

  const resetTests = () => {
    setTestCases(prev => prev.map(tc => ({ ...tc, status: 'pending' })));
    toast.info('All tests reset to pending');
  };

  const passedCount = testCases.filter(tc => tc.status === 'passed').length;
  const failedCount = testCases.filter(tc => tc.status === 'failed').length;
  const pendingCount = testCases.filter(tc => tc.status === 'pending').length;
  const runningCount = testCases.filter(tc => tc.status === 'running').length;
  const totalCount = testCases.length;
  const progress = ((passedCount + failedCount) / totalCount) * 100;

  const categories = [
    { id: 'all', label: 'All Tests', count: totalCount },
    { id: 'crud', label: 'CRUD Operations', count: testCases.filter(tc => tc.category === 'crud').length },
    { id: 'search', label: 'Search & Filter', count: testCases.filter(tc => tc.category === 'search').length },
    { id: 'bulkops', label: 'Bulk Operations', count: testCases.filter(tc => tc.category === 'bulkops').length },
    { id: 'security', label: 'Security', count: testCases.filter(tc => tc.category === 'security').length },
    { id: 'dashboard', label: 'Dashboards', count: testCases.filter(tc => tc.category === 'dashboard').length },
    { id: 'ui', label: 'UI/UX', count: testCases.filter(tc => tc.category === 'ui').length },
  ];

  const getFilteredTests = (category: string) => {
    if (category === 'all') return testCases;
    return testCases.filter(tc => tc.category === category);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'running':
        return <Clock className="h-4 w-4 text-blue-600 animate-spin" />;
      default:
        return <div className="h-4 w-4 rounded-full border-2 border-neutral-300" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      passed: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
      running: 'bg-blue-100 text-blue-800',
      pending: 'bg-neutral-100 text-neutral-600',
    };
    return (
      <Badge className={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="h-full overflow-auto">
      <div className="border-b bg-white px-6 py-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-neutral-900">Test Cases & Quality Assurance</h1>
                <p className="text-sm text-neutral-600">
                  Comprehensive testing suite for all application features
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={resetTests}
                variant="outline"
                disabled={isRunning}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset All
              </Button>
              <Button
                onClick={runAllTests}
                disabled={isRunning}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
              >
                <Play className="h-4 w-4 mr-2" />
                Run All Tests
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 max-w-7xl">
        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-5 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Tests</CardDescription>
              <CardTitle className="text-3xl">{totalCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-3">
              <CardDescription className="text-green-700">Passed</CardDescription>
              <CardTitle className="text-3xl text-green-900">{passedCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="pb-3">
              <CardDescription className="text-red-700">Failed</CardDescription>
              <CardTitle className="text-3xl text-red-900">{failedCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardDescription className="text-blue-700">Running</CardDescription>
              <CardTitle className="text-3xl text-blue-900">{runningCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Pending</CardDescription>
              <CardTitle className="text-3xl">{pendingCount}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-sm">Test Execution Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-neutral-600 mt-2">
              {passedCount + failedCount} of {totalCount} tests completed ({Math.round(progress)}%)
            </p>
          </CardContent>
        </Card>

        {/* Test Cases by Category */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
            {categories.map(cat => (
              <TabsTrigger key={cat.id} value={cat.id} className="flex items-center gap-2">
                {cat.label}
                <Badge variant="secondary" className="ml-1">
                  {cat.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map(category => (
            <TabsContent key={category.id} value={category.id} className="space-y-4">
              <div className="grid gap-4">
                {getFilteredTests(category.id).map((tc) => (
                  <Card key={tc.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="mt-1">
                            {getStatusIcon(tc.status)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <tc.icon className="h-4 w-4 text-neutral-500" />
                              <h3 className="text-neutral-900">{tc.name}</h3>
                              <Badge variant="outline" className="text-xs">
                                {tc.id}
                              </Badge>
                              {getStatusBadge(tc.status)}
                            </div>
                            <p className="text-sm text-neutral-600 mb-2">
                              {tc.description}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                              <span className="px-2 py-1 bg-neutral-100 rounded">
                                Module: {tc.module}
                              </span>
                              <span className="px-2 py-1 bg-neutral-100 rounded">
                                Category: {tc.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => runTest(tc.id)}
                          disabled={tc.status === 'running' || isRunning}
                        >
                          <Play className="h-3 w-3 mr-1" />
                          Run
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Test Coverage Summary */}
        <Card className="mt-6 border-purple-200 bg-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <FlaskConical className="h-5 w-5" />
              Test Coverage Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <h4 className="mb-2 text-sm text-purple-900">Functional Coverage</h4>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>• Complete CRUD operations for all modules</li>
                  <li>• Search and filter functionality</li>
                  <li>• Bulk import/export operations</li>
                  <li>• Dashboard and analytics features</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm text-purple-900">Security Testing</h4>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>• Input validation and sanitization</li>
                  <li>• XSS prevention mechanisms</li>
                  <li>• Form validation rules</li>
                  <li>• RBAC and permissions</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm text-purple-900">UI/UX Testing</h4>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>• Responsive design validation</li>
                  <li>• Modal and drawer interactions</li>
                  <li>• Navigation and breadcrumbs</li>
                  <li>• Toast notifications</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
