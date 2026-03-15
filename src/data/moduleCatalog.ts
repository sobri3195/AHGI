import {
  BarChart3,
  Brain,
  Cpu,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ModuleFeature {
  name: string;
  status: "stable" | "beta";
}

export interface AppModule {
  name: string;
  href: string;
  icon: LucideIcon;
  features: ModuleFeature[];
}

export const appModules: AppModule[] = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
    features: [
      { name: "National TB KPI cards", status: "stable" },
      { name: "Real-time screening feed", status: "stable" },
      { name: "Province heatmap", status: "stable" },
    ],
  },
  {
    name: "AI Screening Hub",
    href: "/ai-screening",
    icon: Brain,
    features: [
      { name: "Cough analyzer", status: "stable" },
      { name: "Voice biomarker", status: "stable" },
      { name: "Adaptive questionnaire", status: "beta" },
    ],
  },
  {
    name: "Case Management",
    href: "/cases",
    icon: Users,
    features: [
      { name: "Patient treatment board", status: "stable" },
      { name: "Bulk import/export", status: "stable" },
      { name: "SMS reminder trigger", status: "stable" },
    ],
  },
  {
    name: "IoT Devices",
    href: "/iot-devices",
    icon: Cpu,
    features: [
      { name: "Device telemetry", status: "stable" },
      { name: "Offline event queue", status: "beta" },
      { name: "Battery anomaly alerts", status: "stable" },
    ],
  },
  {
    name: "Chatbot & Community",
    href: "/chatbot",
    icon: MessageSquare,
    features: [
      { name: "Multi-channel chat", status: "stable" },
      { name: "Clinical escalation", status: "beta" },
      { name: "Localized responses", status: "stable" },
    ],
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    features: [
      { name: "Trend analytics", status: "stable" },
      { name: "Cohort insights", status: "stable" },
      { name: "CSV/PDF export", status: "stable" },
    ],
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
    features: [
      { name: "Security controls", status: "stable" },
      { name: "Notification policy", status: "stable" },
      { name: "API key lifecycle", status: "stable" },
    ],
  },
];

export const moduleSummary = appModules.reduce(
  (acc, module) => {
    acc.totalModules += 1;
    acc.totalFeatures += module.features.length;

    module.features.forEach((feature) => {
      if (feature.status === "stable") {
        acc.stableFeatures += 1;
      }
    });

    return acc;
  },
  {
    totalModules: 0,
    totalFeatures: 0,
    stableFeatures: 0,
  }
);

export const moduleReadiness = Math.round(
  (moduleSummary.stableFeatures / moduleSummary.totalFeatures) * 100
);
