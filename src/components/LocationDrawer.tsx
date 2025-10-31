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
      toast.error('Location code must be alphanumeric (2-20 characters)');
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
    toast.success(`Location ${location ? 'updated' : 'created'} successfully`);
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[80vw] sm:w-[540px] p-0 flex flex-col">
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-teal-50 to-cyan-50">
          <SheetTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-teal-600" />
            {location ? 'Edit' : 'New'} Location
          </SheetTitle>
          <SheetDescription>
            {location ? 'Update location information' : 'Create a new office location'}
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
                    <Label htmlFor="locationName">Location Name *</Label>
                    <Input
                      id="locationName"
                      value={formData.locationName || ''}
                      onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
                      placeholder="London Office"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code">Code *</Label>
                    <Input
                      id="code"
                      value={formData.code || ''}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="LOC-001"
                      maxLength={20}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    value={formData.address || ''}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street address, building, floor"
                    rows={2}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Select
                      value={formData.countryId || ''}
                      onValueChange={(value) => setFormData({ ...formData, countryId: value, stateId: '', cityId: '' })}
                    >
                      <SelectTrigger id="country">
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
                    <Label htmlFor="state">State/Province</Label>
                    <Select
                      value={formData.stateId || ''}
                      onValueChange={(value) => setFormData({ ...formData, stateId: value, cityId: '' })}
                    >
                      <SelectTrigger id="state">
                        <SelectValue placeholder="Select state" />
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
                    <Label htmlFor="city">City</Label>
                    <Select
                      value={formData.cityId || ''}
                      onValueChange={(value) => setFormData({ ...formData, cityId: value })}
                    >
                      <SelectTrigger id="city">
                        <SelectValue placeholder="Select city" />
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
                    <Label htmlFor="zipCode">Zip/Postal Code</Label>
                    <Input
                      id="zipCode"
                      value={formData.zipCode || ''}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      placeholder="SW1A 1AA"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select
                      value={formData.timezone || ''}
                      onValueChange={(value) => setFormData({ ...formData, timezone: value })}
                    >
                      <SelectTrigger id="timezone">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/London">Europe/London (GMT)</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                        <SelectItem value="America/Los_Angeles">America/Los_Angeles (PST)</SelectItem>
                        <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                        <SelectItem value="Asia/Singapore">Asia/Singapore (SGT)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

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
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="INR">INR</SelectItem>
                      </SelectContent>
                    </Select>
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
                {location && (
                  <div className="space-y-3">
                    <div className="text-sm">
                      <p className="text-neutral-600">Created by</p>
                      <p className="text-neutral-900">{location.createdBy}</p>
                      <p className="text-xs text-neutral-500">{location.createdOn}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-neutral-600">Last modified by</p>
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
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700">
            Save
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
