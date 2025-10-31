import { LucideIcon, TrendingUp, TrendingDown, Activity, AlertCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface MicroDashboardProps {
  stats: {
    label: string;
    value: string | number;
    icon: LucideIcon;
    trend?: {
      value: number;
      isPositive: boolean;
    };
    color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'teal' | 'pink' | 'indigo';
  }[];
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'text-blue-600',
    iconBg: 'bg-blue-100',
    trend: 'text-blue-600',
  },
  green: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    iconBg: 'bg-green-100',
    trend: 'text-green-600',
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'text-purple-600',
    iconBg: 'bg-purple-100',
    trend: 'text-purple-600',
  },
  orange: {
    bg: 'bg-orange-50',
    icon: 'text-orange-600',
    iconBg: 'bg-orange-100',
    trend: 'text-orange-600',
  },
  red: {
    bg: 'bg-red-50',
    icon: 'text-red-600',
    iconBg: 'bg-red-100',
    trend: 'text-red-600',
  },
  teal: {
    bg: 'bg-teal-50',
    icon: 'text-teal-600',
    iconBg: 'bg-teal-100',
    trend: 'text-teal-600',
  },
  pink: {
    bg: 'bg-pink-50',
    icon: 'text-pink-600',
    iconBg: 'bg-pink-100',
    trend: 'text-pink-600',
  },
  indigo: {
    bg: 'bg-indigo-50',
    icon: 'text-indigo-600',
    iconBg: 'bg-indigo-100',
    trend: 'text-indigo-600',
  },
};

export function MicroDashboard({ stats }: MicroDashboardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-6 py-3 bg-gradient-to-r from-neutral-50 to-neutral-100/50 border-b">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const colors = colorMap[stat.color];
        
        return (
          <Card 
            key={index} 
            className="border-0 shadow-sm hover:shadow-md transition-all"
            role="article"
            aria-label={`${stat.label}: ${stat.value}`}
          >
            <CardContent className="p-3">
              <div className="flex items-center justify-between mb-2">
                <div className={`rounded-lg ${colors.iconBg} p-1.5`}>
                  <Icon className={`h-3.5 w-3.5 ${colors.icon}`} aria-hidden="true" />
                </div>
                {stat.trend && (
                  <div className={`flex items-center gap-0.5 text-xs ${stat.trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend.isPositive ? (
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span aria-label={`Trend: ${stat.trend.isPositive ? 'up' : 'down'} ${Math.abs(stat.trend.value)}%`}>
                      {Math.abs(stat.trend.value)}%
                    </span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs text-neutral-600 mb-0.5">{stat.label}</p>
                <p className="text-xl text-neutral-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
