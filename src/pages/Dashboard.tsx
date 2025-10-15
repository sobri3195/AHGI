import { StatCard } from "@/components/StatCard";
import { AlertCard } from "@/components/AlertCard";
import IndonesiaTBHeatmap from "@/components/IndonesiaTBHeatmap";
import { Users, Activity, TrendingUp, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="mt-1 text-muted-foreground">
          National TB monitoring and AI screening analytics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total TB Cases"
          value="12,847"
          change="+8.2% from last month"
          changeType="positive"
          icon={Users}
          iconBg="bg-primary"
        />
        <StatCard
          title="Active Patients"
          value="8,342"
          change="Currently in treatment"
          changeType="neutral"
          icon={Activity}
          iconBg="bg-chart-2"
        />
        <StatCard
          title="Treatment Adherence"
          value="87.3%"
          change="+2.1% improvement"
          changeType="positive"
          icon={TrendingUp}
          iconBg="bg-success"
        />
        <StatCard
          title="AI Screenings Today"
          value="1,284"
          change="Across 15 modules"
          changeType="neutral"
          icon={CheckCircle2}
          iconBg="bg-chart-4"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Alerts */}
        <div className="lg:col-span-1">
          <AlertCard />
        </div>

        {/* Interactive TB Heatmap */}
        <div className="lg:col-span-2">
          <IndonesiaTBHeatmap />
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 shadow-card">
        <h3 className="mb-4 text-lg font-semibold">Recent AI Screening Activity</h3>
        <div className="space-y-3">
          {[
            {
              module: "AI Cough Analyzer",
              result: "High Risk Detected",
              patient: "Ahmad Rizki",
              confidence: "0.89",
              time: "5 min ago",
            },
            {
              module: "AI Chest X-ray",
              result: "TB Positive",
              patient: "Siti Nurhaliza",
              confidence: "0.92",
              time: "12 min ago",
            },
            {
              module: "AI Voice Biomarker",
              result: "Requires Follow-up",
              patient: "Budi Santoso",
              confidence: "0.76",
              time: "28 min ago",
            },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-border p-4"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{activity.module}</p>
                <p className="text-sm text-muted-foreground">{activity.patient}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{activity.result}</p>
                <p className="text-xs text-muted-foreground">
                  Confidence: {activity.confidence} • {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
