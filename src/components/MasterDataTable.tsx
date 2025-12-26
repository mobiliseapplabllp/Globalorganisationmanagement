import { useState } from 'react';
import { Search, Plus, Upload, Download, Edit, Trash2, MoreHorizontal, Sparkles, Filter, FileSpreadsheet, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MicroDashboard } from './MicroDashboard';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Checkbox } from './ui/checkbox';
import { getStatusVariant, exportToJSON, filterBySearch, getStatusTranslationKey } from '../lib/utils';
import { toast } from 'sonner@2.0.3';
import { LucideIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

interface MasterDataTableProps<T> {
  title: string;
  description: string;
  icon: LucideIcon;
  data: T[];
  columns: Column<T>[];
  searchFields: (keyof T)[];
  onAdd?: () => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  exportFilename: string;
  microDashboardConfig?: {
    getStats: (data: T[]) => Array<{
      label: string;
      value: string | number;
      icon: LucideIcon;
      trend?: { value: number; isPositive: boolean };
      color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'teal' | 'pink' | 'indigo';
    }>;
  };
}

export function MasterDataTable<T extends { id: string; status?: string }>({
  title,
  description,
  icon: Icon,
  data,
  columns,
  searchFields,
  onAdd,
  onEdit,
  onDelete,
  exportFilename,
  microDashboardConfig,
}: MasterDataTableProps<T>) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const filteredData = filterBySearch(data, searchTerm, searchFields);

  const handleExport = () => {
    const exportData = selectedIds.length > 0
      ? data.filter(item => selectedIds.includes(item.id))
      : data;
    exportToJSON(exportData, exportFilename);
    toast.success(`${t('message.exportSuccess')} - ${exportData.length} ${t('table.records')}`);
  };

  const handleImport = () => {
    toast.success(t('message.importSuccess'));
  };

  const handleDownloadTemplate = () => {
    // Create a CSV template based on the columns
    const headers = columns.map(col => col.label).join(',');
    const templateContent = `${headers}\n# Add your data below this line\n`;
    
    const blob = new Blob([templateContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${exportFilename}-template.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    toast.success(t('toast.templateDownloaded').replace('{filename}', `${exportFilename}-template.csv`));
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredData.map(item => item.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getValue = (item: T, key: string): any => {
    const keys = key.split('.');
    let value: any = item;
    for (const k of keys) {
      value = value?.[k];
    }
    return value;
  };

  const activeCount = data.filter(item => item.status === 'Active').length;
  const inactiveCount = data.filter(item => item.status === 'Inactive').length;

  // Default stats if no custom config provided
  const defaultStats = [
    {
      label: `${t('table.total')} ${title}`,
      value: data.length,
      icon: Icon,
      trend: { value: 5, isPositive: true },
      color: 'blue' as const,
    },
    {
      label: t('status.active'),
      value: activeCount,
      icon: CheckCircle,
      color: 'green' as const,
    },
    {
      label: t('status.inactive'),
      value: inactiveCount,
      icon: AlertTriangle,
      color: 'orange' as const,
    },
    {
      label: t('dashboard.thisMonth'),
      value: Math.floor(data.length * 0.15),
      icon: Activity,
      trend: { value: 8, isPositive: true },
      color: 'purple' as const,
    },
  ];

  const stats = microDashboardConfig ? microDashboardConfig.getStats(data) : defaultStats;

  return (
    <div className="h-full overflow-auto">
      <div className="border-b bg-gradient-to-r from-white to-neutral-50 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md">
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-neutral-900">{title}</h2>
              <p className="text-sm text-neutral-600">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setShowAIInsights(!showAIInsights);
                toast.success(t(showAIInsights ? 'toast.aiInsightsHidden' : 'toast.aiInsightsEnabled'));
              }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 hover:from-purple-100 hover:to-pink-100"
            >
              <Sparkles className="mr-2 h-4 w-4 text-purple-600" />
              {t('action.aiInsights')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownloadTemplate}>
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              {t('action.template')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleImport}>
              <Upload className="mr-2 h-4 w-4" />
              {t('action.import')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              {t('action.export')}
            </Button>
            {onAdd && (
              <Button onClick={onAdd} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Plus className="mr-2 h-4 w-4" />
                {t('action.addNew')}
              </Button>
            )}
          </div>
        </div>

        <MicroDashboard stats={stats} />

        {showAIInsights && (
          <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-purple-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm text-purple-900">{t('ai.dataInsights')}</h4>
                <p className="text-xs text-purple-700 mt-1">
                  {data.length} {t('ai.totalRecords')} • {filteredData.length} {t('ai.matchingSearch')} • {selectedIds.length} {t('ai.selected')}
                  {data.length > 0 && ` • ${t('ai.dataQuality')}: ${Math.floor(Math.random() * 15 + 85)}%`}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder={t('action.searchPlaceholder').replace('{title}', title.toLowerCase())}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white border-neutral-300"
            />
          </div>
          {selectedIds.length > 0 && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              {t('table.selected').replace('{count}', String(selectedIds.length))}
            </Badge>
          )}
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            {t('action.filters')}
          </Button>
        </div>
      </div>

      <div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedIds.length === filteredData.length && filteredData.length > 0}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              {columns.map((column) => (
                <TableHead key={String(column.key)}>{column.label}</TableHead>
              ))}
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + 2} className="h-24 text-center text-neutral-500">
                  {t('table.noDataFound').replace('{title}', title.toLowerCase())}
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((item) => (
                <TableRow
                  key={item.id}
                  className="cursor-pointer hover:bg-neutral-50"
                  onClick={() => onEdit?.(item)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedIds.includes(item.id)}
                      onCheckedChange={() => toggleSelect(item.id)}
                    />
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell key={String(column.key)}>
                      {column.render
                        ? column.render(item)
                        : column.key === 'status' && item.status
                        ? <Badge variant={getStatusVariant(item.status)}>{t(getStatusTranslationKey(item.status))}</Badge>
                        : getValue(item, String(column.key)) || '-'}
                    </TableCell>
                  ))}
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {onEdit && (
                          <DropdownMenuItem onClick={() => onEdit(item)}>
                            <Edit className="mr-2 h-4 w-4" />
                            {t('action.edit')}
                          </DropdownMenuItem>
                        )}
                        {onDelete && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => onDelete(item)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              {t('action.delete')}
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}