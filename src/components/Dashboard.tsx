import { useState } from 'react';
import {
  Building2,
  DollarSign,
  Briefcase,
  Users,
  Globe,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Activity,
  BarChart3,
  Award,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  mockOrganizations, 
  mockProfitCenters, 
  mockCostCenters, 
  mockCountries, 
  mockDepartments,
  mockDesignations,
  mockBusinessUnits,
  mockLocations
} from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { DashboardDetailDrawer } from './DashboardDetailDrawer';
import { AnalyticsDrawer } from './AnalyticsDrawer';

export function Dashboard() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [drawerConfig, setDrawerConfig] = useState<{
    title: string;
    description: string;
    data: any[];
    type: 'organizations' | 'profit-centers' | 'cost-centers' | 'departments' | 'designations' | 'business-units' | 'locations' | 'countries' | 'states' | 'cities';
  } | null>(null);

  const handleCardClick = (cardType: string) => {
    switch (cardType) {
      case 'organizations':
        setDrawerConfig({
          title: 'Organizations',
          description: `Viewing all ${mockOrganizations.length} organizations in the system`,
          data: mockOrganizations,
          type: 'organizations',
        });
        break;
      case 'profit-centers':
        setDrawerConfig({
          title: 'Profit Centers',
          description: `Viewing all ${mockProfitCenters.length} profit centers across organizations`,
          data: mockProfitCenters,
          type: 'profit-centers',
        });
        break;
      case 'cost-centers':
        setDrawerConfig({
          title: 'Cost Centers',
          description: `Viewing all ${mockCostCenters.length} cost centers in the hierarchy`,
          data: mockCostCenters,
          type: 'cost-centers',
        });
        break;
      case 'departments':
        setDrawerConfig({
          title: 'Departments',
          description: `Viewing all ${mockDepartments.length} departments across the organization`,
          data: mockDepartments,
          type: 'departments',
        });
        break;
      case 'designations':
        setDrawerConfig({
          title: 'Designations',
          description: `Viewing all ${mockDesignations.length} job designations`,
          data: mockDesignations,
          type: 'designations',
        });
        break;
      case 'business-units':
        setDrawerConfig({
          title: 'Business Units',
          description: `Viewing all ${mockBusinessUnits.length} business units`,
          data: mockBusinessUnits,
          type: 'business-units',
        });
        break;
      case 'locations':
        setDrawerConfig({
          title: 'Locations',
          description: `Viewing all ${mockLocations.length} physical locations`,
          data: mockLocations,
          type: 'locations',
        });
        break;
      case 'countries':
        setDrawerConfig({
          title: 'Countries',
          description: `Viewing all ${mockCountries.length} countries in geographic master data`,
          data: mockCountries,
          type: 'countries',
        });
        break;
      case 'pending-approvals':
        toast.info('Opening Pending Approvals workflow');
        return;
      default:
        return;
    }
    setDrawerOpen(true);
  };
  const stats = [
    {
      title: 'Organizations',
      value: mockOrganizations.length,
      icon: Building2,
      change: '+2',
      changeType: 'positive' as const,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      type: 'organizations' as const,
    },
    {
      title: 'Profit Centers',
      value: mockProfitCenters.length,
      icon: DollarSign,
      change: '+3',
      changeType: 'positive' as const,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      type: 'profit-centers' as const,
    },
    {
      title: 'Cost Centers',
      value: mockCostCenters.length,
      icon: Briefcase,
      change: '+1',
      changeType: 'positive' as const,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      type: 'cost-centers' as const,
    },
    {
      title: 'Departments',
      value: mockDepartments.length,
      icon: Users,
      change: '0',
      changeType: 'neutral' as const,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      type: 'departments' as const,
    },
  ];

  const additionalStats = [
    {
      title: 'Designations',
      value: mockDesignations.length,
      icon: Award,
      change: '+2',
      changeType: 'positive' as const,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
      type: 'designations' as const,
    },
    {
      title: 'Business Units',
      value: mockBusinessUnits.length,
      icon: Briefcase,
      change: '+1',
      changeType: 'positive' as const,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      type: 'business-units' as const,
    },
    {
      title: 'Locations',
      value: mockLocations.length,
      icon: MapPin,
      change: '+4',
      changeType: 'positive' as const,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      type: 'locations' as const,
    },
    {
      title: 'Countries',
      value: mockCountries.length,
      icon: Globe,
      change: '0',
      changeType: 'neutral' as const,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      type: 'countries' as const,
    },
  ];

  const recentActivity = [
    {
      action: 'Organization updated',
      entity: 'MOBILISE APP LAB LIMITED',
      user: 'John Smith',
      time: '2 hours ago',
      status: 'completed',
    },
    {
      action: 'Profit Center created',
      entity: 'UK Sales & Marketing',
      user: 'Emma Williams',
      time: '5 hours ago',
      status: 'completed',
    },
    {
      action: 'Cost Center approval pending',
      entity: 'Marketing Operations',
      user: 'Sarah Johnson',
      time: '1 day ago',
      status: 'pending',
    },
  ];

  return (
    <div className="flex h-full flex-col p-6 overflow-auto bg-gradient-to-br from-neutral-50 to-blue-50/30">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-neutral-900 mb-2 flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-600" />
            Organization Master Dashboard
          </h2>
          <p className="text-sm text-neutral-600">
            Overview of your organizational hierarchy and master data
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => toast.success('AI analysis: All systems optimal')}
            className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
          >
            <Sparkles className="mr-2 h-4 w-4 text-purple-600" />
            AI Insights
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setAnalyticsOpen(true)}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.title} 
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, white 0%, ${stat.bgColor.replace('bg-', '').replace('-50', '-100/20')} 100%)`
              }}
              onClick={() => handleCardClick(stat.type)}
              role="button"
              tabIndex={0}
              aria-label={`View ${stat.title} details`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(stat.type);
                }
              }}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-1 space-y-0 p-4">
                <CardTitle className="text-sm text-neutral-600">{stat.title}</CardTitle>
                <div className={`rounded-lg ${stat.bgColor} p-2 shadow-md`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} aria-hidden="true" />
                </div>
              </CardHeader>
              <CardContent className="pb-3 px-4 pt-0">
                <div className="text-2xl text-neutral-900">{stat.value}</div>
                <p className="text-xs text-neutral-600 mt-0.5 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-600" aria-hidden="true" />
                  <span
                    className={
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : stat.changeType === 'negative'
                        ? 'text-red-600'
                        : 'text-neutral-600'
                    }
                  >
                    {stat.change}
                  </span>{' '}
                  from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        {additionalStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.title} 
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, white 0%, ${stat.bgColor.replace('bg-', '').replace('-50', '-100/20')} 100%)`
              }}
              onClick={() => handleCardClick(stat.type)}
              role="button"
              tabIndex={0}
              aria-label={`View ${stat.title} details`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(stat.type);
                }
              }}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-1 space-y-0 p-4">
                <CardTitle className="text-sm text-neutral-600">{stat.title}</CardTitle>
                <div className={`rounded-lg ${stat.bgColor} p-2 shadow-md`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} aria-hidden="true" />
                </div>
              </CardHeader>
              <CardContent className="pb-3 px-4 pt-0">
                <div className="text-2xl text-neutral-900">{stat.value}</div>
                <p className="text-xs text-neutral-600 mt-0.5 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-600" aria-hidden="true" />
                  <span
                    className={
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : stat.changeType === 'negative'
                        ? 'text-red-600'
                        : 'text-neutral-600'
                    }
                  >
                    {stat.change}
                  </span>{' '}
                  from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3 mb-6">
        <Card className="lg:col-span-2 border-0 shadow-lg bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30">
          <CardHeader className="pb-2 p-4 border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-blue-600" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest changes to master data - Click to view details</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div 
                  key={index} 
                  className="flex items-start justify-between border-b pb-2.5 last:border-0 last:pb-0 cursor-pointer hover:bg-blue-50/30 p-2 rounded-lg transition-colors"
                  onClick={() => toast.info(`Opening details for: ${activity.entity}`)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View activity details for ${activity.entity}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toast.info(`Opening details for: ${activity.entity}`);
                    }
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    {activity.status === 'completed' ? (
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm text-neutral-900">{activity.action}</p>
                      <p className="text-xs text-neutral-600">{activity.entity}</p>
                      <p className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        by {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={activity.status === 'completed' ? 'default' : 'outline'} className="text-xs">
                      {activity.status}
                    </Badge>
                    <ArrowRight className="h-3 w-3 text-neutral-400" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50/50 via-white to-emerald-50/30">
          <CardHeader className="pb-2 p-4 border-b bg-gradient-to-r from-green-50/50 to-emerald-50/50">
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-green-600" />
              Data Completeness
            </CardTitle>
            <CardDescription>Master data quality metrics - Click to view details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 p-4">
            <div 
              className="cursor-pointer hover:bg-green-50/50 p-2 rounded-lg transition-colors"
              onClick={() => handleCardClick('organizations')}
              role="button"
              tabIndex={0}
              aria-label="View Organizations data completeness details"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick('organizations');
                }
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-neutral-600">Organizations</span>
                <span className="text-sm text-neutral-900">100%</span>
              </div>
              <Progress value={100} className="h-1.5" />
            </div>
            <div 
              className="cursor-pointer hover:bg-green-50/50 p-2 rounded-lg transition-colors"
              onClick={() => handleCardClick('profit-centers')}
              role="button"
              tabIndex={0}
              aria-label="View Profit Centers data completeness details"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick('profit-centers');
                }
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-neutral-600">Profit Centers</span>
                <span className="text-sm text-neutral-900">95%</span>
              </div>
              <Progress value={95} className="h-1.5" />
            </div>
            <div 
              className="cursor-pointer hover:bg-green-50/50 p-2 rounded-lg transition-colors"
              onClick={() => handleCardClick('cost-centers')}
              role="button"
              tabIndex={0}
              aria-label="View Cost Centers data completeness details"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick('cost-centers');
                }
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-neutral-600">Cost Centers</span>
                <span className="text-sm text-neutral-900">88%</span>
              </div>
              <Progress value={88} className="h-1.5" />
            </div>
            <div 
              className="cursor-pointer hover:bg-green-50/50 p-2 rounded-lg transition-colors"
              onClick={() => handleCardClick('countries')}
              role="button"
              tabIndex={0}
              aria-label="View Geographic Data completeness details"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick('countries');
                }
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-neutral-600">Geographic Data</span>
                <span className="text-sm text-neutral-900">92%</span>
              </div>
              <Progress value={92} className="h-1.5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-50/50 via-white to-orange-50/30">
          <CardHeader className="pb-2 p-4 border-b bg-gradient-to-r from-yellow-50/50 to-orange-50/50">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              Pending Approvals
            </CardTitle>
            <CardDescription>Items requiring Maker-Checker review - Click to review</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-2.5">
              <div 
                className="flex items-center justify-between p-2.5 bg-yellow-50 rounded-lg border border-yellow-200 cursor-pointer hover:bg-yellow-100 hover:border-yellow-300 transition-colors"
                onClick={() => handleCardClick('pending-approvals')}
                role="button"
                tabIndex={0}
                aria-label="Review pending approval for Marketing Operations cost center"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick('pending-approvals');
                  }
                }}
              >
                <div>
                  <p className="text-sm text-neutral-900">Cost Center: Marketing Operations</p>
                  <p className="text-xs text-neutral-600">Submitted by Emma Williams</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white text-xs">Review</Badge>
                  <ArrowRight className="h-4 w-4 text-yellow-600" />
                </div>
              </div>
              <div 
                className="flex items-center justify-between p-2.5 bg-yellow-50 rounded-lg border border-yellow-200 cursor-pointer hover:bg-yellow-100 hover:border-yellow-300 transition-colors"
                onClick={() => handleCardClick('pending-approvals')}
                role="button"
                tabIndex={0}
                aria-label="Review pending approval for bulk import of 15 locations"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick('pending-approvals');
                  }
                }}
              >
                <div>
                  <p className="text-sm text-neutral-900">Bulk Import: 15 new locations</p>
                  <p className="text-xs text-neutral-600">Submitted by John Smith</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white text-xs">Review</Badge>
                  <ArrowRight className="h-4 w-4 text-yellow-600" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50/50 via-white to-pink-50/30">
          <CardHeader className="pb-2 p-4 border-b bg-gradient-to-r from-purple-50/50 to-pink-50/50">
            <CardTitle className="flex items-center gap-2 text-base">
              <Globe className="h-4 w-4 text-purple-600" />
              Geographic Coverage
            </CardTitle>
            <CardDescription>Master data by region - Click to explore</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-purple-50/30 p-2 rounded-lg transition-colors"
                onClick={() => {
                  toast.info('Viewing EMEA region details');
                }}
                role="button"
                tabIndex={0}
                aria-label="View EMEA region details"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toast.info('Viewing EMEA region details');
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-neutral-400" />
                  <span className="text-sm text-neutral-600">EMEA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">1 org • 3 centers</span>
                  <ArrowRight className="h-3 w-3 text-neutral-400" />
                </div>
              </div>
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-purple-50/30 p-2 rounded-lg transition-colors"
                onClick={() => {
                  toast.info('Viewing Americas region details');
                }}
                role="button"
                tabIndex={0}
                aria-label="View Americas region details"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toast.info('Viewing Americas region details');
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-neutral-400" />
                  <span className="text-sm text-neutral-600">Americas</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">1 org • 2 centers</span>
                  <ArrowRight className="h-3 w-3 text-neutral-400" />
                </div>
              </div>
              <div 
                className="flex items-center justify-between cursor-pointer hover:bg-purple-50/30 p-2 rounded-lg transition-colors"
                onClick={() => {
                  toast.info('APAC region - No organizations yet');
                }}
                role="button"
                tabIndex={0}
                aria-label="View APAC region details"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toast.info('APAC region - No organizations yet');
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-neutral-400" />
                  <span className="text-sm text-neutral-600">APAC</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">0 orgs</span>
                  <ArrowRight className="h-3 w-3 text-neutral-400" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {drawerConfig && (
        <DashboardDetailDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          title={drawerConfig.title}
          description={drawerConfig.description}
          data={drawerConfig.data}
          type={drawerConfig.type}
        />
      )}
      
      <AnalyticsDrawer
        open={analyticsOpen}
        onOpenChange={setAnalyticsOpen}
      />
    </div>
  );
}
