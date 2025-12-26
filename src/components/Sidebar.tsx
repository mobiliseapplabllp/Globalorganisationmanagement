import { useState } from 'react';
import {
  Building2,
  DollarSign,
  Users,
  Briefcase,
  MapPin,
  Globe,
  Landmark,
  Map,
  Home,
  FileText,
  Shield,
  ChevronRight,
  FlaskConical,
  Code,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { t, isRTL } = useLanguage();

  const menuItems = [
    { id: 'dashboard', labelKey: 'sidebar.dashboard', icon: Home },
    { id: 'organizations', labelKey: 'sidebar.organizations', icon: Building2 },
    { id: 'profit-centers', labelKey: 'sidebar.profitCenters', icon: DollarSign },
    { id: 'cost-centers', labelKey: 'sidebar.costCenters', icon: Briefcase },
    { separator: true },
    { id: 'departments', labelKey: 'sidebar.departments', icon: Users },
    { id: 'designations', labelKey: 'sidebar.designations', icon: FileText },
    { id: 'business-units', labelKey: 'sidebar.businessUnits', icon: Landmark },
    { id: 'locations', labelKey: 'sidebar.locations', icon: MapPin },
    { separator: true },
    { id: 'countries', labelKey: 'sidebar.countries', icon: Globe },
    { id: 'states', labelKey: 'sidebar.states', icon: Map },
    { id: 'cities', labelKey: 'sidebar.cities', icon: MapPin },
    { separator: true },
    { id: 'api-docs', labelKey: 'sidebar.apiDocs', icon: Code },
    { id: 'security', labelKey: 'sidebar.securityCompliance', icon: Shield },
    { id: 'test-cases', labelKey: 'sidebar.testCases', icon: FlaskConical },
  ];

  return (
    <aside
      className={cn(
        'border-r bg-gradient-to-b from-neutral-50 to-blue-50/20 transition-all duration-300 shadow-sm relative z-10 flex flex-col h-full',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b bg-gradient-to-r from-white to-blue-50/30 shrink-0">
        {!collapsed && <span className="text-neutral-900">{t('sidebar.masterData')}</span>}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 hover:bg-blue-100"
        >
          <ChevronRight className={cn('h-4 w-4 transition-transform', !collapsed && 'rotate-180')} />
        </Button>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="px-2 py-4">
            <TooltipProvider>
              <nav className="space-y-1 pb-4">
                {menuItems.map((item, index) =>
                  item.separator ? (
                    <Separator key={`separator-${index}`} className="my-2" />
                  ) : (
                    <Tooltip key={item.id} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Button
                          variant={activeView === item.id ? 'default' : 'ghost'}
                          className={cn(
                            'w-full justify-start transition-all',
                            collapsed ? 'px-2' : 'px-3',
                            activeView === item.id
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-md'
                              : 'hover:bg-blue-100 text-neutral-700'
                          )}
                          onClick={() => onViewChange(item.id!)}
                        >
                          <item.icon className={cn('h-5 w-5 shrink-0', !collapsed && 'mr-3')} />
                          {!collapsed && <span className="truncate">{t(item.labelKey!)}</span>}
                        </Button>
                      </TooltipTrigger>
                      {collapsed && (
                        <TooltipContent side="right" className="ml-2">
                          {t(item.labelKey!)}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  )
                )}
              </nav>
            </TooltipProvider>
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}