import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, Download, Filter, X } from 'lucide-react';
import { getStatusVariant, getStatusTranslationKey } from '../lib/utils';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Organization, 
  ProfitCenter, 
  CostCenter, 
  Department, 
  Designation, 
  BusinessUnit, 
  Location,
  Country,
  State,
  City
} from '../types';

type DataType = Organization | ProfitCenter | CostCenter | Department | Designation | BusinessUnit | Location | Country | State | City;

interface DashboardDetailDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  data: DataType[];
  type: 'organizations' | 'profit-centers' | 'cost-centers' | 'departments' | 'designations' | 'business-units' | 'locations' | 'countries' | 'states' | 'cities';
}

export function DashboardDetailDrawer({
  open,
  onOpenChange,
  title,
  description,
  data,
  type,
}: DashboardDetailDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();

  const handleExport = () => {
    try {
      // Convert data to CSV
      let csvContent = '';
      let headers: string[] = [];
      
      // Define headers based on type
      switch (type) {
        case 'organizations':
          headers = ['Organization Name', 'Code', 'Legal Name', 'Type', 'Industry', 'Country', 'Currency', 'Status'];
          break;
        case 'profit-centers':
          headers = ['Profit Center Name', 'Code', 'Description', 'Organization', 'Manager', 'Budget', 'Currency', 'Status'];
          break;
        case 'cost-centers':
          headers = ['Cost Center Name', 'Code', 'Type', 'Profit Center', 'Manager', 'Status'];
          break;
        case 'departments':
          headers = ['Department Name', 'Code', 'Description', 'Division', 'Head', 'Employee Count', 'Status'];
          break;
        case 'designations':
          headers = ['Designation Name', 'Code', 'Description', 'Level', 'Department', 'Grade', 'Status'];
          break;
        case 'business-units':
          headers = ['Business Unit Name', 'Code', 'Description', 'Type', 'Manager', 'Location', 'Status'];
          break;
        case 'locations':
          headers = ['Location Name', 'Code', 'Description', 'Type', 'City', 'Address', 'Status'];
          break;
        case 'countries':
          headers = ['Country Name', 'Code', 'ISO Alpha-2', 'ISO Alpha-3', 'Currency', 'Status'];
          break;
        case 'states':
          headers = ['State Name', 'Code', 'Country', 'Status'];
          break;
        case 'cities':
          headers = ['City Name', 'State', 'Country', 'Status'];
          break;
        default:
          headers = ['Data'];
      }

      csvContent = headers.join(',') + '\n';

      // Add data rows
      filteredData.forEach((item: any) => {
        let row: string[] = [];
        
        switch (type) {
          case 'organizations':
            row = [
              item.organizationName || '',
              item.organizationCode || '',
              item.legalName || '',
              item.organizationType || '',
              item.industry || '',
              item.countryId || '',
              item.currency || '',
              item.status || ''
            ];
            break;
          case 'profit-centers':
            row = [
              item.profitCenterName || '',
              item.profitCenterCode || '',
              item.description || '',
              item.organizationId || '',
              item.managerId || '',
              item.budget ? item.budget.toString() : '',
              item.currency || '',
              item.status || ''
            ];
            break;
          case 'cost-centers':
            row = [
              item.costCenterName || '',
              item.costCenterCode || '',
              item.costCenterType || '',
              item.profitCenterId || '',
              item.managerId || '',
              item.status || ''
            ];
            break;
          case 'departments':
            row = [
              item.departmentName || '',
              item.departmentCode || '',
              item.description || '',
              item.division || '',
              item.departmentHead || '',
              item.employeeCount ? item.employeeCount.toString() : '0',
              item.status || ''
            ];
            break;
          case 'designations':
            row = [
              item.designationName || '',
              item.designationCode || '',
              item.description || '',
              item.level || '',
              item.departmentId || '',
              item.grade || '',
              item.status || ''
            ];
            break;
          case 'business-units':
            row = [
              item.businessUnitName || '',
              item.businessUnitCode || '',
              item.description || '',
              item.businessUnitType || '',
              item.managerId || '',
              item.locationId || '',
              item.status || ''
            ];
            break;
          case 'locations':
            row = [
              item.locationName || '',
              item.locationCode || '',
              item.description || '',
              item.locationType || '',
              item.cityId || '',
              item.address || '',
              item.status || ''
            ];
            break;
          case 'countries':
            row = [
              item.countryName || '',
              item.countryCode || '',
              item.isoAlpha2 || '',
              item.isoAlpha3 || '',
              item.currency || '',
              item.status || ''
            ];
            break;
          case 'states':
            row = [
              item.stateName || '',
              item.stateCode || '',
              item.countryId || '',
              item.status || ''
            ];
            break;
          case 'cities':
            row = [
              item.cityName || '',
              item.stateId || '',
              item.countryId || '',
              item.status || ''
            ];
            break;
          default:
            row = [JSON.stringify(item)];
        }
        
        // Escape commas and quotes in CSV
        const escapedRow = row.map(cell => {
          const stringCell = String(cell);
          if (stringCell.includes(',') || stringCell.includes('"') || stringCell.includes('\n')) {
            return `"${stringCell.replace(/"/g, '""')}"`;
          }
          return stringCell;
        });
        
        csvContent += escapedRow.join(',') + '\n';
      });

      // Create download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `${type}-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success(t('toast.exportCompleted').replace('{count}', String(filteredData.length)).replace('{type}', type));
    } catch (error) {
      console.error('Export error:', error);
      toast.error(t('toast.exportFailed'));
    }
  };

  const filteredData = data.filter((item: any) => {
    const searchLower = searchTerm.toLowerCase();
    switch (type) {
      case 'organizations':
        return item.organizationName?.toLowerCase().includes(searchLower) ||
               item.organizationCode?.toLowerCase().includes(searchLower);
      case 'profit-centers':
        return item.profitCenterName?.toLowerCase().includes(searchLower) ||
               item.profitCenterCode?.toLowerCase().includes(searchLower);
      case 'cost-centers':
        return item.costCenterName?.toLowerCase().includes(searchLower) ||
               item.costCenterCode?.toLowerCase().includes(searchLower);
      case 'departments':
        return item.departmentName?.toLowerCase().includes(searchLower) ||
               item.departmentCode?.toLowerCase().includes(searchLower);
      case 'designations':
        return item.designationName?.toLowerCase().includes(searchLower) ||
               item.designationCode?.toLowerCase().includes(searchLower);
      case 'business-units':
        return item.businessUnitName?.toLowerCase().includes(searchLower) ||
               item.businessUnitCode?.toLowerCase().includes(searchLower);
      case 'locations':
        return item.locationName?.toLowerCase().includes(searchLower) ||
               item.locationCode?.toLowerCase().includes(searchLower);
      case 'countries':
        return item.countryName?.toLowerCase().includes(searchLower) ||
               item.countryCode?.toLowerCase().includes(searchLower);
      case 'states':
        return item.stateName?.toLowerCase().includes(searchLower) ||
               item.stateCode?.toLowerCase().includes(searchLower);
      case 'cities':
        return item.cityName?.toLowerCase().includes(searchLower);
      default:
        return true;
    }
  });

  const renderTableContent = () => {
    switch (type) {
      case 'organizations':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('org.table.orgName')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('org.table.type')}</TableHead>
                <TableHead>{t('org.table.industry')}</TableHead>
                <TableHead>{t('org.table.country')}</TableHead>
                <TableHead>{t('org.table.currency')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.organizations').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.organizationName}</div>
                        <div className="text-xs text-neutral-600">{item.legalName}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.organizationCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.organizationType}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.industry}</TableCell>
                    <TableCell className="text-neutral-600">{item.countryId}</TableCell>
                    <TableCell className="text-neutral-600">{item.currency}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'profit-centers':
        return (
          <> 
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.name')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.organization')}</TableHead>
                <TableHead>{t('table.manager')}</TableHead>
                <TableHead>{t('table.budget')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.profitCenters').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.profitCenterName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.profitCenterCode}</TableCell>
                    <TableCell className="text-neutral-600">{item.organizationId}</TableCell>
                    <TableCell className="text-neutral-600">{item.managerId}</TableCell>
                    <TableCell className="text-neutral-600">
                      {item.budget ? `${item.currency} ${item.budget.toLocaleString()}` : '-'}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'cost-centers':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.name')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.type')}</TableHead>
                <TableHead>{t('table.profitCenter')}</TableHead>
                <TableHead>{t('table.manager')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.costCenters').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.costCenterName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.costCenterCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.costCenterType}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.profitCenterId}</TableCell>
                    <TableCell className="text-neutral-600">{item.managerId}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'departments':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.departmentName')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.division')}</TableHead>
                <TableHead>{t('table.head')}</TableHead>
                <TableHead>{t('table.employeeCount')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('department.title').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.departmentName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.departmentCode}</TableCell>
                    <TableCell className="text-neutral-600">{item.division || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{item.departmentHead || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{item.employeeCount || 0}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'designations':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.name')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.level')}</TableHead>
                <TableHead>{t('table.department')}</TableHead>
                <TableHead>{t('table.grade')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.designations').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.designationName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.designationCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.level || '-'}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.departmentId || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{item.grade || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'business-units':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.name')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.type')}</TableHead>
                <TableHead>{t('table.manager')}</TableHead>
                <TableHead>{t('table.location')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.businessUnits').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.businessUnitName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.businessUnitCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.businessUnitType || '-'}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.managerId || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{item.locationId || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'locations':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('table.locationName')}</TableHead>
                <TableHead>{t('table.code')}</TableHead>
                <TableHead>{t('table.type')}</TableHead>
                <TableHead>{t('table.city')}</TableHead>
                <TableHead>{t('table.address')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.locations').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <div className="text-neutral-900">{item.locationName}</div>
                        <div className="text-xs text-neutral-600">{item.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.locationCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.locationType || '-'}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-600">{item.cityId || '-'}</TableCell>
                    <TableCell className="text-neutral-600">{item.address || '-'}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      case 'countries':
        return (
          <>
            <TableHeader>
              <TableRow>
                <TableHead>{t('geo.table.countryName')}</TableHead>
                <TableHead>{t('geo.table.code')}</TableHead>
                <TableHead>{t('table.isoAlpha2')}</TableHead>
                <TableHead>{t('table.isoAlpha3')}</TableHead>
                <TableHead>{t('table.currency')}</TableHead>
                <TableHead>{t('table.status')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-neutral-500">
                    {t('table.noDataFound', { title: t('sidebar.countries').toLowerCase() })}
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-neutral-900">{item.countryName}</TableCell>
                    <TableCell className="text-neutral-600">{item.countryCode}</TableCell>
                    <TableCell className="text-neutral-600">{item.isoAlpha2}</TableCell>
                    <TableCell className="text-neutral-600">{item.isoAlpha3}</TableCell>
                    <TableCell className="text-neutral-600">{item.currency}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="right" 
        className="w-full sm:max-w-4xl p-0 flex flex-col"
        aria-labelledby="drawer-title"
        aria-describedby="drawer-description"
      >
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <SheetTitle id="drawer-title">{title}</SheetTitle>
              <SheetDescription id="drawer-description" className="mt-1">
                {description}
              </SheetDescription>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => onOpenChange(false)}
              aria-label="Close drawer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="px-6 py-4 border-b bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <Input
                placeholder={t('action.search') + '...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                aria-label={t('aria.searchRecords')}
              />
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" aria-live="polite">
                {filteredData.length} {t('table.of')} {data.length} {t('table.records')}
              </Badge>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleExport}
                aria-label={t('aria.downloadData')}
              >
                <Download className="mr-2 h-4 w-4" />
                {t('action.export')}
              </Button>
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6">
            <Table>
              {renderTableContent()}
            </Table>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}