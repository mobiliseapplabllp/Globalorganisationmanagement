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
import { useLanguage } from '../contexts/LanguageContext';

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
  const { t, dir } = useLanguage();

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
      toast.error(t('toast.codeInvalid'));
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
    toast.success(designation ? t('toast.designationUpdated') : t('toast.designationCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col" dir={dir}>
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <SheetTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-purple-600" />
            {designation ? t('desigDrawer.edit') : t('desigDrawer.new')} {t('desigDrawer.title')}
          </SheetTitle>
          <SheetDescription>
            {designation ? t('desigDrawer.editDescription') : t('desigDrawer.createDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('desigDrawer.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('desigDrawer.tabActivityLog')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="jobTitle">{t('desigDrawer.jobTitle')} *</Label>
                    <Input
                      id="jobTitle"
                      value={formData.jobTitle || ''}
                      onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                      placeholder={t('desigDrawer.jobTitlePlaceholder')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">{t('desigDrawer.code')} *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder={t('desigDrawer.codePlaceholder')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="gradeLevel">{t('desigDrawer.gradeLevel')}</Label>
                    <Select
                      value={formData.gradeLevel || ''}
                      onValueChange={(value) => setFormData({ ...formData, gradeLevel: value })}
                    >
                      <SelectTrigger id="gradeLevel">
                        <SelectValue placeholder={t('desigDrawer.selectGradeLevel')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="L1">{t('desigDrawer.gradeL1')}</SelectItem>
                        <SelectItem value="L2">{t('desigDrawer.gradeL2')}</SelectItem>
                        <SelectItem value="L3">{t('desigDrawer.gradeL3')}</SelectItem>
                        <SelectItem value="L4">{t('desigDrawer.gradeL4')}</SelectItem>
                        <SelectItem value="L5">{t('desigDrawer.gradeL5')}</SelectItem>
                        <SelectItem value="L6">{t('desigDrawer.gradeL6')}</SelectItem>
                        <SelectItem value="L7">{t('desigDrawer.gradeL7')}</SelectItem>
                        <SelectItem value="L8">{t('desigDrawer.gradeL8')}</SelectItem>
                        <SelectItem value="L9">{t('desigDrawer.gradeL9')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="function">{t('desigDrawer.function')}</Label>
                    <Select
                      value={formData.function || ''}
                      onValueChange={(value) => setFormData({ ...formData, function: value })}
                    >
                      <SelectTrigger id="function">
                        <SelectValue placeholder={t('desigDrawer.selectFunction')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Engineering">{t('desigDrawer.functionEngineering')}</SelectItem>
                        <SelectItem value="Sales">{t('desigDrawer.functionSales')}</SelectItem>
                        <SelectItem value="Marketing">{t('desigDrawer.functionMarketing')}</SelectItem>
                        <SelectItem value="HR">{t('desigDrawer.functionHR')}</SelectItem>
                        <SelectItem value="Finance">{t('desigDrawer.functionFinance')}</SelectItem>
                        <SelectItem value="Operations">{t('desigDrawer.functionOperations')}</SelectItem>
                        <SelectItem value="Support">{t('desigDrawer.functionSupport')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t('desigDrawer.description')}</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={t('desigDrawer.descriptionPlaceholder')}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">{t('desigDrawer.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder={t('desigDrawer.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {designation && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('desigDrawer.createdBy')}</p>
                      <p className="text-neutral-900">{designation.createdBy}</p>
                      <p className="text-xs text-neutral-500">{designation.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('desigDrawer.lastModifiedBy')}</p>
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
            {t('desigDrawer.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            {t('desigDrawer.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}