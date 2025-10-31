import { useState, useEffect } from 'react';
import { BusinessUnit } from '../types';
import { mockUsers } from '../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Building, Info, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';

interface BusinessUnitDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  businessUnit: BusinessUnit | null;
  onSave: (businessUnit: BusinessUnit) => void;
}

export function BusinessUnitDrawer({
  open,
  onOpenChange,
  businessUnit,
  onSave,
}: BusinessUnitDrawerProps) {
  const [formData, setFormData] = useState<Partial<BusinessUnit>>({});

  useEffect(() => {
    if (businessUnit) {
      setFormData(businessUnit);
    } else {
      setFormData({
        status: 'Active',
        businessUnitName: '',
        code: '',
        parentOrganizationId: '',
        headId: '',
        region: '',
        description: '',
      });
    }
  }, [businessUnit, open]);

  const handleSave = () => {
    // Validate form data
    const validation = validateFormData(formData, ['businessUnitName', 'code']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error('Business unit code must be alphanumeric (2-20 characters)');
      return;
    }

    const savedBU: BusinessUnit = {
      ...formData,
      id: formData.id || `BU${Date.now()}`,
      businessUnitName: sanitizeInput(formData.businessUnitName || ''),
      code: sanitizeInput(formData.code || ''),
      parentOrganizationId: formData.parentOrganizationId || 'ORG-001',
      headId: formData.headId || '',
      region: sanitizeInput(formData.region || ''),
      description: sanitizeInput(formData.description || ''),
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || new Date().toISOString(),
      lastModifiedBy: 'John Smith',
      lastModifiedOn: new Date().toISOString(),
    } as BusinessUnit;

    onSave(savedBU);
    toast.success(`Business Unit ${businessUnit ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-orange-50 to-amber-50">
          <SheetTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-orange-600" />
            {businessUnit ? 'Edit' : 'New'} Business Unit
          </SheetTitle>
          <SheetDescription>
            {businessUnit ? 'Update business unit information' : 'Create a new business unit'}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                Details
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
                    <Label htmlFor="buName">Business Unit Name *</Label>
                    <Input
                      id="buName"
                      value={formData.businessUnitName || ''}
                      onChange={(e) => setFormData({ ...formData, businessUnitName: e.target.value })}
                      placeholder="Enter business unit name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">Code *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="BU-001"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="head">Business Unit Head</Label>
                    <Select
                      value={formData.headId || ''}
                      onValueChange={(value) => setFormData({ ...formData, headId: value })}
                    >
                      <SelectTrigger id="head">
                        <SelectValue placeholder="Select head" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockUsers.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.name} - {user.role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">Region</Label>
                    <Select
                      value={formData.region || ''}
                      onValueChange={(value) => setFormData({ ...formData, region: value })}
                    >
                      <SelectTrigger id="region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EMEA">EMEA</SelectItem>
                        <SelectItem value="APAC">APAC</SelectItem>
                        <SelectItem value="Americas">Americas</SelectItem>
                        <SelectItem value="UK">UK</SelectItem>
                        <SelectItem value="Europe">Europe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Business unit description and objectives"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {businessUnit && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{businessUnit.createdBy}</p>
                      <p className="text-xs text-neutral-500">{businessUnit.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{businessUnit.lastModifiedBy}</p>
                      <p className="text-xs text-neutral-500">{businessUnit.lastModifiedOn}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-orange-50 to-amber-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700">
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
