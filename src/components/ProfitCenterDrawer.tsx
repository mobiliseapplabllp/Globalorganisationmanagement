import { useState, useEffect } from 'react';
import { ProfitCenter, CostCenter } from '../types';
import { mockCostCenters, mockCountries, mockUsers } from '../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { Building2, DollarSign, Briefcase, ChevronRight, Info, BarChart3, Clock, FileText, Sparkles } from 'lucide-react';
import { CostCenterDrawer } from './CostCenterDrawer';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { getStatusVariant, generateId, getStatusTranslationKey } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import { useLanguage } from '../contexts/LanguageContext';

interface ProfitCenterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profitCenter: ProfitCenter | null;
  organizationId?: string;
  onSave?: (profitCenter: ProfitCenter) => void;
}

export function ProfitCenterDrawer({
  open,
  onOpenChange,
  profitCenter,
  organizationId,
  onSave,
}: ProfitCenterDrawerProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<ProfitCenter>>({});
  const [selectedCostCenter, setSelectedCostCenter] = useState<CostCenter | null>(null);
  const [costCenterDrawerOpen, setCostCenterDrawerOpen] = useState(false);

  const costCenters = profitCenter
    ? mockCostCenters.filter(cc => cc.profitCenterId === profitCenter.id)
    : [];

  useEffect(() => {
    if (profitCenter) {
      setFormData(profitCenter);
    } else {
      setFormData({
        status: 'Active',
        tags: [],
        costingMethod: 'Standard',
        organizationId: organizationId || '',
      });
    }
  }, [profitCenter, organizationId]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['profitCenterName', 'code', 'organizationId', 'region'], t);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error(t('toast.codeInvalid'));
      return;
    }

    const now = new Date().toISOString();
    const savedProfitCenter: ProfitCenter = {
      ...formData,
      id: formData.id || generateId('PC'),
      profitCenterName: sanitizeInput(formData.profitCenterName || ''),
      code: sanitizeInput(formData.code || ''),
      organizationId: formData.organizationId || '',
      countryId: formData.countryId || '',
      region: sanitizeInput(formData.region || ''),
      functionalCurrency: formData.functionalCurrency || 'GBP',
      headOwnerId: formData.headOwnerId || '',
      costingMethod: formData.costingMethod || 'Standard',
      startDate: formData.startDate || '',
      reportingHierarchy: sanitizeInput(formData.reportingHierarchy || ''),
      tags: formData.tags || [],
      description: sanitizeInput(formData.description || ''),
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || now,
      lastModifiedBy: 'John Smith',
      lastModifiedOn: now,
    } as ProfitCenter;

    if (onSave) {
      onSave(savedProfitCenter);
    }
    toast.success(t(profitCenter ? 'toast.profitCenterUpdated' : 'toast.profitCenterCreated'));
    onOpenChange(false);
  };

  const handleCostCenterClick = (cc: CostCenter) => {
    setSelectedCostCenter(cc);
    setCostCenterDrawerOpen(true);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-[80vw] p-0 flex flex-col" side="right">
          <SheetHeader className="px-6 py-3 border-b bg-gradient-to-r from-green-50 to-emerald-50">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    {t('pcDrawer.breadcrumb.organization')}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    {t('pcDrawer.breadcrumb.profitCenter')}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center justify-between mt-2">
              <div>
                <SheetTitle>
                  {profitCenter?.profitCenterName || t('pcDrawer.title')}
                </SheetTitle>
                <SheetDescription>
                  {profitCenter ? t('pcDrawer.editTitle') : t('pcDrawer.createTitle')}
                </SheetDescription>
              </div>
              {profitCenter && (
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{profitCenter.code}</Badge>
                  <Badge variant={getStatusVariant(profitCenter.status)}>{t(getStatusTranslationKey(profitCenter.status))}</Badge>
                </div>
              )}
            </div>
          </SheetHeader>

          <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pt-4 border-b">
              <TabsList>
                <TabsTrigger value="details">
                  <Info className="h-4 w-4 mr-2" />
                  {t('pcDrawer.tabDetails')}
                </TabsTrigger>
                <TabsTrigger value="cost-centers">
                  <Briefcase className="h-4 w-4 mr-2" />
                  {t('pcDrawer.tabCostCenters')}
                  {costCenters.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {costCenters.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="financials">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  {t('pcDrawer.tabFinancials')}
                </TabsTrigger>
                <TabsTrigger value="activity">
                  <Clock className="h-4 w-4 mr-2" />
                  {t('pcDrawer.tabActivityLog')}
                </TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1">
              <div className="px-6 py-4">
                <TabsContent value="details" className="mt-0 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="pcName">{t('pcDrawer.profitCenterName')}</Label>
                      <Input
                        id="pcName"
                        value={formData.profitCenterName || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, profitCenterName: e.target.value })
                        }
                        placeholder={t('pcDrawer.profitCenterNamePlaceholder')}
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pcCode">{t('pcDrawer.code')}</Label>
                      <Input
                        id="pcCode"
                        value={formData.code || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, code: e.target.value })
                        }
                        placeholder={t('pcDrawer.codePlaceholder')}
                        className="bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="region">{t('pcDrawer.region')}</Label>
                      <Input
                        id="region"
                        value={formData.region || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, region: e.target.value })
                        }
                        placeholder={t('pcDrawer.regionPlaceholder')}
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">{t('pcDrawer.functionalCurrency')}</Label>
                      <Select
                        value={formData.functionalCurrency || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, functionalCurrency: value })
                        }
                      >
                        <SelectTrigger id="currency" className="bg-white">
                          <SelectValue placeholder={t('pcDrawer.selectCurrency')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="GBP">GBP</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="INR">INR</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="country">{t('pcDrawer.country')}</Label>
                      <Select
                        value={formData.countryId || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, countryId: value })
                        }
                      >
                        <SelectTrigger id="country" className="bg-white">
                          <SelectValue placeholder={t('pcDrawer.selectCountry')} />
                        </SelectTrigger>
                        <SelectContent>
                          {mockCountries.map((country) => (
                            <SelectItem key={country.id} value={country.id}>
                              {country.countryName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="headOwner">{t('pcDrawer.headOwner')}</Label>
                      <Select
                        value={formData.headOwnerId || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, headOwnerId: value })
                        }
                      >
                        <SelectTrigger id="headOwner" className="bg-white">
                          <SelectValue placeholder={t('pcDrawer.selectHeadOwner')} />
                        </SelectTrigger>
                        <SelectContent>
                          {mockUsers.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="method">{t('pcDrawer.costingMethod')}</Label>
                      <Select 
                        value={formData.costingMethod || ''} 
                        onValueChange={(value: any) =>
                          setFormData({ ...formData, costingMethod: value })
                        }
                      >
                        <SelectTrigger id="method" className="bg-white">
                          <SelectValue placeholder={t('pcDrawer.selectMethod')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Standard">{t('pcDrawer.methodStandard')}</SelectItem>
                          <SelectItem value="Actual">{t('pcDrawer.methodActual')}</SelectItem>
                          <SelectItem value="ABC">{t('pcDrawer.methodABC')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">{t('pcDrawer.status')}</Label>
                      <Select 
                        value={formData.status || ''} 
                        onValueChange={(value: any) =>
                          setFormData({ ...formData, status: value })
                        }
                      >
                        <SelectTrigger id="status" className="bg-white">
                          <SelectValue placeholder={t('pcDrawer.selectStatus')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">{t('status.active')}</SelectItem>
                          <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                          <SelectItem value="Pending Approval">{t('pcDrawer.statusPendingApproval')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">{t('pcDrawer.startDate')}</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, startDate: e.target.value })
                        }
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="endDate">{t('pcDrawer.endDate')}</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={formData.endDate || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, endDate: e.target.value })
                        }
                        className="bg-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">{t('pcDrawer.description')}</Label>
                    <Input
                      id="description"
                      value={formData.description || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder={t('pcDrawer.descriptionPlaceholder')}
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reportingHierarchy">{t('pcDrawer.reportingHierarchy')}</Label>
                    <Input
                      id="reportingHierarchy"
                      value={formData.reportingHierarchy || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, reportingHierarchy: e.target.value })
                      }
                      placeholder={t('pcDrawer.reportingHierarchyPlaceholder')}
                      className="bg-white"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="cost-centers" className="mt-0">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-neutral-600">
                        {t('pcDrawer.costCentersNote')}
                      </p>
                      <Button size="sm">
                        <Briefcase className="mr-2 h-4 w-4" />
                        {t('pcDrawer.addCostCenter')}
                      </Button>
                    </div>

                    {costCenters.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Briefcase className="h-12 w-12 text-neutral-300 mb-3" />
                        <p className="text-neutral-600">{t('pcDrawer.noCostCenters')}</p>
                        <p className="text-sm text-neutral-500">{t('pcDrawer.noCostCentersDesc')}</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t('pcDrawer.tableNameHeader')}</TableHead>
                            <TableHead>{t('pcDrawer.tableCodeHeader')}</TableHead>
                            <TableHead>{t('pcDrawer.tableFunctionHeader')}</TableHead>
                            <TableHead>{t('pcDrawer.tableCategoryHeader')}</TableHead>
                            <TableHead>{t('pcDrawer.tableBudgetHeader')}</TableHead>
                            <TableHead>{t('pcDrawer.tableStatusHeader')}</TableHead>
                            <TableHead className="w-12"></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {costCenters.map((cc) => (
                            <TableRow
                              key={cc.id}
                              className="cursor-pointer hover:bg-neutral-50"
                              onClick={() => handleCostCenterClick(cc)}
                            >
                              <TableCell>{cc.costCenterName}</TableCell>
                              <TableCell className="text-neutral-600">{cc.code}</TableCell>
                              <TableCell className="text-neutral-600">{cc.function}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{cc.costCategory}</Badge>
                              </TableCell>
                              <TableCell className="text-neutral-600">
                                ��{cc.budgetAllocation.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Badge variant={getStatusVariant(cc.status)}>{t(getStatusTranslationKey(cc.status))}</Badge>
                              </TableCell>
                              <TableCell>
                                <ChevronRight className="h-4 w-4 text-neutral-400" />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="financials" className="mt-0 space-y-4">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="glMapping">{t('pcDrawer.glSegmentMapping')}</Label>
                      <Input
                        id="glMapping"
                        value={formData.glSegmentMapping || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, glSegmentMapping: e.target.value })
                        }
                        placeholder={t('pcDrawer.glMappingPlaceholder')}
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentPC">{t('pcDrawer.parentProfitCenter')}</Label>
                      <Input
                        id="parentPC"
                        value={formData.parentProfitCenterId || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, parentProfitCenterId: e.target.value })
                        }
                        placeholder={t('pcDrawer.parentPCPlaceholder')}
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessUnit">{t('pcDrawer.businessUnitID')}</Label>
                      <Input
                        id="businessUnit"
                        value={formData.businessUnitId || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, businessUnitId: e.target.value })
                        }
                        placeholder={t('pcDrawer.businessUnitPlaceholder')}
                        className="bg-white"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="mt-0">
                  {profitCenter && (
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="text-neutral-600">{t('pcDrawer.createdBy')}</p>
                        <p className="text-neutral-900">{profitCenter.createdBy}</p>
                        <p className="text-xs text-neutral-500">{profitCenter.createdOn}</p>
                      </div>
                      <div className="text-sm">
                        <p className="text-neutral-600">{t('pcDrawer.lastModifiedBy')}</p>
                        <p className="text-neutral-900">{profitCenter.lastModifiedBy}</p>
                        <p className="text-xs text-neutral-500">{profitCenter.lastModifiedOn}</p>
                      </div>
                    </div>
                  )}
                </TabsContent>
              </div>
            </ScrollArea>
          </Tabs>

          <div className="border-t px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 flex items-center justify-between">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {t('pcDrawer.close')}
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              {t('pcDrawer.saveChanges')}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <CostCenterDrawer
        open={costCenterDrawerOpen}
        onOpenChange={setCostCenterDrawerOpen}
        costCenter={selectedCostCenter}
      />
    </>
  );
}