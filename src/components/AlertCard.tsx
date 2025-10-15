import { AlertCircle, Clock, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Alert {
  id: string;
  type: "missed-dose" | "high-risk" | "pending-lab";
  patient: string;
  message: string;
  time: string;
  severity: "high" | "medium" | "low";
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "missed-dose",
    patient: "Ahmad Rizki",
    message: "Missed morning dose",
    time: "2 hours ago",
    severity: "high",
  },
  {
    id: "2",
    type: "high-risk",
    patient: "Siti Nurhaliza",
    message: "Adherence below 60%",
    time: "5 hours ago",
    severity: "high",
  },
  {
    id: "3",
    type: "pending-lab",
    patient: "Budi Santoso",
    message: "Sputum test pending",
    time: "1 day ago",
    severity: "medium",
  },
];

const getAlertIcon = (type: Alert["type"]) => {
  switch (type) {
    case "missed-dose":
      return Clock;
    case "high-risk":
      return AlertCircle;
    case "pending-lab":
      return FileText;
  }
};

const getSeverityColor = (severity: Alert["severity"]) => {
  switch (severity) {
    case "high":
      return "bg-destructive text-destructive-foreground";
    case "medium":
      return "bg-warning text-warning-foreground";
    case "low":
      return "bg-muted text-muted-foreground";
  }
};

export function AlertCard() {
  return (
    <Card className="p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Alerts</h3>
        <Badge variant="destructive" className="rounded-full">
          {alerts.length} Active
        </Badge>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = getAlertIcon(alert.type);
          return (
            <div
              key={alert.id}
              className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-3 transition-colors hover:bg-muted/50"
            >
              <div className={`rounded-lg p-2 ${getSeverityColor(alert.severity)}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{alert.patient}</p>
                <p className="text-sm text-muted-foreground">{alert.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{alert.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
