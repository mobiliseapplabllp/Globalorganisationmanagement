import { useState, useEffect } from 'react';
import { Location } from '../types';
import { mockCountries, mockStates, mockCities } from '../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { MapPin, Info, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import { useLanguage } from '../contexts/LanguageContext';

interface LocationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  location: Location | null;
  onSave: (location: Location) => void;
}

export function LocationDrawer({
  open,
  onOpenChange,
  location,
  onSave,
}: LocationDrawerProps) {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState<Partial<Location>>({});

  useEffect(() => {
    if (location) {
      setFormData(location);
    } else {
      setFormData({
        status: 'Active',
        locationName: '',
        code: '',
        address: '',
        countryId: '',
        stateId: '',
        cityId: '',
        zipCode: '',
        timezone: '',
        currency: '',
      });
    }
  }, [location, open]);

  const handleSave = () => {
    // Validate form data
    const validation = validateFormData(formData, ['locationName', 'code', 'address']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Additional validation
    if (formData.code && !isValidCode(formData.code)) {
      toast.error(t('toast.locationCodeInvalid'));
      return;
    }

    const savedLocation: Location = {
      ...formData,
      id: formData.id || `LOC${Date.now()}`,
      locationName: sanitizeInput(formData.locationName || ''),
      code: sanitizeInput(formData.code || ''),
      address: sanitizeInput(formData.address || ''),
      countryId: formData.countryId || '',
      stateId: formData.stateId || '',
      cityId: formData.cityId || '',
      zipCode: sanitizeInput(formData.zipCode || ''),
      timezone: formData.timezone || '',
      currency: formData.currency || '',
      status: formData.status || 'Active',
      createdBy: formData.createdBy || 'John Smith',
      createdOn: formData.createdOn || new Date().toISOString(),
      lastModifiedBy: 'John Smith',
      lastModifiedOn: new Date().toISOString(),
    } as Location;

    onSave(savedLocation);
    toast.success(t(location ? 'toast.locationUpdated' : 'toast.locationCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col" dir={dir}>
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-teal-50 to-cyan-50">
          <SheetTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-teal-600" />
            {t(location ? 'locDrawer.edit' : 'locDrawer.new')} {t('locDrawer.title')}
          </SheetTitle>
          <SheetDescription>
            {t(location ? 'locDrawer.editDescription' : 'locDrawer.createDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('locDrawer.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('locDrawer.tabActivityLog')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="locationName">{t('locDrawer.locationName')} *</Label>
                    <Input
                      id="locationName"
                      value={formData.locationName || ''}
                      onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
                      placeholder={t('locDrawer.locationNamePlaceholder')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">{t('locDrawer.code')} *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder={t('locDrawer.codePlaceholder')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">{t('locDrawer.address')} *</Label>
                  <Textarea
                    id="address"
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder={t('locDrawer.addressPlaceholder')}
                    rows={2}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="country">{t('locDrawer.country')}</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value, stateId: '', cityId: '' })}
                    >
                      <SelectTrigger id="country">
                        <SelectValue placeholder={t('locDrawer.selectCountry')} />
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
                    <Label htmlFor="state">{t('locDrawer.stateProvince')}</Label>
                    <Select
                      value={formData.stateId || ''}
                      onValueChange={(value) => setFormData({ ...formData, stateId: value, cityId: '' })}
                    >
                      <SelectTrigger id="state">
                        <SelectValue placeholder={t('locDrawer.selectState')} />
                      </SelectTrigger>
                      <SelectContent>
                        {mockStates
                          .filter(state => !formData.countryId || state.countryId === formData.countryId)
                          .map((state) => (
                            <SelectItem key={state.id} value={state.id}>
                              {state.stateName}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">{t('locDrawer.city')}</Label>
                    <Select
                      value={formData.cityId || ''}
                      onValueChange={(value) => setFormData({ ...formData, cityId: value })}
                    >
                      <SelectTrigger id="city">
                        <SelectValue placeholder={t('locDrawer.selectCity')} />
                      </SelectTrigger>
                      <SelectContent>
                        {mockCities
                          .filter(city => !formData.stateId || city.stateId === formData.stateId)
                          .map((city) => (
                            <SelectItem key={city.id} value={city.id}>
                              {city.cityName}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">{t('locDrawer.zipPostalCode')}</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode || ''}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      placeholder={t('locDrawer.zipPlaceholder')}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">{t('locDrawer.timezone')}</Label>
                    <Select
                      value={formData.timezone || ''}
                      onValueChange={(value) => setFormData({ ...formData, timezone: value })}
                    >
                      <SelectTrigger id="timezone">
                        <SelectValue placeholder={t('locDrawer.selectTimezone')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/London">{t('locDrawer.timezoneGMT')}</SelectItem>
                        <SelectItem value="America/New_York">{t('locDrawer.timezoneEST')}</SelectItem>
                        <SelectItem value="America/Los_Angeles">{t('locDrawer.timezonePST')}</SelectItem>
                        <SelectItem value="Asia/Kolkata">{t('locDrawer.timezoneIST')}</SelectItem>
                        <SelectItem value="Asia/Singapore">{t('locDrawer.timezoneSGT')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currency">{t('locDrawer.currency')}</Label>
                    <Select
                      value={formData.currency || ''}
                      onValueChange={(value) => setFormData({ ...formData, currency: value })}
                    >
                      <SelectTrigger id="currency">
                        <SelectValue placeholder={t('locDrawer.selectCurrency')} />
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

                <div className="space-y-2">
                  <Label htmlFor="status">{t('locDrawer.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder={t('locDrawer.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {location && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('locDrawer.createdBy')}</p>
                      <p className="text-neutral-900">{location.createdBy}</p>
                      <p className="text-xs text-neutral-500">{location.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('locDrawer.lastModifiedBy')}</p>
                      <p className="text-neutral-900">{location.lastModifiedBy}</p>
                      <p className="text-xs text-neutral-500">{location.lastModifiedOn}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-teal-50 to-cyan-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('locDrawer.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
            {t('locDrawer.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}