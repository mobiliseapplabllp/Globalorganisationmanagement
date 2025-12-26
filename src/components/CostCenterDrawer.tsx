import { useState, useEffect } from 'react';
import { CostCenter } from '../types';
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
import { Building2, DollarSign, Briefcase, Info, Wallet, Clock } from 'lucide-react';
import { getStatusVariant, generateId, getStatusTranslationKey } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import { mockUsers } from '../lib/mockData';
import { useLanguage } from '../contexts/LanguageContext';

interface CostCenterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  costCenter: CostCenter | null;
  profitCenterId?: string;
  onSave?: (costCenter: CostCenter) => void;
}

export function CostCenterDrawer({
  open,
  onOpenChange,
  costCenter,
  profitCenterId,
  onSave,
}: CostCenterDrawerProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<CostCenter>>({});

  useEffect(() => {
    if (costCenter) {
      setFormData(costCenter);
    } else {
      setFormData({
        status: 'Active',
        costCategory: 'OPEX',
        budgetAllocation: 0,
        documents: [],
        profitCenterId: profitCenterId || '',
      });
    }
  }, [costCenter, profitCenterId]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['costCenterName', 'code', 'profitCenterId', 'function'], t);
    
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
    const savedCostCenter: CostCenter = {
      ...formData,
      id: formData.id || generateId('CC'),
      costCenterName: sanitizeInput(formData.costCenterName || ''),
      code: sanitizeInput(formData.code || ''),
      profitCenterId: formData.profitCenterId || '',
      organizationId: formData.organizationId || '',
      function: sanitizeInput(formData.function || ''),
      budgetAllocation: formData.budgetAllocation || 0,
      startDate: formData.startDate || '',
      costCategory: formData.costCategory || 'OPEX',
      responsiblePersonId: formData.responsiblePersonId || '',
      expenseRules: sanitizeInput(formData.expenseRules || ''),
      documents: formData.documents || [],
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || now,
      lastModifiedBy: 'John Smith',
      lastModifiedOn: now,
    } as CostCenter;

    if (onSave) {
      onSave(savedCostCenter);
    }
    toast.success(t(costCenter ? 'toast.costCenterUpdated' : 'toast.costCenterCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        className="w-[80vw] p-0 flex flex-col" 
        side="right"
        aria-labelledby="cost-center-drawer-title"
        aria-describedby="cost-center-drawer-description"
      >
        <SheetHeader className="px-6 py-3 border-b bg-gradient-to-r from-purple-50 to-pink-50">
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
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  Cost Center
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center justify-between mt-2">
            <div>
              <SheetTitle id="cost-center-drawer-title">
                {costCenter?.costCenterName || t('ccDrawer.title')}
              </SheetTitle>
              <SheetDescription id="cost-center-drawer-description">
                {costCenter ? t('ccDrawer.editDescription') : t('ccDrawer.createDescription')}
              </SheetDescription>
            </div>
            {costCenter && (
              <div className="flex items-center gap-2">
                <Badge variant="outline">{costCenter.code}</Badge>
                <Badge variant={getStatusVariant(costCenter.status)}>{t(getStatusTranslationKey(costCenter.status))}</Badge>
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
              <TabsTrigger value="budget">
                <Wallet className="h-4 w-4 mr-2" />
                Budget & Expenses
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
                    <Label htmlFor="ccName">Cost Center Name *</Label>
                    <Input
                      id="ccName"
                      value={formData.costCenterName || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, costCenterName: e.target.value })
                      }
                      placeholder="Enter cost center name"
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ccCode">Code *</Label>
                    <Input
                      id="ccCode"
                      value={formData.code || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, code: e.target.value })
                      }
                      placeholder="CC-CODE"
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="function">Function *</Label>
                    <Input
                      id="function"
                      value={formData.function || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, function: e.target.value })
                      }
                      placeholder="e.g., Engineering, Marketing"
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Cost Category</Label>
                    <Select 
                      value={formData.costCategory || ''} 
                      onValueChange={(value: any) =>
                        setFormData({ ...formData, costCategory: value })
                      }
                    >
                      <SelectTrigger id="category" className="bg-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Fixed">Fixed</SelectItem>
                        <SelectItem value="Variable">Variable</SelectItem>
                        <SelectItem value="CAPEX">CAPEX</SelectItem>
                        <SelectItem value="OPEX">OPEX</SelectItem>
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
                  <Label htmlFor="responsible">Responsible Person</Label>
                  <Select
                    value={formData.responsiblePersonId || ''}
                    onValueChange={(value) =>
                      setFormData({ ...formData, responsiblePersonId: value })
                    }
                  >
                    <SelectTrigger id="responsible" className="bg-white">
                      <SelectValue placeholder="Select responsible person" />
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

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="department">Department ID</Label>
                    <Input
                      id="department"
                      value={formData.departmentId || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, departmentId: e.target.value })
                      }
                      placeholder="Department ID"
                      className="bg-white"
                    />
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
              </TabsContent>

              <TabsContent value="budget" className="mt-0 space-y-4">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Allocation</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">£</span>
                      <Input
                        id="budget"
                        type="number"
                        value={formData.budgetAllocation || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, budgetAllocation: parseFloat(e.target.value) || 0 })
                        }
                        placeholder="0"
                        className="text-2xl bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 p-4 bg-neutral-50 rounded-lg">
                    <div>
                      <p className="text-xs text-neutral-600">Allocated</p>
                      <p className="text-xl text-neutral-900">
                        £{(formData.budgetAllocation || 0).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-600">Spent (YTD)</p>
                      <p className="text-xl text-neutral-900">
                        £{((formData.budgetAllocation || 0) * 0.65).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-600">Remaining</p>
                      <p className="text-xl text-green-600">
                        £{((formData.budgetAllocation || 0) * 0.35).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expenseRules">Expense Rules</Label>
                    <Input
                      id="expenseRules"
                      value={formData.expenseRules || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, expenseRules: e.target.value })
                      }
                      placeholder="e.g., Standard approval workflow"
                      className="bg-white"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="parentCC">Parent Cost Center</Label>
                      <Input
                        id="parentCC"
                        value={formData.parentCostCenterId || ''}
                        onChange={(e) =>
                          setFormData({ ...formData, parentCostCenterId: e.target.value })
                        }
                        placeholder="Parent CC ID"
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
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {costCenter && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{costCenter.createdBy}</p>
                      <p className="text-xs text-neutral-500">{costCenter.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{costCenter.lastModifiedBy}</p>
                      <p className="text-xs text-neutral-500">{costCenter.lastModifiedOn}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button 
            onClick={handleSave}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            Save Changes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}