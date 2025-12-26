import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  X, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity,
  Download,
  Calendar,
  Filter,
  Zap,
  Target,
  Users,
  Building2,
  DollarSign,
  Globe,
  Briefcase
} from 'lucide-react';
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
import { Progress } from './ui/progress';
import { useTranslation } from '../hooks/useTranslation';

interface AnalyticsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AnalyticsDrawer({ open, onOpenChange }: AnalyticsDrawerProps) {
  const { t } = useTranslation();
  
  // Calculate analytics metrics
  const totalOrgs = mockOrganizations.length;
  const activeOrgs = mockOrganizations.filter(o => o.status === 'Active').length;
  const totalProfitCenters = mockProfitCenters.length;
  const totalCostCenters = mockCostCenters.length;
  const totalDepartments = mockDepartments.length;
  const totalLocations = mockLocations.length;
  const totalCountries = mockCountries.length;

  // Status distribution
  const orgsByStatus = {
    active: mockOrganizations.filter(o => o.status === 'Active').length,
    inactive: mockOrganizations.filter(o => o.status === 'Inactive').length,
    pending: mockOrganizations.filter(o => o.status === 'Pending').length,
  };

  // Type distribution
  const orgsByType = mockOrganizations.reduce((acc: any, org) => {
    acc[org.organizationType] = (acc[org.organizationType] || 0) + 1;
    return acc;
  }, {});

  // Industry distribution
  const orgsByIndustry = mockOrganizations.reduce((acc: any, org) => {
    acc[org.industry] = (acc[org.industry] || 0) + 1;
    return acc;
  }, {});

  // Cost center type distribution
  const costCentersByType = mockCostCenters.reduce((acc: any, cc) => {
    acc[cc.costCenterType] = (acc[cc.costCenterType] || 0) + 1;
    return acc;
  }, {});

  // Geographic distribution
  const orgsByCountry = mockOrganizations.reduce((acc: any, org) => {
    acc[org.countryId] = (acc[org.countryId] || 0) + 1;
    return acc;
  }, {});

  // Growth metrics (mock data)
  const growthMetrics = {
    orgGrowth: 12,
    profitCenterGrowth: 18,
    costCenterGrowth: 48,
    departmentGrowth: 5,
  };

  const handleExportAnalytics = () => {
    try {
      const analyticsData = {
        summary: {
          totalOrganizations: totalOrgs,
          activeOrganizations: activeOrgs,
          totalProfitCenters,
          totalCostCenters,
          totalDepartments,
          totalLocations,
          totalCountries,
        },
        statusDistribution: orgsByStatus,
        typeDistribution: orgsByType,
        industryDistribution: orgsByIndustry,
        costCenterTypeDistribution: costCentersByType,
        geographicDistribution: orgsByCountry,
        growthMetrics,
        generatedAt: new Date().toISOString(),
      };

      const jsonContent = JSON.stringify(analyticsData, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `analytics-report-${new Date().toISOString().split('T')[0]}.json`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Analytics report exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export analytics');
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="right" 
        className="w-full sm:max-w-5xl p-0 flex flex-col"
        aria-labelledby="analytics-drawer-title"
        aria-describedby="analytics-drawer-description"
      >
        <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <SheetTitle id="analytics-drawer-title" className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                {t('analytics.pageTitle')}
              </SheetTitle>
              <SheetDescription id="analytics-drawer-description" className="mt-1">
                {t('analytics.pageDescription')}
              </SheetDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleExportAnalytics}
                className="bg-white"
              >
                <Download className="mr-2 h-4 w-4" />
                {t('analytics.export')}
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => onOpenChange(false)}
                aria-label={t('aria.closeAnalyticsDrawer')}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="p-6">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
                <TabsTrigger value="overview" className="gap-2">
                  <Activity className="h-4 w-4" />
                  {t('analytics.tabOverview')}
                </TabsTrigger>
                <TabsTrigger value="growth" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  {t('analytics.tabGrowth')}
                </TabsTrigger>
                <TabsTrigger value="distribution" className="gap-2">
                  <PieChart className="h-4 w-4" />
                  {t('analytics.tabDistribution')}
                </TabsTrigger>
                <TabsTrigger value="performance" className="gap-2">
                  <Target className="h-4 w-4" />
                  {t('analytics.tabPerformance')}
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                    <CardHeader className="pb-2 p-4">
                      <CardDescription className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        {t('analytics.organizations')}
                      </CardDescription>
                      <CardTitle className="text-2xl text-blue-900">{totalOrgs}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-xs text-neutral-600">
                        <span className="text-green-600">{activeOrgs} {t('analytics.active')}</span> • {totalOrgs - activeOrgs} {t('analytics.inactive')}
                      </div>
                      <Progress value={(activeOrgs / totalOrgs) * 100} className="mt-2 h-1.5" />
                    </CardContent>
                  </Card>

                  <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
                    <CardHeader className="pb-2 p-4">
                      <CardDescription className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        {t('analytics.profitCenters')}
                      </CardDescription>
                      <CardTitle className="text-2xl text-green-900">{totalProfitCenters}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-xs text-neutral-600">
                        {t('analytics.acrossOrganizations', { count: totalOrgs })}
                      </div>
                      <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {t('analytics.thisQuarter', { percent: growthMetrics.profitCenterGrowth })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
                    <CardHeader className="pb-2 p-4">
                      <CardDescription className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-purple-600" />
                        {t('analytics.costCenters')}
                      </CardDescription>
                      <CardTitle className="text-2xl text-purple-900">{totalCostCenters}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-xs text-neutral-600">
                        {t('analytics.underProfitCenters', { count: totalProfitCenters })}
                      </div>
                      <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {t('analytics.thisQuarter', { percent: growthMetrics.costCenterGrowth })}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white">
                    <CardHeader className="pb-2 p-4">
                      <CardDescription className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-orange-600" />
                        {t('analytics.globalReach')}
                      </CardDescription>
                      <CardTitle className="text-2xl text-orange-900">{totalCountries}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="text-xs text-neutral-600">
                        {t('analytics.countries')} • {t('analytics.locations', { count: totalLocations })}
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">
                        {t('analytics.internationalPresence')}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30">
                  <CardHeader className="border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-600" />
                      {t('analytics.keyPerformanceIndicators')}
                    </CardTitle>
                    <CardDescription>{t('analytics.realTimeMetrics')}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-neutral-600">{t('analytics.dataCompleteness')}</span>
                          <span className="text-sm text-neutral-900">94%</span>
                        </div>
                        <Progress value={94} className="h-2" />
                        <p className="text-xs text-neutral-500">{t('analytics.excellentDataQuality')}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-neutral-600">{t('analytics.approvalRate')}</span>
                          <span className="text-sm text-neutral-900">87%</span>
                        </div>
                        <Progress value={87} className="h-2" />
                        <p className="text-xs text-neutral-500">{t('analytics.aboveTargetThreshold')}</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-neutral-600">{t('analytics.systemUtilization')}</span>
                          <span className="text-sm text-neutral-900">78%</span>
                        </div>
                        <Progress value={78} className="h-2" />
                        <p className="text-xs text-neutral-500">{t('analytics.activeUserEngagement')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Growth Tab */}
              <TabsContent value="growth" className="space-y-4">
                <Card className="border-0 shadow-lg">
                  <CardHeader className="border-b bg-gradient-to-r from-green-50/50 to-emerald-50/50">
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      {t('analytics.growthTrends')}
                    </CardTitle>
                    <CardDescription>{t('analytics.quarterOverQuarter')}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Building2 className="h-4 w-4 text-green-600" />
                            <span className="text-neutral-900">{t('analytics.organizationGrowth')}</span>
                          </div>
                          <p className="text-xs text-neutral-600">{t('analytics.newOrganizationsAdded')}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl text-green-600 flex items-center gap-1">
                            <TrendingUp className="h-5 w-5" />
                            +{growthMetrics.orgGrowth}%
                          </div>
                          <p className="text-xs text-neutral-600 mt-1">{t('analytics.vsLastQuarter')}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <DollarSign className="h-4 w-4 text-blue-600" />
                            <span className="text-neutral-900">{t('analytics.profitCenterExpansion')}</span>
                          </div>
                          <p className="text-xs text-neutral-600">{t('analytics.newProfitCentersCreated')}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl text-blue-600 flex items-center gap-1">
                            <TrendingUp className="h-5 w-5" />
                            +{growthMetrics.profitCenterGrowth}%
                          </div>
                          <p className="text-xs text-neutral-600 mt-1">{t('analytics.vsLastQuarter')}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Briefcase className="h-4 w-4 text-purple-600" />
                            <span className="text-neutral-900">{t('analytics.costCenterGrowth')}</span>
                          </div>
                          <p className="text-xs text-neutral-600">{t('analytics.newCostCentersEstablished')}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl text-purple-600 flex items-center gap-1">
                            <TrendingUp className="h-5 w-5" />
                            +{growthMetrics.costCenterGrowth}%
                          </div>
                          <p className="text-xs text-neutral-600 mt-1">{t('analytics.vsLastQuarter')}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Users className="h-4 w-4 text-orange-600" />
                            <span className="text-neutral-900">{t('analytics.departmentGrowth')}</span>
                          </div>
                          <p className="text-xs text-neutral-600">{t('analytics.newDepartmentsFormed')}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl text-orange-600 flex items-center gap-1">
                            <TrendingUp className="h-5 w-5" />
                            +{growthMetrics.departmentGrowth}%
                          </div>
                          <p className="text-xs text-neutral-600 mt-1">{t('analytics.vsLastQuarter')}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Distribution Tab */}
              <TabsContent value="distribution" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <PieChart className="h-4 w-4 text-blue-600" />
                        {t('analytics.byOrganizationType')}
                      </CardTitle>
                      <CardDescription>{t('analytics.distributionAcrossTypes')}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(orgsByType).map(([type, count]) => (
                          <div key={type}>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-sm text-neutral-600">{type}</span>
                              <span className="text-sm text-neutral-900">{count}</span>
                            </div>
                            <Progress value={((count as number) / totalOrgs) * 100} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-green-50/50 to-emerald-50/50">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Activity className="h-4 w-4 text-green-600" />
                        {t('analytics.byStatus')}
                      </CardTitle>
                      <CardDescription>{t('analytics.currentOperationalStatus')}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-neutral-600 flex items-center gap-2">
                              {t('status.active')}
                              <Badge variant="default" className="text-xs">{t('analytics.primary')}</Badge>
                            </span>
                            <span className="text-sm text-neutral-900">{orgsByStatus.active}</span>
                          </div>
                          <Progress value={(orgsByStatus.active / totalOrgs) * 100} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-neutral-600">{t('status.inactive')}</span>
                            <span className="text-sm text-neutral-900">{orgsByStatus.inactive}</span>
                          </div>
                          <Progress value={(orgsByStatus.inactive / totalOrgs) * 100} className="h-2 bg-neutral-200" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-neutral-600">{t('status.pending')}</span>
                            <span className="text-sm text-neutral-900">{orgsByStatus.pending}</span>
                          </div>
                          <Progress value={(orgsByStatus.pending / totalOrgs) * 100} className="h-2 bg-yellow-200" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-purple-50/50 to-pink-50/50">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Briefcase className="h-4 w-4 text-purple-600" />
                        {t('analytics.costCenterTypes')}
                      </CardTitle>
                      <CardDescription>{t('analytics.breakdownByCategory')}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(costCentersByType).map(([type, count]) => (
                          <div key={type}>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-sm text-neutral-600">{type}</span>
                              <span className="text-sm text-neutral-900">{count}</span>
                            </div>
                            <Progress value={((count as number) / totalCostCenters) * 100} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg">
                    <CardHeader className="border-b bg-gradient-to-r from-orange-50/50 to-red-50/50">
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Globe className="h-4 w-4 text-orange-600" />
                        {t('analytics.geographicDistribution')}
                      </CardTitle>
                      <CardDescription>{t('analytics.byCountryPresence')}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {Object.entries(orgsByCountry).map(([country, count]) => (
                          <div key={country}>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-sm text-neutral-600">{country}</span>
                              <span className="text-sm text-neutral-900">{count}</span>
                            </div>
                            <Progress value={((count as number) / totalOrgs) * 100} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Performance Tab */}
              <TabsContent value="performance" className="space-y-4">
                <Card className="border-0 shadow-lg">
                  <CardHeader className="border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-600" />
                      {t('analytics.performanceScorecard')}
                    </CardTitle>
                    <CardDescription>{t('analytics.keyMetricsAndBenchmarks')}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.dataQualityScore')}</div>
                            <div className="text-2xl text-green-900">94/100</div>
                          </div>
                          <Badge className="bg-green-600">{t('analytics.excellent')}</Badge>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.complianceRate')}</div>
                            <div className="text-2xl text-blue-900">98%</div>
                          </div>
                          <Badge className="bg-blue-600">{t('analytics.outstanding')}</Badge>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.workflowEfficiency')}</div>
                            <div className="text-2xl text-purple-900">85%</div>
                          </div>
                          <Badge className="bg-purple-600">{t('analytics.veryGood')}</Badge>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.userAdoption')}</div>
                            <div className="text-2xl text-orange-900">78%</div>
                          </div>
                          <Badge className="bg-orange-600">{t('analytics.good')}</Badge>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg border border-teal-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.responseTime')}</div>
                            <div className="text-2xl text-teal-900">1.2s</div>
                          </div>
                          <Badge className="bg-teal-600">{t('analytics.fast')}</Badge>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-lg border border-rose-200">
                          <div>
                            <div className="text-sm text-neutral-600 mb-1">{t('analytics.errorRate')}</div>
                            <div className="text-2xl text-rose-900">0.3%</div>
                          </div>
                          <Badge className="bg-rose-600">{t('analytics.low')}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <h4 className="text-neutral-900 mb-1">{t('analytics.aiInsights')}</h4>
                          <p className="text-sm text-neutral-600">
                            Your organization's master data quality is <strong>above industry standards</strong>. 
                            Current growth trajectory suggests you'll reach 50 organizations by Q4 2025. 
                            Consider optimizing cost center allocation in the Marketing division for improved efficiency.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
