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
import { getStatusVariant, exportToJSON, filterBySearch } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { Checkbox } from './ui/checkbox';
import { sanitizeInput, isValidCode, validateFormData } from '../lib/securityUtils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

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
      toast.error('Country code must be alphanumeric (2-20 characters)');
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
    toast.success(`Country ${country ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
          <SheetTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-600" />
            {country ? 'Edit' : 'New'} Country
          </SheetTitle>
          <SheetDescription>
            {country ? 'Update country information and regional settings' : 'Add a new country to the geographic master'}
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
                    <Label htmlFor="countryName">Country Name *</Label>
                    <Input
                      id="countryName"
                      value={formData.countryName || ''}
                      onChange={(e) => setFormData({ ...formData, countryName: e.target.value })}
                      placeholder="United Kingdom"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="countryCode">Country Code</Label>
                    <Input
                      id="countryCode"
                      value={formData.countryCode || ''}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value.toUpperCase() })}
                      placeholder="GB"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="isoAlpha2">ISO Alpha-2</Label>
                    <Input
                      id="isoAlpha2"
                      value={formData.isoAlpha2 || ''}
                      onChange={(e) => setFormData({ ...formData, isoAlpha2: e.target.value.toUpperCase() })}
                      placeholder="GB"
                      maxLength={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="isoAlpha3">ISO Alpha-3</Label>
                    <Input
                      id="isoAlpha3"
                      value={formData.isoAlpha3 || ''}
                      onChange={(e) => setFormData({ ...formData, isoAlpha3: e.target.value.toUpperCase() })}
                      placeholder="GBR"
                      maxLength={3}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                      value={formData.currency || ''}
                      onValueChange={(value) => setFormData({ ...formData, currency: value })}
                    >
                      <SelectTrigger id="currency">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                        <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                        <SelectItem value="CNY">CNY - Chinese Yuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Input
                      id="timezone"
                      value={formData.timezone || ''}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      placeholder="Europe/London"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="taxType">Tax Identifier Type</Label>
                    <Input
                      id="taxType"
                      value={formData.taxIdentifierType || ''}
                      onChange={(e) => setFormData({ ...formData, taxIdentifierType: e.target.value })}
                      placeholder="VAT, GST, EIN, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">Default Language</Label>
                    <Input
                      id="language"
                      value={formData.defaultLanguage || ''}
                      onChange={(e) => setFormData({ ...formData, defaultLanguage: e.target.value })}
                      placeholder="English"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="region">Region</Label>
                    <Input
                      id="region"
                      value={formData.region || ''}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder="Europe, Asia, Americas"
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
                </div>
              </TabsContent>

              <TabsContent value="activity" className="mt-0">
                {country && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{country.createdBy || 'System'}</p>
                      <p className="text-xs text-neutral-500">{country.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{country.lastModifiedBy || 'System'}</p>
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
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function StateDrawer({ open, onOpenChange, state, onSave, countries }: StateDrawerProps) {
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
      toast.error('State code must be alphanumeric (2-20 characters)');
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
    toast.success(`State ${state ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-green-50 to-emerald-50">
          <SheetTitle className="flex items-center gap-2">
            <Map className="h-5 w-5 text-green-600" />
            {state ? 'Edit' : 'New'} State / Province
          </SheetTitle>
          <SheetDescription>
            {state ? 'Update state/province details and regional settings' : 'Add a new state or province'}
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
                    <Label htmlFor="stateName">State Name *</Label>
                    <Input
                      id="stateName"
                      value={formData.stateName || ''}
                      onChange={(e) => setFormData({ ...formData, stateName: e.target.value })}
                      placeholder="California"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stateCode">State Code</Label>
                    <Input
                      id="stateCode"
                      value={formData.stateCode || ''}
                      onChange={(e) => setFormData({ ...formData, stateCode: e.target.value.toUpperCase() })}
                      placeholder="CA"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="country">Country *</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                    >
                      <SelectTrigger id="country">
                        <SelectValue placeholder="Select country" />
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
                    <Label htmlFor="region">Region</Label>
                    <Input
                      id="region"
                      value={formData.region || ''}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder="West Coast, Midwest"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="taxCode">Tax Code</Label>
                    <Input
                      id="taxCode"
                      value={formData.taxCode || ''}
                      onChange={(e) => setFormData({ ...formData, taxCode: e.target.value.toUpperCase() })}
                      placeholder="ST-001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zoneId">Zone ID</Label>
                    <Input
                      id="zoneId"
                      value={formData.zoneId || ''}
                      onChange={(e) => setFormData({ ...formData, zoneId: e.target.value.toUpperCase() })}
                      placeholder="ZONE-1"
                    />
                  </div>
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
                {state && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{state.createdBy || 'System'}</p>
                      <p className="text-xs text-neutral-500">{state.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{state.lastModifiedBy || 'System'}</p>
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
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function CityDrawer({ open, onOpenChange, city, onSave, countries, states }: CityDrawerProps) {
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
      toast.error('City code must be alphanumeric (2-20 characters)');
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
    toast.success(`City ${city ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <SheetTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-purple-600" />
            {city ? 'Edit' : 'New'} City
          </SheetTitle>
          <SheetDescription>
            {city ? 'Update city details and location information' : 'Add a new city to the geographic master'}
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
                    <Label htmlFor="cityName">City Name *</Label>
                    <Input
                      id="cityName"
                      value={formData.cityName || ''}
                      onChange={(e) => setFormData({ ...formData, cityName: e.target.value })}
                      placeholder="Los Angeles"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cityCode">City Code</Label>
                    <Input
                      id="cityCode"
                      value={formData.cityCode || ''}
                      onChange={(e) => setFormData({ ...formData, cityCode: e.target.value.toUpperCase() })}
                      placeholder="LA"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="cityCountry">Country *</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                    >
                      <SelectTrigger id="cityCountry">
                        <SelectValue placeholder="Select country" />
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
                    <Label htmlFor="cityState">State / Province *</Label>
                    <Select
                      value={formData.stateId || ''}
                      onValueChange={(value) => setFormData({ ...formData, stateId: value })}
                    >
                      <SelectTrigger id="cityState">
                        <SelectValue placeholder="Select state" />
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
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input
                      id="postalCode"
                      value={formData.postalCode || ''}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value.toUpperCase() })}
                      placeholder="90001"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cityTimezone">Timezone</Label>
                    <Input
                      id="cityTimezone"
                      value={formData.timezone || ''}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      placeholder="America/Los_Angeles"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cityStatus">Status</Label>
                  <Select
                    value={formData.status || 'Active'}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger id="cityStatus">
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
                {city && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{city.createdBy || 'System'}</p>
                      <p className="text-xs text-neutral-500">{city.createdOn || new Date().toISOString()}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
                      <p className="text-neutral-900">{city.lastModifiedBy || 'System'}</p>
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

export function GeographicMaster({ view }: { view: GeographicView }) {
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
      toast.success('Country deleted successfully');
    } else if (view === 'states') {
      setStates(states.filter(s => s.id !== id));
      toast.success('State deleted successfully');
    } else {
      setCities(cities.filter(c => c.id !== id));
      toast.success('City deleted successfully');
    }
  };

  const handleSave = (item: Country | State | City) => {
    if (view === 'countries') {
      const country = item as Country;
      const exists = countries.find(c => c.id === country.id);
      if (exists) {
        setCountries(countries.map(c => c.id === country.id ? country : c));
        toast.success('Country updated successfully');
      } else {
        setCountries([...countries, { ...country, id: `C${Date.now()}` }]);
        toast.success('Country created successfully');
      }
    } else if (view === 'states') {
      const state = item as State;
      const exists = states.find(s => s.id === state.id);
      if (exists) {
        setStates(states.map(s => s.id === state.id ? state : s));
        toast.success('State updated successfully');
      } else {
        setStates([...states, { ...state, id: `S${Date.now()}` }]);
        toast.success('State created successfully');
      }
    } else {
      const city = item as City;
      const exists = cities.find(c => c.id === city.id);
      if (exists) {
        setCities(cities.map(c => c.id === city.id ? city : c));
        toast.success('City updated successfully');
      } else {
        setCities([...cities, { ...city, id: `CT${Date.now()}` }]);
        toast.success('City created successfully');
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
    toast.success('Export completed successfully');
  };

  const handleImport = () => {
    toast.success('Import initiated - Pending approval (Maker-Checker)');
  };

  const getIcon = () => {
    if (view === 'countries') return <Globe className="h-6 w-6 text-white" />;
    if (view === 'states') return <Map className="h-6 w-6 text-white" />;
    return <MapPin className="h-6 w-6 text-white" />;
  };

  const getTitle = () => {
    if (view === 'countries') return 'Countries';
    if (view === 'states') return 'States / Provinces';
    return 'Cities';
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
                Geographic master data for organizational setup
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleImport}>
              <Upload className="mr-2 h-4 w-4" />
              Import
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button onClick={handleAddNew} className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
              <Plus className="mr-2 h-4 w-4" />
              Add New
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder={`Search ${getTitle().toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>
          {selectedIds.length > 0 && (
            <Badge variant="secondary" className="bg-teal-100 text-teal-800">
              {selectedIds.length} selected
            </Badge>
          )}
        </div>
      </div>

      <MicroDashboard
        stats={
          view === 'countries'
            ? [
                {
                  label: 'Total Countries',
                  value: countries.length,
                  icon: Globe,
                  trend: { value: 2, isPositive: true },
                  color: 'blue',
                },
                {
                  label: 'Active',
                  value: countries.filter(c => c.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: 'Inactive',
                  value: countries.filter(c => c.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: 'Regions',
                  value: new Set(countries.map(c => c.region)).size,
                  icon: Activity,
                  color: 'purple',
                },
              ]
            : view === 'states'
            ? [
                {
                  label: 'Total States',
                  value: states.length,
                  icon: Map,
                  trend: { value: 5, isPositive: true },
                  color: 'teal',
                },
                {
                  label: 'Active',
                  value: states.filter(s => s.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: 'Inactive',
                  value: states.filter(s => s.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: 'Countries',
                  value: new Set(states.map(s => s.countryId)).size,
                  icon: Globe,
                  color: 'indigo',
                },
              ]
            : [
                {
                  label: 'Total Cities',
                  value: cities.length,
                  icon: MapPin,
                  trend: { value: 8, isPositive: true },
                  color: 'pink',
                },
                {
                  label: 'Active',
                  value: cities.filter(c => c.status === 'Active').length,
                  icon: CheckCircle,
                  color: 'green',
                },
                {
                  label: 'Inactive',
                  value: cities.filter(c => c.status === 'Inactive').length,
                  icon: AlertTriangle,
                  color: 'orange',
                },
                {
                  label: 'States',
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
                <TableHead>Country Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>ISO Alpha-2/3</TableHead>
                <TableHead>Currency</TableHead>
                <TableHead>Timezone</TableHead>
                <TableHead>Tax ID Type</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Status</TableHead>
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
                    <Badge variant={getStatusVariant(country.status)}>{country.status}</Badge>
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
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(country.id)} className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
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
                <TableHead>State Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Region</TableHead>
                <TableHead>Tax Code</TableHead>
                <TableHead>Zone ID</TableHead>
                <TableHead>Status</TableHead>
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
                      <Badge variant={getStatusVariant(state.status)}>{state.status}</Badge>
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
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(state.id)} className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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
                <TableHead>City Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Postal Code</TableHead>
                <TableHead>Timezone</TableHead>
                <TableHead>Status</TableHead>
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
                      <Badge variant={getStatusVariant(city.status)}>{city.status}</Badge>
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
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(city.id)} className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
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
