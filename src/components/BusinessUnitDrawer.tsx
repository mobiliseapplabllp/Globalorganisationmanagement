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
import { useLanguage } from '../contexts/LanguageContext';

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
  const { t, dir } = useLanguage();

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
      toast.error(t('toast.businessUnitCodeInvalid'));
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
    toast.success(businessUnit ? t('toast.businessUnitUpdated') : t('toast.businessUnitCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col" dir={dir}>
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-orange-50 to-amber-50">
          <SheetTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-orange-600" />
            {businessUnit ? t('buDrawer.edit') : t('buDrawer.new')} {t('buDrawer.title')}
          </SheetTitle>
          <SheetDescription>
            {businessUnit ? t('buDrawer.editDescription') : t('buDrawer.createDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('buDrawer.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('buDrawer.tabActivityLog')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="buName">{t('buDrawer.businessUnitName')} *</Label>
                    <Input
                      id="buName"
                      value={formData.businessUnitName || ''}
                      onChange={(e) => setFormData({ ...formData, businessUnitName: e.target.value })}
                      placeholder={t('buDrawer.businessUnitNamePlaceholder')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">{t('buDrawer.code')} *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder={t('buDrawer.codePlaceholder')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="head">{t('buDrawer.businessUnitHead')}</Label>
                    <Select
                      value={formData.headId || ''}
                      onValueChange={(value) => setFormData({ ...formData, headId: value })}
                    >
                      <SelectTrigger id="head">
                        <SelectValue placeholder={t('buDrawer.selectHead')} />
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
                    <Label htmlFor="region">{t('buDrawer.region')}</Label>
                    <Select
                      value={formData.region || ''}
                      onValueChange={(value) => setFormData({ ...formData, region: value })}
                    >
                      <SelectTrigger id="region">
                        <SelectValue placeholder={t('buDrawer.selectRegion')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EMEA">{t('buDrawer.regionEMEA')}</SelectItem>
                        <SelectItem value="APAC">{t('buDrawer.regionAPAC')}</SelectItem>
                        <SelectItem value="Americas">{t('buDrawer.regionAmericas')}</SelectItem>
                        <SelectItem value="UK">{t('buDrawer.regionUK')}</SelectItem>
                        <SelectItem value="Europe">{t('buDrawer.regionEurope')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t('buDrawer.description')}</Label>
                  <Textarea
                    id="description"
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder={t('buDrawer.descriptionPlaceholder')}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">{t('buDrawer.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder={t('buDrawer.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {businessUnit && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('buDrawer.createdBy')}</p>
                      <p className="text-neutral-900">{businessUnit.createdBy}</p>
                      <p className="text-xs text-neutral-500">{businessUnit.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('buDrawer.lastModifiedBy')}</p>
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
            {t('buDrawer.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700">
            {t('buDrawer.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}