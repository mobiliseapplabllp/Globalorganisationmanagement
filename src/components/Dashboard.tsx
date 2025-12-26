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
import { useLanguage } from '../contexts/LanguageContext';

export function Dashboard() {
  const { t } = useLanguage();
  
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
          title: t('dashboard.organizations'),
          description: `${t('dashboard.viewDetails')} ${mockOrganizations.length} ${t('dashboard.organizations').toLowerCase()}`,
          data: mockOrganizations,
          type: 'organizations',
        });
        break;
      case 'profit-centers':
        setDrawerConfig({
          title: t('dashboard.profitCenters'),
          description: `${t('dashboard.viewDetails')} ${mockProfitCenters.length} ${t('dashboard.profitCenters').toLowerCase()}`,
          data: mockProfitCenters,
          type: 'profit-centers',
        });
        break;
      case 'cost-centers':
        setDrawerConfig({
          title: t('dashboard.costCenters'),
          description: `${t('dashboard.viewDetails')} ${mockCostCenters.length} ${t('dashboard.costCenters').toLowerCase()}`,
          data: mockCostCenters,
          type: 'cost-centers',
        });
        break;
      case 'departments':
        setDrawerConfig({
          title: t('dashboard.departments'),
          description: `${t('dashboard.viewDetails')} ${mockDepartments.length} ${t('dashboard.departments').toLowerCase()}`,
          data: mockDepartments,
          type: 'departments',
        });
        break;
      case 'designations':
        setDrawerConfig({
          title: t('dashboard.designations'),
          description: `${t('dashboard.viewDetails')} ${mockDesignations.length} ${t('dashboard.designations').toLowerCase()}`,
          data: mockDesignations,
          type: 'designations',
        });
        break;
      case 'business-units':
        setDrawerConfig({
          title: t('dashboard.businessUnits'),
          description: `${t('dashboard.viewDetails')} ${mockBusinessUnits.length} ${t('dashboard.businessUnits').toLowerCase()}`,
          data: mockBusinessUnits,
          type: 'business-units',
        });
        break;
      case 'locations':
        setDrawerConfig({
          title: t('dashboard.locations'),
          description: `${t('dashboard.viewDetails')} ${mockLocations.length} ${t('dashboard.locations').toLowerCase()}`,
          data: mockLocations,
          type: 'locations',
        });
        break;
      case 'countries':
        setDrawerConfig({
          title: t('dashboard.countries'),
          description: t('dashboard.countriesDesc', { count: mockCountries.length }),
          data: mockCountries,
          type: 'countries',
        });
        break;
      case 'pending-approvals':
        toast.info(t('toast.openingPendingApprovals'));
        return;
      default:
        return;
    }
    setDrawerOpen(true);
  };
  const stats = [
    {
      title: t('dashboard.organizations'),
      value: mockOrganizations.length,
      icon: Building2,
      change: '+2',
      changeType: 'positive' as const,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      type: 'organizations' as const,
    },
    {
      title: t('dashboard.profitCenters'),
      value: mockProfitCenters.length,
      icon: DollarSign,
      change: '+3',
      changeType: 'positive' as const,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      type: 'profit-centers' as const,
    },
    {
      title: t('dashboard.costCenters'),
      value: mockCostCenters.length,
      icon: Briefcase,
      change: '+1',
      changeType: 'positive' as const,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      type: 'cost-centers' as const,
    },
    {
      title: t('dashboard.departments'),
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
      title: t('dashboard.designations'),
      value: mockDesignations.length,
      icon: Award,
      change: '+2',
      changeType: 'positive' as const,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
      type: 'designations' as const,
    },
    {
      title: t('dashboard.businessUnits'),
      value: mockBusinessUnits.length,
      icon: Briefcase,
      change: '+1',
      changeType: 'positive' as const,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      type: 'business-units' as const,
    },
    {
      title: t('dashboard.locations'),
      value: mockLocations.length,
      icon: MapPin,
      change: '+4',
      changeType: 'positive' as const,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      type: 'locations' as const,
    },
    {
      title: t('dashboard.countries'),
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
      action: t('dashboard.organizationUpdated'),
      entity: 'MOBILISE APP LAB LIMITED',
      user: t('user.johnSmith'),
      time: '2 hours ago',
      status: 'completed',
    },
    {
      action: t('dashboard.profitCenterCreated'),
      entity: t('activity.ukSalesMarketing'),
      user: t('user.emmaWilliams'),
      time: '5 hours ago',
      status: 'completed',
    },
    {
      action: t('dashboard.costCenterApprovalPending'),
      entity: t('activity.marketingOperations'),
      user: t('user.sarahJohnson'),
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
            {t('dashboard.title')}
          </h2>
          <p className="text-sm text-neutral-600">
            {t('dashboard.subtitle')}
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
            {t('analytics.aiInsights')}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setAnalyticsOpen(true)}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            {t('analytics.title')}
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
                  {t('dashboard.fromLastMonth')}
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
                  {t('dashboard.fromLastMonth')}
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
              {t('dashboard.recentActivity')}
            </CardTitle>
            <CardDescription>{t('dashboard.recentActivityDesc')}</CardDescription>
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
                        {t('dashboard.by')} {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={activity.status === 'completed' ? 'default' : 'outline'} className="text-xs">
                      {t(`status.${activity.status}`)}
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
              {t('dashboard.dataCompleteness')}
            </CardTitle>
            <CardDescription>{t('dashboard.dataCompletenessDesc')}</CardDescription>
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
                <span className="text-sm text-neutral-600">{t('dashboard.organizations')}</span>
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
                <span className="text-sm text-neutral-600">{t('dashboard.profitCenters')}</span>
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
                <span className="text-sm text-neutral-600">{t('dashboard.costCenters')}</span>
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
                <span className="text-sm text-neutral-600">{t('dashboard.geographicData')}</span>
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
              {t('dashboard.pendingApprovals')}
            </CardTitle>
            <CardDescription>{t('dashboard.pendingApprovalsDesc')}</CardDescription>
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
                  <p className="text-sm text-neutral-900">{t('dashboard.costCenterLabel')}: {t('activity.marketingOperations')}</p>
                  <p className="text-xs text-neutral-600">{t('dashboard.submittedBy')} {t('user.emmaWilliams')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white text-xs">{t('status.review')}</Badge>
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
                  <p className="text-sm text-neutral-900">{t('dashboard.bulkImport')}: 15 {t('dashboard.newLocations')}</p>
                  <p className="text-xs text-neutral-600">{t('dashboard.submittedBy')} {t('user.johnSmith')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white text-xs">{t('status.review')}</Badge>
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
              {t('dashboard.geographicCoverage')}
            </CardTitle>
            <CardDescription>{t('dashboard.geographicCoverageDesc')}</CardDescription>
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
                  <span className="text-sm text-neutral-600">{t('dashboard.regionEMEA')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">1 {t('dashboard.org')} • 3 {t('dashboard.centers')}</span>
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
                  <span className="text-sm text-neutral-600">{t('dashboard.regionAmericas')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">1 {t('dashboard.org')} • 2 {t('dashboard.centers')}</span>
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
                  <span className="text-sm text-neutral-600">{t('dashboard.regionAPAC')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-neutral-900">0 {t('dashboard.orgs')}</span>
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