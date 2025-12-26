import { useState, useEffect } from 'react';
import { Organization, ProfitCenter } from '../types';
import { mockProfitCenters, mockCountries, mockStates, mockCities } from '../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from './ui/breadcrumb';
import { Building2, DollarSign, FileText, Clock, ChevronRight, Sparkles, Lightbulb, Info, TrendingUp, History, BarChart3, Calendar } from 'lucide-react';
import { generateId, formatDate, getStatusTranslationKey } from '../lib/utils';
import { ProfitCenterDrawer } from './ProfitCenterDrawer';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidEmail, isValidCode, isValidURL, validateFormData } from '../lib/securityUtils';
import { useLanguage } from '../contexts/LanguageContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface OrganizationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: Organization | null;
  onSave: (organization: Organization) => void;
}

export function OrganizationDrawer({
  open,
  onOpenChange,
  organization,
  onSave,
}: OrganizationDrawerProps) {
  const [formData, setFormData] = useState<Partial<Organization>>({});
  const [selectedProfitCenter, setSelectedProfitCenter] = useState<ProfitCenter | null>(null);
  const [profitCenterDrawerOpen, setProfitCenterDrawerOpen] = useState(false);
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const { t } = useLanguage();

  const profitCenters = organization
    ? mockProfitCenters.filter(pc => pc.organizationId === organization.id)
    : [];

  useEffect(() => {
    if (organization) {
      setFormData(organization);
    } else {
      setFormData({
        status: 'Active',
        enabledModules: [],
        taxIds: {},
        contactPerson: { name: '', email: '', phone: '' },
        documents: [],
      });
    }
  }, [organization]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['organizationName', 'organizationCode', 'countryId'], t);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.organizationCode && !isValidCode(formData.organizationCode)) {
      toast.error(t('orgDrawer.toast.codeInvalid'));
      return;
    }

    if (formData.contactPerson?.email && !isValidEmail(formData.contactPerson.email)) {
      toast.error(t('orgDrawer.toast.emailInvalid'));
      return;
    }

    if (formData.website && !isValidURL(formData.website)) {
      toast.error(t('orgDrawer.toast.urlInvalid'));
      return;
    }

    const now = new Date().toISOString();
    const savedOrg: Organization = {
      ...formData,
      id: formData.id || generateId('ORG'),
      organizationName: sanitizeInput(formData.organizationName || ''),
      legalName: sanitizeInput(formData.legalName || ''),
      organizationCode: sanitizeInput(formData.organizationCode || ''),
      organizationType: formData.organizationType || 'Private',
      countryId: formData.countryId || '',
      stateId: formData.stateId || '',
      cityId: formData.cityId || '',
      addressLine1: sanitizeInput(formData.addressLine1 || ''),
      zipCode: sanitizeInput(formData.zipCode || ''),
      region: sanitizeInput(formData.region || ''),
      timezone: formData.timezone || '',
      language: formData.language || '',
      currency: formData.currency || '',
      taxIds: formData.taxIds || {},
      industry: sanitizeInput(formData.industry || ''),
      sector: sanitizeInput(formData.sector || ''),
      financialYearStart: formData.financialYearStart || '',
      financialYearEnd: formData.financialYearEnd || '',
      contactPerson: {
        name: sanitizeInput(formData.contactPerson?.name || ''),
        email: formData.contactPerson?.email || '',
        phone: formData.contactPerson?.phone || '',
      },
      website: formData.website || '',
      enabledModules: formData.enabledModules || [],
      status: formData.status || 'Active',
      documents: formData.documents || [],
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || now,
      lastModifiedBy: 'John Smith',
      lastModifiedOn: now,
    } as Organization;

    onSave(savedOrg);
    toast.success(organization ? t('orgDrawer.toast.updated') : t('orgDrawer.toast.created'));
    onOpenChange(false);
  };

  const handleProfitCenterClick = (pc: ProfitCenter) => {
    setSelectedProfitCenter(pc);
    setProfitCenterDrawerOpen(true);
  };

  const handleAISuggestion = (field: string) => {
    const suggestions: Record<string, string> = {
      code: `${formData.organizationName?.substring(0, 3).toUpperCase() || 'ORG'}-${Math.floor(Math.random() * 1000)}`,
      industry: 'Technology',
      sector: 'Software Development',
      timezone: 'GMT',
      language: 'English',
      currency: 'GBP',
    };
    
    if (suggestions[field]) {
      setFormData({ ...formData, [field]: suggestions[field] });
      toast.success(t('orgDrawer.toast.aiSuggestion').replace('{value}', suggestions[field]));
    }
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-[80vw] p-0 flex flex-col">
          <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    {t('orgDrawer.breadcrumb.organizations')}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink>
                    {organization ? t('orgDrawer.breadcrumb.edit') : t('orgDrawer.breadcrumb.new')} {t('sidebar.organizations')}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center justify-between mt-2">
              <div>
                <SheetTitle>
                  {organization?.organizationName || t('orgDrawer.title.new')}
                </SheetTitle>
                <SheetDescription>
                  {organization ? t('orgDrawer.description.edit') : t('orgDrawer.description.new')}
                </SheetDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAISuggestions(!showAISuggestions)}
                className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
              >
                <Sparkles className="mr-2 h-4 w-4 text-purple-600" />
                {t('orgDrawer.aiAssistant')}
              </Button>
            </div>
          </SheetHeader>

          <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pt-4 border-b">
              <TabsList>
                <TabsTrigger value="details">
                  <Info className="h-4 w-4 mr-2" />
                  {t('orgDrawer.tabs.details')}
                </TabsTrigger>
                <TabsTrigger value="profit-centers">
                  <DollarSign className="h-4 w-4 mr-2" />
                  {t('orgDrawer.tabs.profitCenters')}
                  {profitCenters.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {profitCenters.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="financials">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  {t('orgDrawer.tabs.financials')}
                </TabsTrigger>
                <TabsTrigger value="documents">
                  <FileText className="h-4 w-4 mr-2" />
                  {t('orgDrawer.tabs.documents')}
                </TabsTrigger>
                <TabsTrigger value="activity">
                  <Clock className="h-4 w-4 mr-2" />
                  {t('orgDrawer.tabs.activityLog')}
                </TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1">
              <div className="px-6 py-4">
                <TabsContent value="details" className="mt-0 space-y-4">
                  {showAISuggestions && (
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Lightbulb className="h-5 w-5 text-purple-600 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="text-sm text-purple-900">{t('orgDrawer.aiSuggestions.title')}</h4>
                          <p className="text-xs text-purple-700 mt-1">
                            {t('orgDrawer.aiSuggestions.description')}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="orgName">{t('orgDrawer.field.orgNameRequired')}</Label>
                        <Input
                          id="orgName"
                          value={formData.organizationName || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, organizationName: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.orgName')}
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="legalName">{t('orgDrawer.field.legalName')}</Label>
                        <Input
                          id="legalName"
                          value={formData.legalName || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, legalName: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.legalName')}
                          className="bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="code" className="flex items-center justify-between">
                          <span>{t('orgDrawer.field.orgCode')}</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('code')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              {t('orgDrawer.aiSuggest.button')}
                            </Button>
                          )}
                        </Label>
                        <Input
                          id="code"
                          value={formData.organizationCode || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, organizationCode: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.orgCode')}
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="type">{t('orgDrawer.field.orgType')}</Label>
                        <Select
                          value={formData.organizationType || ''}
                          onValueChange={(value: any) =>
                            setFormData({ ...formData, organizationType: value })
                          }
                        >
                          <SelectTrigger id="type">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectType')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Private">{t('orgDrawer.type.private')}</SelectItem>
                            <SelectItem value="Public">{t('orgDrawer.type.public')}</SelectItem>
                            <SelectItem value="Government">{t('orgDrawer.type.government')}</SelectItem>
                            <SelectItem value="NPO">{t('orgDrawer.type.npo')}</SelectItem>
                            <SelectItem value="Joint Venture">{t('orgDrawer.type.jointVenture')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="country">{t('orgDrawer.field.countryRequired')}</Label>
                        <Select
                          value={formData.countryId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, countryId: value })
                          }
                        >
                          <SelectTrigger id="country">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectCountry')} />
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
                        <Label htmlFor="state">{t('orgDrawer.field.stateProvince')}</Label>
                        <Select
                          value={formData.stateId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, stateId: value })
                          }
                        >
                          <SelectTrigger id="state">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectState')} />
                          </SelectTrigger>
                          <SelectContent>
                            {mockStates
                              .filter(state => state.countryId === formData.countryId)
                              .map((state) => (
                                <SelectItem key={state.id} value={state.id}>
                                  {state.stateName}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="city">{t('orgDrawer.field.city')}</Label>
                        <Select
                          value={formData.cityId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, cityId: value })
                          }
                        >
                          <SelectTrigger id="city">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectCity')} />
                          </SelectTrigger>
                          <SelectContent>
                            {mockCities
                              .filter(city => city.stateId === formData.stateId)
                              .map((city) => (
                                <SelectItem key={city.id} value={city.id}>
                                  {city.cityName}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="address1">{t('orgDrawer.field.address1')}</Label>
                        <Input
                          id="address1"
                          value={formData.addressLine1 || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, addressLine1: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.streetAddress')}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address2">{t('orgDrawer.field.address2')}</Label>
                        <Input
                          id="address2"
                          value={formData.addressLine2 || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, addressLine2: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.buildingFloor')}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="industry" className="flex items-center justify-between">
                          <span>{t('orgDrawer.field.industry')}</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('industry')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              {t('orgDrawer.aiSuggest.button')}
                            </Button>
                          )}
                        </Label>
                        <Input
                          id="industry"
                          value={formData.industry || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, industry: e.target.value })
                          }
                          placeholder={t('orgDrawer.placeholder.industry')}
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="currency" className="flex items-center justify-between">
                          <span>{t('orgDrawer.field.currency')}</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('currency')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              {t('orgDrawer.aiSuggest.button')}
                            </Button>
                          )}
                        </Label>
                        <Select
                          value={formData.currency || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, currency: value })
                          }
                        >
                          <SelectTrigger id="currency" className="bg-white">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectCurrency')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="GBP">{t('orgDrawer.currency.gbp')}</SelectItem>
                            <SelectItem value="USD">{t('orgDrawer.currency.usd')}</SelectItem>
                            <SelectItem value="EUR">{t('orgDrawer.currency.eur')}</SelectItem>
                            <SelectItem value="INR">{t('orgDrawer.currency.inr')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="status">{t('orgDrawer.field.status')}</Label>
                        <Select
                          value={formData.status || ''}
                          onValueChange={(value: any) =>
                            setFormData({ ...formData, status: value })
                          }
                        >
                          <SelectTrigger id="status">
                            <SelectValue placeholder={t('orgDrawer.placeholder.selectStatus')} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Active">{t('orgDrawer.status.active')}</SelectItem>
                            <SelectItem value="Inactive">{t('orgDrawer.status.inactive')}</SelectItem>
                            <SelectItem value="Pending Approval">{t('orgDrawer.status.pendingApproval')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label>{t('orgDrawer.field.contactPerson')}</Label>
                      <div className="grid gap-4 md:grid-cols-3">
                        <Input
                          placeholder={t('orgDrawer.placeholder.name')}
                          value={formData.contactPerson?.name || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactPerson: { ...formData.contactPerson!, name: e.target.value },
                            })
                          }
                        />
                        <Input
                          placeholder={t('orgDrawer.placeholder.email')}
                          type="email"
                          value={formData.contactPerson?.email || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactPerson: { ...formData.contactPerson!, email: e.target.value },
                            })
                          }
                        />
                        <Input
                          placeholder={t('orgDrawer.placeholder.phone')}
                          value={formData.contactPerson?.phone || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactPerson: { ...formData.contactPerson!, phone: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="profit-centers" className="mt-0">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-neutral-600">
                        {t('orgDrawer.profitCenters.description')}
                      </p>
                      <Button size="sm">
                        <DollarSign className="mr-2 h-4 w-4" />
                        {t('orgDrawer.profitCenters.addButton')}
                      </Button>
                    </div>

                    {profitCenters.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <DollarSign className="h-12 w-12 text-neutral-300 mb-3" />
                        <p className="text-neutral-600">{t('orgDrawer.profitCenters.empty.title')}</p>
                        <p className="text-sm text-neutral-500">{t('orgDrawer.profitCenters.empty.subtitle')}</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t('orgDrawer.profitCenters.table.name')}</TableHead>
                            <TableHead>{t('orgDrawer.profitCenters.table.code')}</TableHead>
                            <TableHead>{t('orgDrawer.profitCenters.table.currency')}</TableHead>
                            <TableHead>{t('orgDrawer.profitCenters.table.method')}</TableHead>
                            <TableHead>{t('orgDrawer.profitCenters.table.status')}</TableHead>
                            <TableHead className="w-12"></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {profitCenters.map((pc) => (
                            <TableRow
                              key={pc.id}
                              className="cursor-pointer hover:bg-neutral-50"
                              onClick={() => handleProfitCenterClick(pc)}
                            >
                              <TableCell>{pc.profitCenterName}</TableCell>
                              <TableCell className="text-neutral-600">{pc.code}</TableCell>
                              <TableCell className="text-neutral-600">{pc.functionalCurrency}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{pc.costingMethod}</Badge>
                              </TableCell>
                              <TableCell>
                                <Badge>{t(getStatusTranslationKey(pc.status))}</Badge>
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
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>{t('orgDrawer.financials.taxIds')}</Label>
                      <Input placeholder={t('orgDrawer.financials.gst')} />
                      <Input placeholder={t('orgDrawer.financials.vat')} />
                      <Input placeholder={t('orgDrawer.financials.pan')} />
                    </div>
                    <div className="space-y-2">
                      <Label>{t('orgDrawer.financials.financialYear')}</Label>
                      <Input type="date" placeholder={t('orgDrawer.financials.startDate')} />
                      <Input type="date" placeholder={t('orgDrawer.financials.endDate')} />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="mt-0">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="h-12 w-12 text-neutral-300 mb-3" />
                    <p className="text-neutral-600">{t('orgDrawer.documents.empty.title')}</p>
                    <Button variant="outline" className="mt-4">
                      {t('orgDrawer.documents.uploadButton')}
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="mt-0">
                  <div className="space-y-4">
                    {organization && (
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <Clock className="h-4 w-4 text-neutral-400 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="text-neutral-900">{t('orgDrawer.activity.lastModified').replace('{name}', organization.lastModifiedBy)}</span>
                            </p>
                            <p className="text-xs text-neutral-500">{formatDate(organization.lastModifiedOn)}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="h-4 w-4 text-neutral-400 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="text-neutral-900">{t('orgDrawer.activity.created').replace('{name}', organization.createdBy)}</span>
                            </p>
                            <p className="text-xs text-neutral-500">{formatDate(organization.createdOn)}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </div>
            </ScrollArea>
          </Tabs>

          <div className="border-t px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-between">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {t('orgDrawer.buttons.cancel')}
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSave}>
                {t('orgDrawer.buttons.saveNew')}
              </Button>
              <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                {t('orgDrawer.buttons.saveClose')}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <ProfitCenterDrawer
        open={profitCenterDrawerOpen}
        onOpenChange={setProfitCenterDrawerOpen}
        profitCenter={selectedProfitCenter}
        organizationId={organization?.id}
      />
    </>
  );
}