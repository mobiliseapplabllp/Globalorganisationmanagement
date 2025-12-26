import { useState, useEffect } from 'react';
import { Department } from '../types';
import { mockUsers } from '../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Users, Info, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import { useLanguage } from '../contexts/LanguageContext';

interface DepartmentDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  department: Department | null;
  onSave: (department: Department) => void;
}

export function DepartmentDrawer({
  open,
  onOpenChange,
  department,
  onSave,
}: DepartmentDrawerProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<Department>>({});

  useEffect(() => {
    if (department) {
      setFormData(department);
    } else {
      setFormData({
        status: 'Active',
        departmentName: '',
        code: '',
        headId: '',
        function: '',
        description: '',
      });
    }
  }, [department, open]);

  const handleSave = () => {
    // Validate form data
    const validation = validateFormData(formData, ['departmentName', 'code']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error(t('validation.alphanumeric'));
      return;
    }

    const savedDept: Department = {
      ...formData,
      id: formData.id || `DEPT${Date.now()}`,
      departmentName: sanitizeInput(formData.departmentName || ''),
      code: sanitizeInput(formData.code || ''),
      headId: formData.headId || '',
      function: sanitizeInput(formData.function || ''),
      description: sanitizeInput(formData.description || ''),
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || new Date().toISOString(),
      lastModifiedBy: 'John Smith',
      lastModifiedOn: new Date().toISOString(),
    } as Department;

    onSave(savedDept);
    toast.success(department ? t('message.updateSuccess') : t('message.createSuccess'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-cyan-50">
          <SheetTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            {department ? t('deptDrawer.edit') : t('deptDrawer.new')} {t('deptDrawer.title')}
          </SheetTitle>
          <SheetDescription>
            {department ? t('deptDrawer.editDescription') : t('deptDrawer.createDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('deptDrawer.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('deptDrawer.tabActivityLog')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="deptName">{t('deptDrawer.departmentName')} *</Label>
                    <Input
                      id="deptName"
                      value={formData.departmentName || ''}
                      onChange={(e) => setFormData({ ...formData, departmentName: e.target.value })}
                      placeholder={t('deptDrawer.departmentNamePlaceholder')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">{t('deptDrawer.departmentCode')} *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder={t('deptDrawer.codePlaceholder')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="head">{t('deptDrawer.departmentHead')}</Label>
                    <Select
                      value={formData.headId || ''}
                      onValueChange={(value) => setFormData({ ...formData, headId: value })}
                    >
                      <SelectTrigger id="head">
                        <SelectValue placeholder={t('deptDrawer.selectHead')} />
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
                    <Label htmlFor="function">{t('deptDrawer.function')}</Label>
                    <Select
                      value={formData.function || ''}
                      onValueChange={(value) => setFormData({ ...formData, function: value })}
                    >
                      <SelectTrigger id="function">
                        <SelectValue placeholder={t('deptDrawer.selectFunction')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Operations">{t('deptDrawer.functionOperations')}</SelectItem>
                        <SelectItem value="Sales">{t('deptDrawer.functionSales')}</SelectItem>
                        <SelectItem value="Marketing">{t('deptDrawer.functionMarketing')}</SelectItem>
                        <SelectItem value="HR">{t('deptDrawer.functionHR')}</SelectItem>
                        <SelectItem value="Finance">{t('deptDrawer.functionFinance')}</SelectItem>
                        <SelectItem value="IT">{t('deptDrawer.functionIT')}</SelectItem>
                        <SelectItem value="Support">{t('deptDrawer.functionSupport')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t('deptDrawer.description')}</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={t('deptDrawer.descriptionPlaceholder')}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">{t('deptDrawer.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder={t('deptDrawer.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {department && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('deptDrawer.createdBy')}</p>
                      <p className="text-neutral-900">{department.createdBy}</p>
                      <p className="text-xs text-neutral-500">{department.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('deptDrawer.lastModifiedBy')}</p>
                      <p className="text-neutral-900">{department.lastModifiedBy}</p>
                      <p className="text-xs text-neutral-500">{department.lastModifiedOn}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-blue-50 to-cyan-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('deptDrawer.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
            {t('deptDrawer.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}