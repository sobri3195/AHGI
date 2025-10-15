import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  Target,
  AlertCircle,
  CheckCircle,
  Clock,
  MapPin,
  Pill,
  Stethoscope,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface MetricCard {
  title: string;
  value: string;
  change: number;
  trend: "up" | "down";
  icon: React.ReactNode;
}

interface ChartData {
  month: string;
  screenings: number;
  patients: number;
  adherence: number;
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("30d");
  const [activeTab, setActiveTab] = useState("overview");

  // Metrics data
  const metrics: MetricCard[] = [
    {
      title: "Total Screenings",
      value: "15,247",
      change: 12.5,
      trend: "up",
      icon: <Activity className="h-5 w-5" />,
    },
    {
      title: "Active Patients",
      value: "2,134",
      change: 8.2,
      trend: "up",
      icon: <Users className="h-5 w-5" />,
    },
    {
      title: "Avg Adherence",
      value: "87.3%",
      change: 5.1,
      trend: "up",
      icon: <Target className="h-5 w-5" />,
    },
    {
      title: "Early Detection Rate",
      value: "94.2%",
      change: 3.4,
      trend: "up",
      icon: <CheckCircle className="h-5 w-5" />,
    },
  ];

  // Chart data (simulated)
  const chartData: ChartData[] = [
    { month: "Jan", screenings: 1200, patients: 180, adherence: 82 },
    { month: "Feb", screenings: 1450, patients: 210, adherence: 85 },
    { month: "Mar", screenings: 1680, patients: 245, adherence: 86 },
    { month: "Apr", screenings: 1920, patients: 278, adherence: 87 },
    { month: "May", screenings: 2100, patients: 312, adherence: 88 },
    { month: "Jun", screenings: 2350, patients: 348, adherence: 89 },
  ];

  // Screening module performance
  const screeningModules = [
    { name: "AI Cough Analyzer", scans: 3247, accuracy: 89, trend: "up" },
    { name: "Chest X-ray AI", scans: 2892, accuracy: 92, trend: "up" },
    { name: "TB Questionnaire", scans: 4134, accuracy: 76, trend: "up" },
    { name: "Voice Biomarker", scans: 1743, accuracy: 81, trend: "up" },
    { name: "Sputum Image", scans: 1621, accuracy: 94, trend: "up" },
  ];

  // Geographic data
  const geographicData = [
    { province: "DKI Jakarta", cases: 5000, facilities: 45, coverage: 94 },
    { province: "Jawa Barat", cases: 7500, facilities: 78, coverage: 89 },
    { province: "Jawa Tengah", cases: 6000, facilities: 65, coverage: 91 },
    { province: "Jawa Timur", cases: 6800, facilities: 72, coverage: 88 },
    { province: "Sumatera Utara", cases: 3500, facilities: 38, coverage: 85 },
  ];

  // Device performance
  const devicePerformance = [
    { device: "Smart Pillbox", total: 142, active: 128, adherence: 91, battery: 87 },
    { device: "Sputum Tracker", total: 86, active: 78, adherence: 88, battery: 92 },
    { device: "Digital Stethoscope", total: 124, active: 109, adherence: 85, battery: 76 },
    { device: "Screening Booth", total: 34, active: 32, adherence: 95, battery: 100 },
  ];

  // Treatment outcomes
  const treatmentOutcomes = [
    { outcome: "Cured", count: 1847, percentage: 76 },
    { outcome: "Treatment Complete", count: 312, percentage: 13 },
    { outcome: "On Treatment", count: 189, percentage: 8 },
    { outcome: "Failed", count: 42, percentage: 2 },
    { outcome: "Lost to Follow-up", count: 24, percentage: 1 },
  ];

  const handleExportAnalytics = () => {
    // Create CSV content
    const csvContent = `Metric,Value,Change
Total Screenings,${metrics[0].value},${metrics[0].change}%
Active Patients,${metrics[1].value},${metrics[1].change}%
Avg Adherence,${metrics[2].value},${metrics[2].change}%
Early Detection Rate,${metrics[3].value},${metrics[3].change}%`;

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahgi_analytics_${timeRange}.csv`;
    link.click();

    toast({
      title: "Export Berhasil",
      description: "Analytics data berhasil diexport.",
    });
  };

  const handleRefreshData = () => {
    toast({
      title: "Refreshing Data",
      description: "Memperbarui data analytics...",
    });

    // Simulate data refresh
    setTimeout(() => {
      toast({
        title: "Data Updated",
        description: "Analytics data berhasil diperbarui.",
      });
    }, 1500);
  };

  const getTrendIcon = (trend: "up" | "down") => {
    return trend === "up" ? (
      <TrendingUp className="h-4 w-4 text-success" />
    ) : (
      <TrendingDown className="h-4 w-4 text-destructive" />
    );
  };

  const getOutcomeColor = (outcome: string) => {
    const colors: { [key: string]: string } = {
      Cured: "bg-success",
      "Treatment Complete": "bg-blue-500",
      "On Treatment": "bg-yellow-500",
      Failed: "bg-destructive",
      "Lost to Follow-up": "bg-gray-500",
    };
    return colors[outcome] || "bg-gray-500";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="mt-1 text-muted-foreground">
            Comprehensive data analysis and insights
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="90d">Last 90 Days</SelectItem>
              <SelectItem value="1y">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2" onClick={handleRefreshData}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button className="gap-2" onClick={handleExportAnalytics}>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                {metric.icon}
              </div>
              {getTrendIcon(metric.trend)}
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">{metric.title}</p>
              <p className="mt-1 text-3xl font-bold">{metric.value}</p>
              <p
                className={`mt-1 text-sm ${
                  metric.trend === "up" ? "text-success" : "text-destructive"
                }`}
              >
                {metric.trend === "up" ? "+" : "-"}
                {metric.change}% from last period
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="screening">Screening</TabsTrigger>
          <TabsTrigger value="geographic">Geographic</TabsTrigger>
          <TabsTrigger value="devices">IoT Devices</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          {/* Trend Chart */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Trends Over Time</h3>
            <div className="space-y-4">
              {chartData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-16 text-sm font-medium">{data.month}</div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Screenings</span>
                      <span className="text-sm font-semibold">{data.screenings}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${(data.screenings / 2500) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Patients</span>
                      <span className="text-sm font-semibold">{data.patients}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className="h-2 rounded-full bg-green-500"
                        style={{ width: `${(data.patients / 400) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Treatment Outcomes */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Treatment Outcomes</h3>
            <div className="space-y-3">
              {treatmentOutcomes.map((outcome, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{outcome.outcome}</span>
                    <span className="text-sm text-muted-foreground">
                      {outcome.count} ({outcome.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-gray-200">
                    <div
                      className={`h-3 rounded-full ${getOutcomeColor(outcome.outcome)}`}
                      style={{ width: `${outcome.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Screening Tab */}
        <TabsContent value="screening" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">AI Screening Module Performance</h3>
            <div className="space-y-4">
              {screeningModules.map((module, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Activity className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{module.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {module.scans.toLocaleString()} scans
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Accuracy</p>
                      <p className="text-lg font-semibold">{module.accuracy}%</p>
                    </div>
                    {getTrendIcon(module.trend)}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Screening by Time */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Peak Screening Hours</h3>
              <div className="space-y-3">
                {[
                  { hour: "08:00 - 10:00", count: 342 },
                  { hour: "10:00 - 12:00", count: 567 },
                  { hour: "13:00 - 15:00", count: 489 },
                  { hour: "15:00 - 17:00", count: 423 },
                  { hour: "17:00 - 19:00", count: 276 },
                ].map((slot, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{slot.hour}</span>
                    </div>
                    <Badge variant="secondary">{slot.count} scans</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Screening Results Distribution</h3>
              <div className="space-y-3">
                {[
                  { risk: "Low Risk", count: 10234, color: "bg-green-500" },
                  { risk: "Medium Risk", count: 3847, color: "bg-yellow-500" },
                  { risk: "High Risk", count: 1166, color: "bg-red-500" },
                ].map((result, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{result.risk}</span>
                      <span className="text-sm text-muted-foreground">
                        {result.count.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                      <div
                        className={`h-2 rounded-full ${result.color}`}
                        style={{
                          width: `${(result.count / 15247) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Geographic Tab */}
        <TabsContent value="geographic" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">TB Cases by Province</h3>
            <div className="space-y-4">
              {geographicData.map((province, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{province.province}</p>
                      <p className="text-sm text-muted-foreground">
                        {province.facilities} facilities • {province.coverage}% coverage
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {province.cases.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">cases</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Coverage Map Placeholder */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Healthcare Coverage Heat Map</h3>
            <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed">
              <div className="text-center text-muted-foreground">
                <MapPin className="mx-auto mb-2 h-12 w-12 opacity-50" />
                <p>Interactive map visualization</p>
                <p className="text-sm">(Implementation in progress)</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Devices Tab */}
        <TabsContent value="devices" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">IoT Device Performance</h3>
            <div className="space-y-4">
              {devicePerformance.map((device, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      {device.device.includes("Pillbox") ? (
                        <Pill className="h-6 w-6 text-primary" />
                      ) : (
                        <Stethoscope className="h-6 w-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">{device.device}</p>
                      <p className="text-sm text-muted-foreground">
                        {device.active}/{device.total} active devices
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-8">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Adherence</p>
                      <p className="text-lg font-semibold">{device.adherence}%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">Avg Battery</p>
                      <p className="text-lg font-semibold">{device.battery}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Device Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <h3 className="font-semibold">Uptime</h3>
              </div>
              <p className="text-3xl font-bold">99.7%</p>
              <p className="text-sm text-muted-foreground mt-1">
                Average device uptime
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                </div>
                <h3 className="font-semibold">Alerts</h3>
              </div>
              <p className="text-3xl font-bold">24</p>
              <p className="text-sm text-muted-foreground mt-1">
                Active device alerts
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                  <Activity className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="font-semibold">Sync Rate</h3>
              </div>
              <p className="text-3xl font-bold">98.2%</p>
              <p className="text-sm text-muted-foreground mt-1">
                Successful data syncs
              </p>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

