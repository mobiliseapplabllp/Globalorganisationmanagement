import { useState, useEffect } from 'react';
import { Globe, Map, MapPin, Plus, Search, Upload, Download, Edit, Trash2, MoreVertical, CheckCircle, AlertTriangle, Activity, Info, Clock } from 'lucide-react';
import { Country, State, City } from '../types';
import { mockCountries, mockStates, mockCities } from '../lib/mockData';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MicroDashboard } from './MicroDashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { getStatusVariant, exportToJSON, filterBySearch, getStatusTranslationKey } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { Checkbox } from './ui/checkbox';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useLanguage } from '../contexts/LanguageContext';

type GeographicView = 'countries' | 'states' | 'cities';

interface CountryDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  country: Country | null;
  onSave: (country: Country) => void;
}

interface StateDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: State | null;
  onSave: (state: State) => void;
  countries: Country[];
}

interface CityDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  city: City | null;
  onSave: (city: City) => void;
  countries: Country[];
  states: State[];
}

function CountryDrawer({ open, onOpenChange, country, onSave }: CountryDrawerProps) {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState<Partial<Country>>(country || {});
  
  // Update formData when country prop changes (fix for edit mode)
  useEffect(() => {
    if (country) {
      setFormData(country);
    } else {
      setFormData({
        status: 'Active',
        countryName: '',
        countryCode: '',
        isoAlpha2: '',
        isoAlpha3: '',
        currency: '',
        timezone: '',
        taxIdentifierType: '',
        defaultLanguage: '',
        region: '',
      });
    }
  }, [country, open]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['countryName']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Validate code format
    if (formData.countryCode && !isValidCode(formData.countryCode)) {
      toast.error(t('toast.codeInvalid'));
      return;
    }

    const sanitizedData = {
      ...formData,
      id: formData.id || `C${Date.now()}`,
      countryName: sanitizeInput(formData.countryName || ''),
      countryCode: sanitizeInput(formData.countryCode || ''),
      region: sanitizeInput(formData.region || ''),
      taxIdentifierType: sanitizeInput(formData.taxIdentifierType || ''),
      defaultLanguage: sanitizeInput(formData.defaultLanguage || ''),
      timezone: sanitizeInput(formData.timezone || ''),
      status: formData.status || 'Active',
    };

    onSave(sanitizedData as Country);
    toast.success(t(country ? 'toast.countryUpdated' : 'toast.countryCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
          <SheetTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-600" />
            {country ? t('geo.editCountry') : t('geo.newCountry')}
          </SheetTitle>
          <SheetDescription>
            {country ? t('geo.editCountryDescription') : t('geo.addCountryDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('geo.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('geo.tabActivity')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="countryName">{t('geo.label.countryNameRequired')}</Label>
                    <Input
                      id="countryName"
                      value={formData.countryName || ''}
                      onChange={(e) => setFormData({ ...formData, countryName: e.target.value })}
                      placeholder={t('geo.placeholder.countryName')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="countryCode">{t('geo.label.countryCode')}</Label>
                    <Input
                      id="countryCode"
                      value={formData.countryCode || ''}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.countryCode')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="isoAlpha2">{t('geo.label.isoAlpha2')}</Label>
                    <Input
                      id="isoAlpha2"
                      value={formData.isoAlpha2 || ''}
                      onChange={(e) => setFormData({ ...formData, isoAlpha2: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.isoAlpha2')}
                      maxLength={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="isoAlpha3">{t('geo.label.isoAlpha3')}</Label>
                    <Input
                      id="isoAlpha3"
                      value={formData.isoAlpha3 || ''}
                      onChange={(e) => setFormData({ ...formData, isoAlpha3: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.isoAlpha3')}
                      maxLength={3}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="currency">{t('geo.label.currency')}</Label>
                    <Select
                      value={formData.currency || ''}
                      onValueChange={(value) => setFormData({ ...formData, currency: value })}
                    >
                      <SelectTrigger id="currency">
                        <SelectValue placeholder={t('geo.placeholder.selectCurrency')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GBP">{t('geo.currency.gbp')}</SelectItem>
                        <SelectItem value="USD">{t('geo.currency.usd')}</SelectItem>
                        <SelectItem value="EUR">{t('geo.currency.eur')}</SelectItem>
                        <SelectItem value="INR">{t('geo.currency.inr')}</SelectItem>
                        <SelectItem value="JPY">{t('geo.currency.jpy')}</SelectItem>
                        <SelectItem value="CNY">{t('geo.currency.cny')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">{t('geo.label.timezone')}</Label>
                    <Input
                      id="timezone"
                      value={formData.timezone || ''}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      placeholder={t('geo.placeholder.timezone')}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="taxType">{t('geo.label.taxIdentifierType')}</Label>
                    <Input
                      id="taxType"
                      value={formData.taxIdentifierType || ''}
                      onChange={(e) => setFormData({ ...formData, taxIdentifierType: e.target.value })}
                      placeholder={t('geo.placeholder.taxType')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">{t('geo.label.defaultLanguage')}</Label>
                    <Input
                      id="language"
                      value={formData.defaultLanguage || ''}
                      onChange={(e) => setFormData({ ...formData, defaultLanguage: e.target.value })}
                      placeholder={t('geo.placeholder.language')}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="region">{t('geo.label.region')}</Label>
                    <Input
                      id="region"
                      value={formData.region || ''}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder={t('geo.placeholder.region')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">{t('geo.label.status')}</Label>
                    <Select
                      value={formData.status || 'Active'}
                      onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger id="status">
                        <SelectValue placeholder={t('geo.placeholder.selectStatus')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">{t('status.active')}</SelectItem>
                        <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {country && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.createdBy')}</p>
                      <p className="text-neutral-900">{country.createdBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{country.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.lastModifiedBy')}</p>
                      <p className="text-neutral-900">{country.lastModifiedBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{country.lastModifiedOn || new Date().toISOString()}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('geo.action.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
            {t('geo.action.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function StateDrawer({ open, onOpenChange, state, onSave, countries }: StateDrawerProps) {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState<Partial<State>>(state || {});
  
  // Update formData when state prop changes (fix for edit mode)
  useEffect(() => {
    if (state) {
      setFormData(state);
    } else {
      setFormData({
        status: 'Active',
        stateName: '',
        stateCode: '',
        countryId: '',
        region: '',
        taxCode: '',
        zoneId: '',
      });
    }
  }, [state, open]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['stateName', 'countryId']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Validate code format
    if (formData.stateCode && !isValidCode(formData.stateCode)) {
      toast.error(t('toast.codeInvalid'));
      return;
    }

    const sanitizedData = {
      ...formData,
      id: formData.id || `S${Date.now()}`,
      stateName: sanitizeInput(formData.stateName || ''),
      stateCode: sanitizeInput(formData.stateCode || ''),
      region: sanitizeInput(formData.region || ''),
      taxCode: sanitizeInput(formData.taxCode || ''),
      zoneId: sanitizeInput(formData.zoneId || ''),
      status: formData.status || 'Active',
    };

    onSave(sanitizedData as State);
    toast.success(t(state ? 'toast.stateUpdated' : 'toast.stateCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
          <SheetTitle className="flex items-center gap-2">
            <Map className="h-5 w-5 text-green-600" />
            {state ? t('geo.editState') : t('geo.newState')}
          </SheetTitle>
          <SheetDescription>
            {state ? t('geo.editStateDescription') : t('geo.addStateDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('geo.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('geo.tabActivity')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stateName">{t('geo.label.stateNameRequired')}</Label>
                    <Input
                      id="stateName"
                      value={formData.stateName || ''}
                      onChange={(e) => setFormData({ ...formData, stateName: e.target.value })}
                      placeholder={t('geo.placeholder.stateName')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stateCode">{t('geo.label.stateCode')}</Label>
                    <Input
                      id="stateCode"
                      value={formData.stateCode || ''}
                      onChange={(e) => setFormData({ ...formData, stateCode: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.stateCode')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="country">{t('geo.label.countryRequired')}</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                    >
                      <SelectTrigger id="country">
                        <SelectValue placeholder={t('geo.placeholder.selectCountry')} />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country.id} value={country.id}>
                            {country.countryName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="region">{t('geo.label.region')}</Label>
                    <Input
                      id="region"
                      value={formData.region || ''}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder={t('geo.placeholder.regionState')}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="taxCode">{t('geo.label.taxCode')}</Label>
                    <Input
                      id="taxCode"
                      value={formData.taxCode || ''}
                      onChange={(e) => setFormData({ ...formData, taxCode: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.taxCode')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zoneId">{t('geo.label.zoneId')}</Label>
                    <Input
                      id="zoneId"
                      value={formData.zoneId || ''}
                      onChange={(e) => setFormData({ ...formData, zoneId: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.zoneId')}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">{t('geo.label.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder={t('geo.placeholder.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {state && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.createdBy')}</p>
                      <p className="text-neutral-900">{state.createdBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{state.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.lastModifiedBy')}</p>
                      <p className="text-neutral-900">{state.lastModifiedBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{state.lastModifiedOn || new Date().toISOString()}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('geo.action.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            {t('geo.action.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function CityDrawer({ open, onOpenChange, city, onSave, countries, states }: CityDrawerProps) {
  const { t, dir } = useLanguage();
  const [formData, setFormData] = useState<Partial<City>>(city || {});
  
  // Update formData when city prop changes (fix for edit mode)
  useEffect(() => {
    if (city) {
      setFormData(city);
    } else {
      setFormData({
        status: 'Active',
        cityName: '',
        cityCode: '',
        countryId: '',
        stateId: '',
        postalCode: '',
        timezone: '',
      });
    }
  }, [city, open]);

  const handleSave = () => {
    // Validate required fields
    const validation = validateFormData(formData, ['cityName', 'countryId', 'stateId']);
    
    if (!validation.isValid) {
      validation.errors.forEach(error => toast.error(error));
      return;
    }

    // Validate code format
    if (formData.cityCode && !isValidCode(formData.cityCode)) {
      toast.error(t('toast.codeInvalid'));
      return;
    }

    const sanitizedData = {
      ...formData,
      id: formData.id || `CT${Date.now()}`,
      cityName: sanitizeInput(formData.cityName || ''),
      cityCode: sanitizeInput(formData.cityCode || ''),
      postalCode: sanitizeInput(formData.postalCode || ''),
      timezone: sanitizeInput(formData.timezone || ''),
      status: formData.status || 'Active',
    };

    onSave(sanitizedData as City);
    toast.success(t(city ? 'toast.cityUpdated' : 'toast.cityCreated'));
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <SheetTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-purple-600" />
            {city ? t('geo.editCity') : t('geo.newCity')}
          </SheetTitle>
          <SheetDescription>
            {city ? t('geo.editCityDescription') : t('geo.addCityDescription')}
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="details" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-6 pt-4 border-b">
            <TabsList>
              <TabsTrigger value="details">
                <Info className="h-4 w-4 mr-2" />
                {t('geo.tabDetails')}
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Clock className="h-4 w-4 mr-2" />
                {t('geo.tabActivity')}
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="px-6 py-4">
              <TabsContent value="details" className="mt-0 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="cityName">{t('geo.label.cityNameRequired')}</Label>
                    <Input
                      id="cityName"
                      value={formData.cityName || ''}
                      onChange={(e) => setFormData({ ...formData, cityName: e.target.value })}
                      placeholder={t('geo.placeholder.cityName')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cityCode">{t('geo.label.cityCode')}</Label>
                    <Input
                      id="cityCode"
                      value={formData.cityCode || ''}
                      onChange={(e) => setFormData({ ...formData, cityCode: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.cityCode')}
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="cityCountry">{t('geo.label.countryRequired')}</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                    >
                      <SelectTrigger id="cityCountry">
                        <SelectValue placeholder={t('geo.placeholder.selectCountry')} />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country.id} value={country.id}>
                            {country.countryName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cityState">{t('geo.label.stateRequired')}</Label>
                    <Select
                      value={formData.stateId || ''}
                      onValueChange={(value) => setFormData({ ...formData, stateId: value })}
                    >
                      <SelectTrigger id="cityState">
                        <SelectValue placeholder={t('geo.placeholder.selectState')} />
                      </SelectTrigger>
                      <SelectContent>
                        {states.filter(s => !formData.countryId || s.countryId === formData.countryId).map((state) => (
                          <SelectItem key={state.id} value={state.id}>
                            {state.stateName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="postalCode">{t('geo.label.postalCode')}</Label>
                    <Input
                      id="postalCode"
                      value={formData.postalCode || ''}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value.toUpperCase() })}
                      placeholder={t('geo.placeholder.postalCode')}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cityTimezone">{t('geo.label.timezone')}</Label>
                    <Input
                      id="cityTimezone"
                      value={formData.timezone || ''}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      placeholder={t('geo.placeholder.cityTimezone')}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cityStatus">{t('geo.label.status')}</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="cityStatus">
                      <SelectValue placeholder={t('geo.placeholder.selectStatus')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">{t('status.active')}</SelectItem>
                      <SelectItem value="Inactive">{t('status.inactive')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {city && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.createdBy')}</p>
                      <p className="text-neutral-900">{city.createdBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{city.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">{t('geo.activity.lastModifiedBy')}</p>
                      <p className="text-neutral-900">{city.lastModifiedBy || t('geo.activity.system')}</p>
                      <p className="text-xs text-neutral-500">{city.lastModifiedOn || new Date().toISOString()}</p>
                    </div>
                  </div>
                )}
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>

        <div className="border-t px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 flex items-center justify-between">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('geo.action.cancel')}
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
            {t('geo.action.save')}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function GeographicMaster({ view }: { view: GeographicView }) {
  const { t, dir } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState<Country[]>(mockCountries);
  const [states, setStates] = useState<State[]>(mockStates);
  const [cities, setCities] = useState<City[]>(mockCities);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredCountries = filterBySearch(countries, searchTerm, ['countryName', 'countryCode', 'isoAlpha2', 'isoAlpha3']);
  const filteredStates = filterBySearch(states, searchTerm, ['stateName', 'stateCode']);
  const filteredCities = filterBySearch(cities, searchTerm, ['cityName', 'cityCode']);

  const handleAddNew = () => {
    if (view === 'countries') {
      setSelectedCountry(null);
    } else if (view === 'states') {
      setSelectedState(null);
    } else {
      setSelectedCity(null);
    }
    setDrawerOpen(true);
  };

  const handleEdit = (item: Country | State | City) => {
    if (view === 'countries') {
      setSelectedCountry(item as Country);
    } else if (view === 'states') {
      setSelectedState(item as State);
    } else {
      setSelectedCity(item as City);
    }
    setDrawerOpen(true);
  };

  const handleDelete = (id: string) => {
    if (view === 'countries') {
      setCountries(countries.filter(c => c.id !== id));
      toast.success(t('toast.countryDeleted'));
    } else if (view === 'states') {
      setStates(states.filter(s => s.id !== id));
      toast.success(t('toast.stateDeleted'));
    } else {
      setCities(cities.filter(c => c.id !== id));
      toast.success(t('toast.cityDeleted'));
    }
  };

  const handleSave = (item: Country | State | City) => {
    if (view === 'countries') {
      const country = item as Country;
      const exists = countries.find(c => c.id === country.id);
      if (exists) {
        setCountries(countries.map(c => c.id === country.id ? country : c));
        toast.success(t('toast.countryUpdated'));
      } else {
        setCountries([...countries, { ...country, id: `C${Date.now()}` }]);
        toast.success(t('toast.countryCreated'));
      }
    } else if (view === 'states') {
      const state = item as State;
      const exists = states.find(s => s.id === state.id);
      if (exists) {
        setStates(states.map(s => s.id === state.id ? state : s));
        toast.success(t('toast.stateUpdated'));
      } else {
        setStates([...states, { ...state, id: `S${Date.now()}` }]);
        toast.success(t('toast.stateCreated'));
      }
    } else {
      const city = item as City;
      const exists = cities.find(c => c.id === city.id);
      if (exists) {
        setCities(cities.map(c => c.id === city.id ? city : c));
        toast.success(t('toast.cityUpdated'));
      } else {
        setCities([...cities, { ...city, id: `CT${Date.now()}` }]);
        toast.success(t('toast.cityCreated'));
      }
    }
  };

  const handleExport = () => {
    if (view === 'countries') {
      exportToJSON(selectedIds.length > 0 ? countries.filter(c => selectedIds.includes(c.id)) : countries, 'countries');
    } else if (view === 'states') {
      exportToJSON(selectedIds.length > 0 ? states.filter(s => selectedIds.includes(s.id)) : states, 'states');
    } else {
      exportToJSON(selectedIds.length > 0 ? cities.filter(c => selectedIds.includes(c.id)) : cities, 'cities');
    }
    toast.success(t('toast.exportCompleted'));
  };

  const handleImport = () => {
    toast.success(t('toast.importInitiated'));
  };

  const getIcon = () => {
    if (view === 'countries') return <Globe className="h-6 w-6 text-white" />;
    if (view === 'states') return <Map className="h-6 w-6 text-white" />;
    return <MapPin className="h-6 w-6 text-white" />;
  };

  const getTitle = () => {
    if (view === 'countries') return t('geo.countriesTitle');
    if (view === 'states') return t('geo.statesTitle');
    return t('geo.citiesTitle');
  };

  return (
    <div className="h-full overflow-auto">
      <div className="border-b bg-gradient-to-r from-white via-neutral-50 to-white px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-3 rounded-xl shadow-md">
              {getIcon()}
            </div>
            <div>
              <h2 className="text-neutral-900">{getTitle()}</h2>
              <p className="text-sm text-neutral-600">
                {t('geo.description')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleImport}>
              <Upload className="mr-2 h-4 w-4" />
              {t('geo.action.import')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              {t('geo.action.export')}
            </Button>
            <Button onClick={handleAddNew} className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
              <Plus className="mr-2 h-4 w-4" />
              {t('geo.action.addNew')}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder={t('geo.action.search', { title: getTitle().toLowerCase() })}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>
          {selectedIds.length > 0 && (
            <Badge variant="secondary" className="bg-teal-100 text-teal-800">
              {selectedIds.length} {t('geo.selected')}
            </Badge>
          )}
        </div>
      </div>

      <MicroDashboard
        stats={
          view === 'countries'
            ? [
                {
                  label: t('geo.stats.totalCountries'),
                  value: countries.length,
                  icon: Globe,
                  trend: { value: 2, isPositive: true },
                  color: 'blue',
                },
                {
                  label: t('geo.stats.active'),
                  value: countries.filter(c => c.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: t('geo.stats.inactive'),
                  value: countries.filter(c => c.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: t('geo.stats.regions'),
                  value: new Set(countries.map(c => c.region)).size,
                  icon: Activity,
                  color: 'purple',
                },
              ]
            : view === 'states'
            ? [
                {
                  label: t('geo.stats.totalStates'),
                  value: states.length,
                  icon: Map,
                  trend: { value: 5, isPositive: true },
                  color: 'teal',
                },
                {
                  label: t('geo.stats.active'),
                  value: states.filter(s => s.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: t('geo.stats.inactive'),
                  value: states.filter(s => s.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: t('geo.stats.countries'),
                  value: new Set(states.map(s => s.countryId)).size,
                  icon: Globe,
                  color: 'indigo',
                },
              ]
            : [
                {
                  label: t('geo.stats.totalCities'),
                  value: cities.length,
                  icon: MapPin,
                  trend: { value: 8, isPositive: true },
                  color: 'pink',
                },
                {
                  label: t('geo.stats.active'),
                  value: cities.filter(c => c.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: t('geo.stats.inactive'),
                  value: cities.filter(c => c.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: t('geo.stats.states'),
                  value: new Set(cities.map(c => c.stateId)).size,
                  icon: Map,
                  color: 'purple',
                },
              ]
        }
      />

      <div>
        {view === 'countries' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>{t('geo.table.countryName')}</TableHead>
                <TableHead>{t('geo.table.code')}</TableHead>
                <TableHead>{t('geo.table.isoAlpha')}</TableHead>
                <TableHead>{t('geo.table.currency')}</TableHead>
                <TableHead>{t('geo.table.timezone')}</TableHead>
                <TableHead>{t('geo.table.taxIdType')}</TableHead>
                <TableHead>{t('geo.table.region')}</TableHead>
                <TableHead>{t('geo.table.status')}</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCountries.map((country) => (
                <TableRow
                  key={country.id}
                  className="hover:bg-neutral-50"
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="text-neutral-900">{country.countryName}</TableCell>
                  <TableCell className="text-neutral-600">{country.countryCode}</TableCell>
                  <TableCell className="text-neutral-600">
                    {country.isoAlpha2} / {country.isoAlpha3}
                  </TableCell>
                  <TableCell className="text-neutral-600">{country.currency}</TableCell>
                  <TableCell className="text-neutral-600 text-sm">{country.timezone}</TableCell>
                  <TableCell className="text-neutral-600">{country.taxIdentifierType}</TableCell>
                  <TableCell className="text-neutral-600">{country.region || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(country.status)}>{t(getStatusTranslationKey(country.status))}</Badge>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(country)}>
                          <Edit className="mr-2 h-4 w-4" />
                          {t('geo.action.edit')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(country.id)} className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t('geo.action.delete')}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {view === 'states' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>{t('geo.table.stateName')}</TableHead>
                <TableHead>{t('geo.table.code')}</TableHead>
                <TableHead>{t('geo.table.country')}</TableHead>
                <TableHead>{t('geo.table.region')}</TableHead>
                <TableHead>{t('geo.table.taxCode')}</TableHead>
                <TableHead>{t('geo.table.zoneId')}</TableHead>
                <TableHead>{t('geo.table.status')}</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStates.map((state) => {
                const country = countries.find(c => c.id === state.countryId);
                return (
                  <TableRow key={state.id} className="hover:bg-neutral-50">
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell className="text-neutral-900">{state.stateName}</TableCell>
                    <TableCell className="text-neutral-600">{state.stateCode}</TableCell>
                    <TableCell className="text-neutral-600">{country?.countryName || state.countryId}</TableCell>
                    <TableCell className="text-neutral-600">{state.region || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{state.taxCode || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{state.zoneId || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(state.status)}>{t(getStatusTranslationKey(state.status))}</Badge>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(state)}>
                            <Edit className="mr-2 h-4 w-4" />
                            {t('geo.action.edit')}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(state.id)} className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            {t('geo.action.delete')}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}

        {view === 'cities' && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>{t('geo.table.cityName')}</TableHead>
                <TableHead>{t('geo.table.code')}</TableHead>
                <TableHead>{t('geo.table.state')}</TableHead>
                <TableHead>{t('geo.table.country')}</TableHead>
                <TableHead>{t('geo.table.postalCode')}</TableHead>
                <TableHead>{t('geo.table.timezone')}</TableHead>
                <TableHead>{t('geo.table.status')}</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCities.map((city) => {
                const state = states.find(s => s.id === city.stateId);
                const country = countries.find(c => c.id === city.countryId);
                return (
                  <TableRow key={city.id} className="hover:bg-neutral-50">
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell className="text-neutral-900">{city.cityName}</TableCell>
                    <TableCell className="text-neutral-600">{city.cityCode || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{state?.stateName || city.stateId}</TableCell>
                    <TableCell className="text-neutral-600">{country?.countryName || city.countryId}</TableCell>
                    <TableCell className="text-neutral-600">{city.postalCode || '-'}</TableCell>
                    <TableCell className="text-neutral-600 text-sm">{city.timezone || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(city.status)}>{t(getStatusTranslationKey(city.status))}</Badge>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(city)}>
                            <Edit className="mr-2 h-4 w-4" />
                            {t('geo.action.edit')}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(city.id)} className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            {t('geo.action.delete')}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>

      {view === 'countries' && (
        <CountryDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          country={selectedCountry}
          onSave={handleSave}
        />
      )}

      {view === 'states' && (
        <StateDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          state={selectedState}
          onSave={handleSave}
          countries={countries}
        />
      )}

      {view === 'cities' && (
        <CityDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          city={selectedCity}
          onSave={handleSave}
          countries={countries}
          states={states}
        />
      )}
    </div>
  );
}
