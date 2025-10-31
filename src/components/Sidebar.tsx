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

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'profit-centers', label: 'Profit Centers', icon: DollarSign },
  { id: 'cost-centers', label: 'Cost Centers', icon: Briefcase },
  { separator: true },
  { id: 'departments', label: 'Departments', icon: Users },
  { id: 'designations', label: 'Designations', icon: FileText },
  { id: 'business-units', label: 'Business Units', icon: Landmark },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { separator: true },
  { id: 'countries', label: 'Countries', icon: Globe },
  { id: 'states', label: 'States / Provinces', icon: Map },
  { id: 'cities', label: 'Cities', icon: MapPin },
  { separator: true },
  { id: 'api-docs', label: 'API Documentation', icon: Code },
  { id: 'security', label: 'Security & Compliance', icon: Shield },
  { id: 'test-cases', label: 'Test Cases', icon: FlaskConical },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'border-r bg-gradient-to-b from-neutral-50 to-blue-50/20 transition-all duration-300 shadow-sm relative z-10 flex flex-col h-full',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b bg-gradient-to-r from-white to-blue-50/30 shrink-0">
        {!collapsed && <span className="text-neutral-900">Master Data</span>}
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
                          variant={activeView === item.id ? 'secondary' : 'ghost'}
                          className={cn(
                            'w-full justify-start gap-3 transition-all',
                            collapsed && 'justify-center px-2',
                            activeView === item.id && 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-900 shadow-sm'
                          )}
                          onClick={() => onViewChange(item.id)}
                        >
                          <item.icon className={cn(
                            "h-4 w-4 shrink-0",
                            activeView === item.id && "text-blue-600"
                          )} />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </Button>
                      </TooltipTrigger>
                      {collapsed && (
                        <TooltipContent side="right">
                          {item.label}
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

      <div className="border-t p-4 shrink-0">
        <div className={cn('text-xs text-neutral-600', collapsed && 'text-center')}>
          {collapsed ? 'v2.0' : 'Version 2.0.1'}
        </div>
      </div>
    </aside>
  );
}