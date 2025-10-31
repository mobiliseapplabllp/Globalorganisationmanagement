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
import { generateId, formatDate } from '../lib/utils';
import { ProfitCenterDrawer } from './ProfitCenterDrawer';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidEmail, isValidCode, isValidURL, validateFormData } from '../lib/securityUtils';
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
    const validation = validateFormData(formData, ['organizationName', 'organizationCode', 'countryId']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.organizationCode && !isValidCode(formData.organizationCode)) {
      toast.error('Organization code must be alphanumeric (2-20 characters)');
      return;
    }

    if (formData.contactPerson?.email && !isValidEmail(formData.contactPerson.email)) {
      toast.error('Invalid email address');
      return;
    }

    if (formData.website && !isValidURL(formData.website)) {
      toast.error('Invalid website URL');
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
    toast.success(`Organization ${organization ? 'updated' : 'created'} successfully`);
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
      toast.success(`AI suggested: ${suggestions[field]}`);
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
                    Organizations
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink>
                    {organization ? 'Edit' : 'New'} Organization
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center justify-between mt-2">
              <div>
                <SheetTitle>
                  {organization?.organizationName || 'New Organization'}
                </SheetTitle>
                <SheetDescription>
                  {organization ? 'Edit organization details and manage hierarchy' : 'Create a new organization entity'}
                </SheetDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAISuggestions(!showAISuggestions)}
                className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
              >
                <Sparkles className="mr-2 h-4 w-4 text-purple-600" />
                AI Assistant
              </Button>
            </div>
          </SheetHeader>

          <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pt-4 border-b">
              <TabsList>
                <TabsTrigger value="details">
                  <Info className="h-4 w-4 mr-2" />
                  Details
                </TabsTrigger>
                <TabsTrigger value="profit-centers">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Profit Centers
                  {profitCenters.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {profitCenters.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="financials">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Financials
                </TabsTrigger>
                <TabsTrigger value="documents">
                  <FileText className="h-4 w-4 mr-2" />
                  Documents
                </TabsTrigger>
                <TabsTrigger value="activity">
                  <Clock className="h-4 w-4 mr-2" />
                  Activity Log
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
                          <h4 className="text-sm text-purple-900">AI Smart Suggestions</h4>
                          <p className="text-xs text-purple-700 mt-1">
                            Click the sparkle icon next to any field to get AI-powered recommendations
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="orgName">Organization Name *</Label>
                        <Input
                          id="orgName"
                          value={formData.organizationName || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, organizationName: e.target.value })
                          }
                          placeholder="Enter organization name"
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="legalName">Legal Name</Label>
                        <Input
                          id="legalName"
                          value={formData.legalName || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, legalName: e.target.value })
                          }
                          placeholder="Legal entity name"
                          className="bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="code" className="flex items-center justify-between">
                          <span>Organization Code</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('code')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              Suggest
                            </Button>
                          )}
                        </Label>
                        <Input
                          id="code"
                          value={formData.organizationCode || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, organizationCode: e.target.value })
                          }
                          placeholder="ORG-CODE"
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="type">Organization Type</Label>
                        <Select
                          value={formData.organizationType || ''}
                          onValueChange={(value: any) =>
                            setFormData({ ...formData, organizationType: value })
                          }
                        >
                          <SelectTrigger id="type">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Private">Private</SelectItem>
                            <SelectItem value="Public">Public</SelectItem>
                            <SelectItem value="Government">Government</SelectItem>
                            <SelectItem value="NPO">NPO</SelectItem>
                            <SelectItem value="Joint Venture">Joint Venture</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Select
                          value={formData.countryId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, countryId: value })
                          }
                        >
                          <SelectTrigger id="country">
                            <SelectValue placeholder="Select country" />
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
                        <Label htmlFor="state">State / Province</Label>
                        <Select
                          value={formData.stateId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, stateId: value })
                          }
                        >
                          <SelectTrigger id="state">
                            <SelectValue placeholder="Select state" />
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
                        <Label htmlFor="city">City</Label>
                        <Select
                          value={formData.cityId || ''}
                          onValueChange={(value) =>
                            setFormData({ ...formData, cityId: value })
                          }
                        >
                          <SelectTrigger id="city">
                            <SelectValue placeholder="Select city" />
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
                        <Label htmlFor="address1">Address Line 1</Label>
                        <Input
                          id="address1"
                          value={formData.addressLine1 || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, addressLine1: e.target.value })
                          }
                          placeholder="Street address"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address2">Address Line 2</Label>
                        <Input
                          id="address2"
                          value={formData.addressLine2 || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, addressLine2: e.target.value })
                          }
                          placeholder="Building, floor, etc."
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="industry" className="flex items-center justify-between">
                          <span>Industry</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('industry')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              Suggest
                            </Button>
                          )}
                        </Label>
                        <Input
                          id="industry"
                          value={formData.industry || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, industry: e.target.value })
                          }
                          placeholder="e.g., Technology"
                          className="bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="currency" className="flex items-center justify-between">
                          <span>Currency</span>
                          {showAISuggestions && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleAISuggestion('currency')}
                              className="h-6 px-2 text-xs text-purple-600"
                            >
                              <Sparkles className="h-3 w-3 mr-1" />
                              Suggest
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
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="GBP">GBP</SelectItem>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                            <SelectItem value="INR">INR</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select
                          value={formData.status || ''}
                          onValueChange={(value: any) =>
                            setFormData({ ...formData, status: value })
                          }
                        >
                          <SelectTrigger id="status">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="Inactive">Inactive</SelectItem>
                            <SelectItem value="Pending Approval">Pending Approval</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <Label>Contact Person</Label>
                      <div className="grid gap-4 md:grid-cols-3">
                        <Input
                          placeholder="Name"
                          value={formData.contactPerson?.name || ''}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactPerson: { ...formData.contactPerson!, name: e.target.value },
                            })
                          }
                        />
                        <Input
                          placeholder="Email"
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
                          placeholder="Phone"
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
                        Click on a Profit Center to view its Cost Centers
                      </p>
                      <Button size="sm">
                        <DollarSign className="mr-2 h-4 w-4" />
                        Add Profit Center
                      </Button>
                    </div>

                    {profitCenters.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <DollarSign className="h-12 w-12 text-neutral-300 mb-3" />
                        <p className="text-neutral-600">No Profit Centers yet.</p>
                        <p className="text-sm text-neutral-500">Start by adding one.</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Code</TableHead>
                            <TableHead>Currency</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Status</TableHead>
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
                                <Badge>{pc.status}</Badge>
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
                      <Label>Tax Identifiers</Label>
                      <Input placeholder="GST Number" />
                      <Input placeholder="VAT Number" />
                      <Input placeholder="PAN Number" />
                    </div>
                    <div className="space-y-2">
                      <Label>Financial Year</Label>
                      <Input type="date" placeholder="Start Date" />
                      <Input type="date" placeholder="End Date" />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="documents" className="mt-0">
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <FileText className="h-12 w-12 text-neutral-300 mb-3" />
                    <p className="text-neutral-600">No documents uploaded yet.</p>
                    <Button variant="outline" className="mt-4">
                      Upload Document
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
                              <span className="text-neutral-900">Last modified by {organization.lastModifiedBy}</span>
                            </p>
                            <p className="text-xs text-neutral-500">{formatDate(organization.lastModifiedOn)}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="h-4 w-4 text-neutral-400 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="text-neutral-900">Created by {organization.createdBy}</span>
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
              Cancel
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSave}>
                Save & New
              </Button>
              <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                Save & Close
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
