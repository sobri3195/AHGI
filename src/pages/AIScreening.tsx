import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Mic,
  Scan,
  FileText,
  Radio,
  Wind,
  Droplets,
  Stethoscope,
  Activity,
  Apple,
  Brain,
  Heart,
  Moon,
  Footprints,
  Cloud,
  Shield,
} from "lucide-react";

const aiModules = [
  {
    id: 1,
    name: "AI Cough Analyzer",
    icon: Mic,
    confidence: 0.89,
    severity: "high",
    status: "Refer",
    lastScan: "5 min ago",
    totalScans: 1247,
  },
  {
    id: 2,
    name: "AI Chest X-ray (CXR TB)",
    icon: Scan,
    confidence: 0.92,
    severity: "high",
    status: "Refer",
    lastScan: "12 min ago",
    totalScans: 892,
  },
  {
    id: 3,
    name: "TB Questionnaire",
    icon: FileText,
    confidence: 0.76,
    severity: "medium",
    status: "Monitor",
    lastScan: "28 min ago",
    totalScans: 2134,
  },
  {
    id: 4,
    name: "AI Voice Biomarker",
    icon: Radio,
    confidence: 0.81,
    severity: "medium",
    status: "Monitor",
    lastScan: "1 hour ago",
    totalScans: 743,
  },
  {
    id: 5,
    name: "AI Breath Analyzer",
    icon: Wind,
    confidence: 0.68,
    severity: "low",
    status: "Cure",
    lastScan: "2 hours ago",
    totalScans: 456,
  },
  {
    id: 6,
    name: "AI Sputum Image Classifier",
    icon: Droplets,
    confidence: 0.94,
    severity: "high",
    status: "Refer",
    lastScan: "3 hours ago",
    totalScans: 621,
  },
  {
    id: 7,
    name: "AI Lung Sound Fusion",
    icon: Stethoscope,
    confidence: 0.87,
    severity: "high",
    status: "Refer",
    lastScan: "4 hours ago",
    totalScans: 834,
  },
  {
    id: 8,
    name: "AI BP & Heart Rate (PPG)",
    icon: Activity,
    confidence: 0.72,
    severity: "medium",
    status: "Monitor",
    lastScan: "5 hours ago",
    totalScans: 1523,
  },
  {
    id: 9,
    name: "AI Glucose & Nutrition",
    icon: Apple,
    confidence: 0.65,
    severity: "low",
    status: "Cure",
    lastScan: "6 hours ago",
    totalScans: 982,
  },
  {
    id: 10,
    name: "AI Stroke Risk Detector",
    icon: Brain,
    confidence: 0.58,
    severity: "low",
    status: "Monitor",
    lastScan: "7 hours ago",
    totalScans: 412,
  },
  {
    id: 11,
    name: "AI Mental Health & Fatigue",
    icon: Heart,
    confidence: 0.71,
    severity: "medium",
    status: "Monitor",
    lastScan: "8 hours ago",
    totalScans: 678,
  },
  {
    id: 12,
    name: "AI Sleep Tracker",
    icon: Moon,
    confidence: 0.79,
    severity: "medium",
    status: "Monitor",
    lastScan: "9 hours ago",
    totalScans: 1089,
  },
  {
    id: 13,
    name: "AI Physical Activity Tracker",
    icon: Footprints,
    confidence: 0.84,
    severity: "medium",
    status: "Monitor",
    lastScan: "10 hours ago",
    totalScans: 1456,
  },
  {
    id: 14,
    name: "AI Environmental Risk Index",
    icon: Cloud,
    confidence: 0.63,
    severity: "low",
    status: "Cure",
    lastScan: "11 hours ago",
    totalScans: 534,
  },
  {
    id: 15,
    name: "AI Vaccine Verification",
    icon: Shield,
    confidence: 0.96,
    severity: "low",
    status: "Cure",
    lastScan: "12 hours ago",
    totalScans: 2341,
  },
];

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "high":
      return "bg-destructive text-destructive-foreground";
    case "medium":
      return "bg-warning text-warning-foreground";
    case "low":
      return "bg-success text-success-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Refer":
      return "destructive";
    case "Monitor":
      return "default";
    case "Cure":
      return "outline";
    default:
      return "secondary";
  }
};

export default function AIScreening() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Screening Hub</h1>
          <p className="mt-1 text-muted-foreground">
            15 AI modules for comprehensive TB detection and monitoring
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          Export All Results
        </Button>
      </div>

      {/* Modules Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aiModules.map((module) => (
          <Card key={module.id} className="p-6 shadow-card transition-all hover:shadow-elevated">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-3">
                  <module.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{module.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{module.lastScan}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Confidence</span>
                <span className="text-lg font-bold text-foreground">
                  {module.confidence.toFixed(2)}
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${module.confidence * 100}%` }}
                />
              </div>

              <div className="flex items-center justify-between">
                <Badge className={getSeverityColor(module.severity)}>
                  {module.severity.toUpperCase()}
                </Badge>
                <Badge variant={getStatusColor(module.status)}>{module.status}</Badge>
              </div>

              <div className="pt-2">
                <p className="text-xs text-muted-foreground">
                  Total scans: {module.totalScans.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
