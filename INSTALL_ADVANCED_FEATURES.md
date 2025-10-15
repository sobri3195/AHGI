# 🚀 Quick Install Guide - Advanced Features

Fast installation guide untuk Advanced Analytics & Reporting features.

---

## ⚡ Quick Install (2 Minutes)

### **Step 1: Install Dependencies**

```bash
cd webs/ahgi-guardian-hub-main
npm install
```

This will install:
- ✅ `jspdf` - PDF generation
- ✅ `jspdf-autotable` - PDF tables
- ✅ `html2canvas` - Chart to image
- ✅ `@types/jspdf-autotable` - TypeScript types

---

### **Step 2: Verify Installation**

Check if all components are available:

```bash
ls src/components/DateRangePicker.tsx
ls src/components/AdvancedFilter.tsx
ls src/components/DataTable.tsx
ls src/utils/pdfExport.ts
ls src/utils/chartExport.ts
```

All files should exist ✅

---

### **Step 3: Test in Analytics Page**

Create a simple test in your Analytics page:

```typescript
// Test in webs/src/pages/Analytics.tsx

import { DateRangePicker } from "@/components/DateRangePicker";
import { useState } from "react";
import { DateRange } from "react-day-picker";

// Add to your component:
const [dateRange, setDateRange] = useState<DateRange | undefined>();

// Add to JSX:
<DateRangePicker value={dateRange} onChange={setDateRange} />
```

---

## 📊 Usage Examples

### **Example 1: Add Date Picker to Analytics**

```typescript
// In your Analytics.tsx
import { DateRangePicker } from "@/components/DateRangePicker";
import { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";

const [dateRange, setDateRange] = useState<DateRange | undefined>({
  from: new Date(2024, 0, 1),
  to: new Date()
});

return (
  <div className="flex items-center gap-4">
    <DateRangePicker 
      value={dateRange} 
      onChange={setDateRange} 
    />
    <Button onClick={() => console.log(dateRange)}>
      Apply Range
    </Button>
  </div>
);
```

---

### **Example 2: Add Advanced Filter**

```typescript
import { AdvancedFilter, FilterConfig, FilterValue } from "@/components/AdvancedFilter";

const [filters, setFilters] = useState<FilterValue[]>([]);

const filterConfig: FilterConfig[] = [
  {
    id: "status",
    label: "Status",
    type: "select",
    options: [
      { value: "active", label: "Active" },
      { value: "resolved", label: "Resolved" },
    ],
  },
];

<AdvancedFilter
  filters={filterConfig}
  values={filters}
  onChange={setFilters}
  onReset={() => setFilters([])}
/>
```

---

### **Example 3: Add Data Table with Pagination**

```typescript
import { DataTable, Column } from "@/components/DataTable";

interface Patient {
  id: string;
  name: string;
  status: string;
}

const data: Patient[] = [
  { id: "1", name: "Ahmad", status: "Active" },
  { id: "2", name: "Siti", status: "Resolved" },
  // ... more data
];

const columns: Column<Patient>[] = [
  { key: "id", label: "ID", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

<DataTable
  data={data}
  columns={columns}
  itemsPerPage={10}
/>
```

---

### **Example 4: Export PDF Report**

```typescript
import { generateAnalyticsReport } from "@/utils/pdfExport";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const handleExportPDF = async () => {
  toast({ title: "Generating PDF..." });
  
  await generateAnalyticsReport({
    metadata: {
      title: "AHGI Analytics Report",
      subtitle: "Monthly Summary",
      dateRange: { from: new Date(2024, 0, 1), to: new Date() },
      generatedBy: "Admin",
      organization: "AHGI - Jakarta",
    },
    metrics: [
      { label: "Total Screenings", value: "1,247" },
      { label: "Active Patients", value: "2,134" },
    ],
    tables: [
      {
        title: "Patient Summary",
        data: {
          headers: ["ID", "Name", "Status"],
          rows: [
            ["TB-001", "Ahmad", "Active"],
            ["TB-002", "Siti", "Resolved"],
          ],
        },
      },
    ],
  });
  
  toast({ title: "PDF Downloaded!" });
};

<Button onClick={handleExportPDF}>
  Export PDF Report
</Button>
```

---

### **Example 5: Export Chart as Image**

```typescript
import { exportChartAsPNG } from "@/utils/chartExport";
import { useRef } from "react";

const chartRef = useRef<HTMLDivElement>(null);

const handleExportChart = async () => {
  if (chartRef.current) {
    await exportChartAsPNG(chartRef.current, "analytics-chart.png");
    toast({ title: "Chart exported!" });
  }
};

<div>
  <div ref={chartRef}>
    {/* Your chart here */}
    <YourChartComponent />
  </div>
  <Button onClick={handleExportChart}>
    Export Chart
  </Button>
</div>
```

---

## ✅ Full Integration Example

Here's a complete example integrating all features:

```typescript
// webs/src/pages/AdvancedAnalytics.tsx
import React, { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/DateRangePicker";
import { AdvancedFilter, FilterConfig, FilterValue } from "@/components/AdvancedFilter";
import { DataTable, Column } from "@/components/DataTable";
import { generateAnalyticsReport } from "@/utils/pdfExport";
import { exportChartAsPNG } from "@/utils/chartExport";
import { toast } from "@/hooks/use-toast";
import { DateRange } from "react-day-picker";
import { Download, FileText, Image } from "lucide-react";

interface PatientData {
  id: string;
  name: string;
  facility: string;
  status: string;
  adherence: number;
}

export default function AdvancedAnalytics() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [filters, setFilters] = useState<FilterValue[]>([]);
  const chartRef = useRef<HTMLDivElement>(null);

  // Sample data
  const data: PatientData[] = [
    { id: "TB-001", name: "Ahmad Rizki", facility: "RS Jakarta", status: "Active", adherence: 87 },
    { id: "TB-002", name: "Siti Nur", facility: "Puskesmas Sby", status: "Resolved", adherence: 94 },
    // Add more data...
  ];

  // Filter configuration
  const filterConfig: FilterConfig[] = [
    {
      id: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "active", label: "Active" },
        { value: "resolved", label: "Resolved" },
        { value: "at-risk", label: "At Risk" },
      ],
    },
    {
      id: "facility",
      label: "Facility",
      type: "text",
    },
  ];

  // Table columns
  const columns: Column<PatientData>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "facility", label: "Facility", sortable: true },
    { key: "status", label: "Status", sortable: true },
    { key: "adherence", label: "Adherence (%)", sortable: true },
  ];

  // Export handlers
  const handleExportPDF = async () => {
    toast({ title: "Generating PDF report..." });
    
    await generateAnalyticsReport({
      metadata: {
        title: "AHGI Analytics Report",
        subtitle: "TB Patient Summary",
        dateRange,
        generatedBy: "Admin User",
        organization: "AHGI - Jakarta",
      },
      metrics: [
        { label: "Total Patients", value: data.length },
        { label: "Average Adherence", value: "87.3%" },
      ],
      tables: [
        {
          title: "Patient List",
          data: {
            headers: ["ID", "Name", "Facility", "Status", "Adherence"],
            rows: data.map(d => [d.id, d.name, d.facility, d.status, `${d.adherence}%`]),
          },
        },
      ],
    });
    
    toast({ title: "PDF report downloaded successfully!" });
  };

  const handleExportChart = async () => {
    if (!chartRef.current) return;
    
    toast({ title: "Exporting chart..." });
    await exportChartAsPNG(chartRef.current, `analytics-${Date.now()}.png`);
    toast({ title: "Chart exported successfully!" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Advanced Analytics</h1>
          <p className="text-muted-foreground">
            Complete analytics with filtering and export
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportChart}>
            <Image className="mr-2 h-4 w-4" />
            Export Chart
          </Button>
          <Button onClick={handleExportPDF}>
            <FileText className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <DateRangePicker value={dateRange} onChange={setDateRange} />
          <AdvancedFilter
            filters={filterConfig}
            values={filters}
            onChange={setFilters}
            onReset={() => setFilters([])}
          />
        </div>
      </Card>

      {/* Chart */}
      <Card className="p-6" ref={chartRef}>
        <h3 className="text-lg font-semibold mb-4">Patient Adherence Trend</h3>
        {/* Your chart component here */}
        <div className="h-64 flex items-center justify-center bg-muted rounded">
          Chart Placeholder
        </div>
      </Card>

      {/* Data Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Patient Data</h3>
        <DataTable
          data={data}
          columns={columns}
          itemsPerPage={10}
        />
      </Card>
    </div>
  );
}
```

---

## 🎯 What You Get

✅ **Custom Date Range Picker**
- Beautiful dual-month calendar
- Easy date selection
- Visual feedback

✅ **Advanced Filtering System**
- Multiple filter types
- Side sheet UI
- Active filter badges
- Quick reset

✅ **Smart Data Table**
- Column sorting (3-state)
- Flexible pagination
- Custom page sizes
- Row actions

✅ **Professional PDF Reports**
- Styled layouts
- Tables & charts
- Metadata headers
- Auto page breaks

✅ **Chart Export**
- PNG, SVG, JPEG formats
- High resolution
- Copy to clipboard

---

## 🚀 Start Using Now!

1. **Install**: `npm install` ✅
2. **Import** components in your page
3. **Add** to your JSX
4. **Test** the features
5. **Customize** as needed

---

## 📞 Need Help?

Check:
1. `ADVANCED_FEATURES.md` - Full documentation
2. Browser console for errors
3. TypeScript types for props
4. Example code above

---

**🎉 Ready to use! Start building advanced analytics now!**

Made with ❤️ for AHGI

