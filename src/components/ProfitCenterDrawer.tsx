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
import { getStatusVariant, generateId } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';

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
    const validation = validateFormData(formData, ['profitCenterName', 'code', 'organizationId', 'region']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error('Profit Center code must be alphanumeric (2-20 characters)');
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
    toast.success(`Profit Center ${profitCenter ? 'updated' : 'created'} successfully`);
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
                    Organization
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    Profit Center
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center justify-between mt-2">
              <div>
                <SheetTitle>
                  {profitCenter?.profitCenterName || 'Profit Center'}
                </SheetTitle>
                <SheetDescription>
                  {profitCenter ? 'Edit profit center details and manage cost centers' : 'Create a new profit center'}
                </SheetDescription>
              </div>
              {profitCenter && (
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{profitCenter.code}</Badge>
                  <Badge variant={getStatusVariant(profitCenter.status)}>{profitCenter.status}</Badge>
                </div>
              )}
            </div>
          </SheetHeader>

          <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
            <div className="px-6 pt-4 border-b">
              <TabsList>
                <TabsTrigger value="details">
                  <Info className="h-4 w-4 mr-2" />
                  Details
                </TabsTrigger>
                <TabsTrigger value="cost-centers">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Cost Centers
                  {costCenters.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {costCenters.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="financials">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Financials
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
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="pcName">Profit Center Name *</Label>
                      <Input
                        id="pcName"
                        value={formData.profitCenterName || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, profitCenterName: e.target.value })
                        }
                        placeholder="Enter profit center name"
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pcCode">Code *</Label>
                      <Input
                        id="pcCode"
                        value={formData.code || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, code: e.target.value })
                        }
                        placeholder="PC-CODE"
                        className="bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="region">Region *</Label>
                      <Input
                        id="region"
                        value={formData.region || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, region: e.target.value })
                        }
                        placeholder="e.g., EMEA, APAC"
                        className="bg-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">Functional Currency</Label>
                      <Select
                        value={formData.functionalCurrency || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, functionalCurrency: value })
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
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Select
                        value={formData.countryId || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, countryId: value })
                        }
                      >
                        <SelectTrigger id="country" className="bg-white">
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
                      <Label htmlFor="headOwner">Head Owner</Label>
                      <Select
                        value={formData.headOwnerId || ''}
                        onValueChange={(value) =>
                          setFormData({ ...formData, headOwnerId: value })
                        }
                      >
                        <SelectTrigger id="headOwner" className="bg-white">
                          <SelectValue placeholder="Select head owner" />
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
                      <Label htmlFor="method">Costing Method</Label>
                      <Select 
                        value={formData.costingMethod || ''} 
                        onValueChange={(value: any) =>
                          setFormData({ ...formData, costingMethod: value })
                        }
                      >
                        <SelectTrigger id="method" className="bg-white">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Standard">Standard</SelectItem>
                          <SelectItem value="Actual">Actual</SelectItem>
                          <SelectItem value="ABC">ABC</SelectItem>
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
                        <SelectTrigger id="status" className="bg-white">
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

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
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
                      <Label htmlFor="endDate">End Date</Label>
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
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      value={formData.description || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Brief description"
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reportingHierarchy">Reporting Hierarchy</Label>
                    <Input
                      id="reportingHierarchy"
                      value={formData.reportingHierarchy || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, reportingHierarchy: e.target.value })
                      }
                      placeholder="e.g., ORG > REGION > PC"
                      className="bg-white"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="cost-centers" className="mt-0">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-neutral-600">
                        Click on a Cost Center to view its details
                      </p>
                      <Button size="sm">
                        <Briefcase className="mr-2 h-4 w-4" />
                        Add Cost Center
                      </Button>
                    </div>

                    {costCenters.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <Briefcase className="h-12 w-12 text-neutral-300 mb-3" />
                        <p className="text-neutral-600">No Cost Centers yet.</p>
                        <p className="text-sm text-neutral-500">Start by adding one.</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Code</TableHead>
                            <TableHead>Function</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Budget</TableHead>
                            <TableHead>Status</TableHead>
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
                                £{cc.budgetAllocation.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Badge variant={getStatusVariant(cc.status)}>{cc.status}</Badge>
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
                      <Label htmlFor="glMapping">GL Segment Mapping</Label>
                      <Input
                        id="glMapping"
                        value={formData.glSegmentMapping || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, glSegmentMapping: e.target.value })
                        }
                        placeholder="e.g., 1000-2000-3000"
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentPC">Parent Profit Center</Label>
                      <Input
                        id="parentPC"
                        value={formData.parentProfitCenterId || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, parentProfitCenterId: e.target.value })
                        }
                        placeholder="Parent PC ID"
                        className="bg-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessUnit">Business Unit ID</Label>
                      <Input
                        id="businessUnit"
                        value={formData.businessUnitId || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, businessUnitId: e.target.value })
                        }
                        placeholder="Business Unit ID"
                        className="bg-white"
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="mt-0">
                  {profitCenter && (
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="text-neutral-600">Created by</p>
                        <p className="text-neutral-900">{profitCenter.createdBy}</p>
                        <p className="text-xs text-neutral-500">{profitCenter.createdOn}</p>
                      </div>
                      <div className="text-sm">
                        <p className="text-neutral-600">Last modified by</p>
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
              Close
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              Save Changes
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
