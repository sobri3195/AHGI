import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pill, QrCode, Stethoscope, Scan } from "lucide-react";

const devices = [
  {
    id: "SPB-001",
    type: "Smart Pillbox",
    icon: Pill,
    status: "active",
    battery: 87,
    lastSync: "2 min ago",
    location: "Jakarta Utara",
    stats: { opened: 14, missed: 2 },
  },
  {
    id: "SST-001",
    type: "Sputum Tracker",
    icon: QrCode,
    status: "active",
    battery: 92,
    lastSync: "5 min ago",
    location: "Surabaya",
    stats: { collected: 8, delivered: 7, tested: 6 },
  },
  {
    id: "DST-001",
    type: "Digital Stethoscope",
    icon: Stethoscope,
    status: "idle",
    battery: 65,
    lastSync: "1 hour ago",
    location: "Bandung",
    stats: { recordings: 24 },
  },
  {
    id: "SBH-001",
    type: "Screening Booth",
    icon: Scan,
    status: "active",
    battery: 100,
    lastSync: "Just now",
    location: "Medan",
    stats: { screenings: 156 },
  },
  {
    id: "SPB-002",
    type: "Smart Pillbox",
    icon: Pill,
    status: "offline",
    battery: 12,
    lastSync: "2 days ago",
    location: "Makassar",
    stats: { opened: 6, missed: 8 },
  },
  {
    id: "DST-002",
    type: "Digital Stethoscope",
    icon: Stethoscope,
    status: "active",
    battery: 78,
    lastSync: "15 min ago",
    location: "Yogyakarta",
    stats: { recordings: 42 },
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-success text-success-foreground";
    case "idle":
      return "bg-warning text-warning-foreground";
    case "offline":
      return "bg-destructive text-destructive-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const getBatteryColor = (battery: number) => {
  if (battery >= 70) return "text-success";
  if (battery >= 30) return "text-warning";
  return "text-destructive";
};

export default function IoTDevices() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">IoT Device Control</h1>
        <p className="mt-1 text-muted-foreground">
          Real-time monitoring of connected medical devices
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="p-6 shadow-card">
          <p className="text-sm text-muted-foreground">Total Devices</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{devices.length}</p>
        </Card>
        <Card className="p-6 shadow-card">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="mt-2 text-3xl font-bold text-success">
            {devices.filter((d) => d.status === "active").length}
          </p>
        </Card>
        <Card className="p-6 shadow-card">
          <p className="text-sm text-muted-foreground">Idle</p>
          <p className="mt-2 text-3xl font-bold text-warning">
            {devices.filter((d) => d.status === "idle").length}
          </p>
        </Card>
        <Card className="p-6 shadow-card">
          <p className="text-sm text-muted-foreground">Offline</p>
          <p className="mt-2 text-3xl font-bold text-destructive">
            {devices.filter((d) => d.status === "offline").length}
          </p>
        </Card>
      </div>

      {/* Devices Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {devices.map((device) => (
          <Card key={device.id} className="p-6 shadow-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-3">
                  <device.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{device.type}</h3>
                  <p className="text-sm text-muted-foreground">{device.id}</p>
                </div>
              </div>
              <Badge className={getStatusColor(device.status)}>
                {device.status.toUpperCase()}
              </Badge>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Battery</span>
                <span className={`font-medium ${getBatteryColor(device.battery)}`}>
                  {device.battery}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all ${
                    device.battery >= 70
                      ? "bg-success"
                      : device.battery >= 30
                      ? "bg-warning"
                      : "bg-destructive"
                  }`}
                  style={{ width: `${device.battery}%` }}
                />
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last Sync</span>
                <span className="font-medium">{device.lastSync}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Location</span>
                <span className="font-medium">{device.location}</span>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-muted/30 p-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Usage Stats
              </p>
              <div className="space-y-1 text-sm">
                {Object.entries(device.stats).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="capitalize text-muted-foreground">{key}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
