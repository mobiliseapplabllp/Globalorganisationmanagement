import { useState, useEffect } from 'react';
import { Designation } from '../types';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Briefcase, Info, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';

interface DesignationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  designation: Designation | null;
  onSave: (designation: Designation) => void;
}

export function DesignationDrawer({
  open,
  onOpenChange,
  designation,
  onSave,
}: DesignationDrawerProps) {
  const [formData, setFormData] = useState<Partial<Designation>>({});

  useEffect(() => {
    if (designation) {
      setFormData(designation);
    } else {
      setFormData({
        status: 'Active',
        jobTitle: '',
        code: '',
        gradeLevel: 'L3',
        function: '',
        description: '',
      });
    }
  }, [designation, open]);

  const handleSave = () => {
    // Validate form data
    const validation = validateFormData(formData, ['jobTitle', 'code']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error('Designation code must be alphanumeric (2-20 characters)');
      return;
    }

    const savedDesignation: Designation = {
      ...formData,
      id: formData.id || `DES${Date.now()}`,
      jobTitle: sanitizeInput(formData.jobTitle || ''),
      code: sanitizeInput(formData.code || ''),
      gradeLevel: formData.gradeLevel || 'L3',
      function: sanitizeInput(formData.function || ''),
      description: sanitizeInput(formData.description || ''),
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || new Date().toISOString(),
      lastModifiedBy: 'John Smith',
      lastModifiedOn: new Date().toISOString(),
    } as Designation;

    onSave(savedDesignation);
    toast.success(`Designation ${designation ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <SheetTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-purple-600" />
            {designation ? 'Edit' : 'New'} Designation
          </SheetTitle>
          <SheetDescription>
            {designation ? 'Update job title and role information' : 'Create a new designation'}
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
                    <Label htmlFor="jobTitle">Job Title *</Label>
                    <Input
                      id="jobTitle"
                      value={formData.jobTitle || ''}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder="Senior Software Engineer"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">Code *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="SSE-001"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="gradeLevel">Grade Level</Label>
                    <Select
                      value={formData.gradeLevel || ''}
                      onValueChange={(value) => setFormData({ ...formData, gradeLevel: value })}
                    >
                      <SelectTrigger id="gradeLevel">
                        <SelectValue placeholder="Select grade level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="L1">L1 - Entry Level</SelectItem>
                        <SelectItem value="L2">L2 - Junior</SelectItem>
                        <SelectItem value="L3">L3 - Mid-Level</SelectItem>
                        <SelectItem value="L4">L4 - Senior</SelectItem>
                        <SelectItem value="L5">L5 - Lead</SelectItem>
                        <SelectItem value="L6">L6 - Principal</SelectItem>
                        <SelectItem value="L7">L7 - Director</SelectItem>
                        <SelectItem value="L8">L8 - VP</SelectItem>
                        <SelectItem value="L9">L9 - Executive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="function">Function</Label>
                    <Select
                      value={formData.function || ''}
                      onValueChange={(value) => setFormData({ ...formData, function: value })}
                    >
                      <SelectTrigger id="function">
                        <SelectValue placeholder="Select function" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Sales">Sales</SelectItem>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="HR">HR</SelectItem>
                        <SelectItem value="Finance">Finance</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Support">Support</SelectItem>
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
                    placeholder="Job responsibilities and requirements"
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
                {designation && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{designation.createdBy}</p>
                      <p className="text-xs text-neutral-500">{designation.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{designation.lastModifiedBy}</p>
                      <p className="text-xs text-neutral-500">{designation.lastModifiedOn}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
