import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  Archive,
  Eye,
  Building2,
  Sparkles,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  FileDown,
  Copy,
  Users,
  Globe,
} from 'lucide-react';
import { Organization } from '../types';
import { mockOrganizations } from '../lib/mockData';
import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MicroDashboard } from './MicroDashboard';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Checkbox } from './ui/checkbox';
import { getStatusVariant, exportToCSV, exportToJSON, filterBySearch, getStatusTranslationKey } from '../lib/utils';
import { OrganizationDrawer } from './OrganizationDrawer';
import { toast } from 'sonner@2.0.3';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';

export function OrganizationList() {
  const { t } = useLanguage();
  const [organizations, setOrganizations] = useState<Organization[]>(mockOrganizations);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orgToDelete, setOrgToDelete] = useState<string | null>(null);
  const [showAIInsights, setShowAIInsights] = useState(true);

  const filteredOrganizations = filterBySearch(
    organizations,
    searchTerm,
    ['organizationName', 'organizationCode', 'legalName', 'industry']
  );

  const handleRowClick = (org: Organization) => {
    setSelectedOrg(org);
    setIsDrawerOpen(true);
  };

  const handleAddNew = () => {
    setSelectedOrg(null);
    setIsDrawerOpen(true);
  };

  const handleEdit = (org: Organization, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOrg(org);
    setIsDrawerOpen(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOrgToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (orgToDelete) {
      setOrganizations(organizations.filter(org => org.id !== orgToDelete));
      toast.success(t('org.toast.deleted'));
      setOrgToDelete(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleSave = (org: Organization) => {
    const exists = organizations.find(o => o.id === org.id);
    if (exists) {
      setOrganizations(organizations.map(o => (o.id === org.id ? org : o)));
      toast.success(t('org.toast.updated'));
    } else {
      setOrganizations([...organizations, org]);
      toast.success(t('org.toast.created'));
    }
    setIsDrawerOpen(false);
  };

  const handleBulkExport = () => {
    if (selectedIds.length > 0) {
      const selectedOrgs = organizations.filter(org => selectedIds.includes(org.id));
      exportToJSON(selectedOrgs, 'organizations');
      toast.success(t('org.toast.exported').replace('{count}', String(selectedIds.length)));
    } else {
      exportToJSON(organizations, 'organizations');
      toast.success(t('org.toast.exportedAll'));
    }
  };

  const handleBulkImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast.success(t('org.toast.importInitiated'));
      }
    };
    input.click();
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredOrganizations.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredOrganizations.map(org => org.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleDownloadTemplate = () => {
    const template = {
      organizationName: 'Example Organization Ltd.',
      organizationCode: 'ORG001',
      legalName: 'Example Organization Limited',
      organizationType: 'Corporation',
      industry: 'Technology',
      taxId: 'TAX123456',
      registrationNumber: 'REG789012',
      countryId: 'GBR',
      stateId: 'ENG',
      cityId: 'LON',
      address: '123 Business Street',
      postalCode: 'SW1A 1AA',
      currency: 'GBP',
      fiscalYearStart: '01-04',
      fiscalYearEnd: '31-03',
      timeZone: 'Europe/London',
      contactPerson: 'John Doe',
      email: 'contact@example.com',
      phone: '+44 20 1234 5678',
      website: 'https://www.example.com',
      status: 'Active',
    };
    
    const csvContent = [
      Object.keys(template).join(','),
      Object.values(template).join(','),
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'organization_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success(t('org.toast.templateDownloaded'));
  };

  const handleAIAction = (action: string) => {
    switch (action) {
      case 'optimize':
        toast.success(t('org.toast.aiOptimizing'));
        break;
      case 'validate':
        toast.success(t('org.toast.aiValidating'));
        break;
      case 'suggest':
        toast.success(t('org.toast.aiSuggesting'));
        break;
      case 'duplicate':
        toast.success(t('org.toast.aiDetecting'));
        break;
      default:
        break;
    }
  };

  const activeOrgs = organizations.filter(org => org.status === 'Active').length;
  const inactiveOrgs = organizations.filter(org => org.status === 'Inactive').length;
  const uniqueCountries = new Set(organizations.map(org => org.countryId)).size;

  return (
    <div className="h-full overflow-auto">
      <div className="border-b bg-white px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-neutral-900">{t('org.title')}</h2>
              <p className="text-sm text-neutral-600">
                {t('org.subtitle')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              onClick={handleDownloadTemplate}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 hover:from-blue-100 hover:to-indigo-100"
            >
              <FileDown className="mr-2 h-4 w-4 text-blue-600" />
              {t('org.template')}
            </Button>
            <Button variant="outline" onClick={handleBulkImport}>
              <Upload className="mr-2 h-4 w-4" />
              {t('action.import')}
            </Button>
            <Button variant="outline" onClick={handleBulkExport}>
              <Download className="mr-2 h-4 w-4" />
              {t('action.export')}
            </Button>
            <Button 
              variant="outline"
              onClick={() => setShowAIInsights(!showAIInsights)}
              className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 hover:from-purple-100 hover:to-pink-100"
            >
              <Sparkles className="mr-2 h-4 w-4 text-purple-600" />
              {t('analytics.aiInsights')}
            </Button>
            <Button onClick={handleAddNew}>
              <Plus className="mr-2 h-4 w-4" />
              {t('org.addNew')}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder={t('org.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          {selectedIds.length > 0 && (
            <Badge variant="secondary">
              {t('table.selected').replace('{count}', String(selectedIds.length))}
            </Badge>
          )}
        </div>
      </div>

      <MicroDashboard
        stats={[
          {
            label: t('org.totalOrganizations'),
            value: organizations.length,
            icon: Building2,
            trend: { value: 12, isPositive: true },
            color: 'blue',
          },
          {
            label: t('dashboard.active'),
            value: activeOrgs,
            icon: CheckCircle,
            trend: { value: 8, isPositive: true },
            color: 'green',
          },
          {
            label: t('dashboard.inactive'),
            value: inactiveOrgs,
            icon: AlertTriangle,
            color: 'orange',
          },
          {
            label: t('org.countries'),
            value: uniqueCountries,
            icon: Globe,
            color: 'purple',
          },
        ]}
      />

      {showAIInsights && (
        <div className="border-b bg-gradient-to-r from-purple-50/50 via-pink-50/30 to-blue-50/50 px-6 py-4">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
            <CardHeader className="pb-3 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 p-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{t('org.ai.title')}</CardTitle>
                    <CardDescription className="text-xs">{t('org.ai.description')}</CardDescription>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowAIInsights(false)}
                  className="h-8 w-8 p-0"
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                <Button
                  variant="outline"
                  className="h-auto flex-col items-start p-3 hover:bg-purple-50 hover:border-purple-200 transition-all"
                  onClick={() => handleAIAction('optimize')}
                >
                  <div className="flex items-center gap-2 mb-1.5 w-full">
                    <TrendingUp className="h-4 w-4 text-purple-600" />
                    <span className="text-sm">{t('org.ai.optimizeStructure')}</span>
                  </div>
                  <span className="text-xs text-neutral-600 text-left">
                    {t('org.ai.optimizeDescription')}
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto flex-col items-start p-3 hover:bg-green-50 hover:border-green-200 transition-all"
                  onClick={() => handleAIAction('validate')}
                >
                  <div className="flex items-center gap-2 mb-1.5 w-full">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm">{t('org.ai.validateData')}</span>
                  </div>
                  <span className="text-xs text-neutral-600 text-left">
                    {t('org.ai.validateDescription')}
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto flex-col items-start p-3 hover:bg-blue-50 hover:border-blue-200 transition-all"
                  onClick={() => handleAIAction('suggest')}
                >
                  <div className="flex items-center gap-2 mb-1.5 w-full">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">{t('org.ai.hierarchySuggestions')}</span>
                  </div>
                  <span className="text-xs text-neutral-600 text-left">
                    {t('org.ai.hierarchyDescription')}
                  </span>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto flex-col items-start p-3 hover:bg-orange-50 hover:border-orange-200 transition-all"
                  onClick={() => handleAIAction('duplicate')}
                >
                  <div className="flex items-center gap-2 mb-1.5 w-full">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <span className="text-sm">{t('org.ai.detectDuplicates')}</span>
                  </div>
                  <span className="text-xs text-neutral-600 text-left">
                    {t('org.ai.detectDescription')}
                  </span>
                </Button>
              </div>

              <Separator className="my-3" />

              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-neutral-600">
                      <span className="text-neutral-900">95%</span> {t('org.ai.dataQuality')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
                    <span className="text-neutral-600">
                      <span className="text-neutral-900">3</span> {t('org.ai.optimizationOpportunities')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-orange-600" />
                    <span className="text-neutral-600">
                      <span className="text-neutral-900">2</span> {t('org.ai.potentialDuplicates')}
                    </span>
                  </div>
                </div>
                <span className="text-neutral-500">{t('org.ai.lastAnalyzed').replace('{time}', '2 hours ago')}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedIds.length === filteredOrganizations.length && filteredOrganizations.length > 0}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead>{t('org.table.orgName')}</TableHead>
              <TableHead>{t('org.table.code')}</TableHead>
              <TableHead>{t('org.table.type')}</TableHead>
              <TableHead>{t('org.table.industry')}</TableHead>
              <TableHead>{t('org.table.country')}</TableHead>
              <TableHead>{t('org.table.currency')}</TableHead>
              <TableHead>{t('org.table.status')}</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrganizations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center text-neutral-500">
                  {t('org.table.noOrgs')}
                </TableCell>
              </TableRow>
            ) : (
              filteredOrganizations.map((org) => (
                <TableRow
                  key={org.id}
                  className="cursor-pointer hover:bg-neutral-50"
                  onClick={() => handleRowClick(org)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.includes(org.id)}
                      onCheckedChange={() => toggleSelect(org.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="text-neutral-900">{org.organizationName}</div>
                      <div className="text-sm text-neutral-600">{org.legalName}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-neutral-600">{org.organizationCode}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{org.organizationType}</Badge>
                  </TableCell>
                  <TableCell className="text-neutral-600">{org.industry}</TableCell>
                  <TableCell className="text-neutral-600">{org.countryId}</TableCell>
                  <TableCell className="text-neutral-600">{org.currency}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(org.status)}>{t(getStatusTranslationKey(org.status))}</Badge>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t('org.dropdown.actions')}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={(e) => handleRowClick(org)}>
                          <Eye className="mr-2 h-4 w-4" />
                          {t('org.dropdown.viewDetails')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => handleEdit(org, e)}>
                          <Edit className="mr-2 h-4 w-4" />
                          {t('org.dropdown.edit')}
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Archive className="mr-2 h-4 w-4" />
                          {t('org.dropdown.archive')}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={(e) => handleDelete(org.id, e)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t('org.dropdown.delete')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <OrganizationDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        organization={selectedOrg}
        onSave={handleSave}
      />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('org.deleteDialog.title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('org.deleteDialog.description')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('org.deleteDialog.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              {t('org.deleteDialog.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}