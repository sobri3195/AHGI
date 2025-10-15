# 📊 Advanced Analytics & Reporting Features

Complete implementation of advanced analytics, reporting, search, filtering, and pagination features for AHGI Admin Panel.

---

## 🎯 Features Implemented

### ✅ 1. **Custom Date Range Picker**
- Dual calendar month view
- Select from/to dates
- Quick presets (7d, 30d, 90d, 1y)
- Visual date selection

### ✅ 2. **Advanced Filtering**
- Multi-field filtering
- Filter sheet with all options
- Active filter badges
- Quick remove filters
- Filter persistence

### ✅ 3. **Data Table with Sorting & Pagination**
- Column sorting (asc/desc/none)
- Customizable page sizes (5, 10, 20, 50, 100)
- First/Previous/Next/Last navigation
- Row count display
- Sortable columns indicator

### ✅ 4. **PDF Report Export**
- Professional report generation
- Custom headers with metadata
- Tables with styling
- Charts embedding
- Key metrics sections
- Page numbering
- Multi-page support

### ✅ 5. **Chart Export**
- Export as PNG
- Export as SVG
- Export as JPEG
- Copy to clipboard
- High-resolution output

---

## 📁 Files Created

```
webs/ahgi-guardian-hub-main/
├── src/
│   ├── components/
│   │   ├── DateRangePicker.tsx       ✅ NEW
│   │   ├── AdvancedFilter.tsx        ✅ NEW
│   │   └── DataTable.tsx             ✅ NEW
│   └── utils/
│       ├── pdfExport.ts              ✅ NEW
│       └── chartExport.ts            ✅ NEW
└── package.json                      ✅ UPDATED
```

---

## 🚀 Installation

### 1. Install New Dependencies

```bash
cd webs/ahgi-guardian-hub-main
npm install
```

**New packages added:**
- `jspdf` - PDF generation
- `jspdf-autotable` - Table formatting in PDF
- `html2canvas` - Convert HTML to images
- `@types/jspdf-autotable` - TypeScript definitions

---

## 📖 Usage Guide

### **1. Date Range Picker**

```typescript
import { DateRangePicker } from "@/components/DateRangePicker";
import { DateRange } from "react-day-picker";
import { useState } from "react";

function MyComponent() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  return (
    <DateRangePicker 
      value={dateRange} 
      onChange={setDateRange} 
    />
  );
}
```

---

### **2. Advanced Filter**

```typescript
import { AdvancedFilter, FilterConfig, FilterValue } from "@/components/AdvancedFilter";
import { useState } from "react";

function MyComponent() {
  const [filters, setFilters] = useState<FilterValue[]>([]);

  const filterConfig: FilterConfig[] = [
    {
      id: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
      ],
    },
    {
      id: "name",
      label: "Patient Name",
      type: "text",
    },
    {
      id: "age",
      label: "Age",
      type: "number",
    },
  ];

  return (
    <AdvancedFilter
      filters={filterConfig}
      values={filters}
      onChange={setFilters}
      onReset={() => setFilters([])}
    />
  );
}
```

---

### **3. Data Table with Sorting & Pagination**

```typescript
import { DataTable, Column } from "@/components/DataTable";

interface Patient {
  id: string;
  name: string;
  age: number;
  status: string;
}

function MyComponent() {
  const patients: Patient[] = [
    { id: "1", name: "Ahmad", age: 35, status: "Active" },
    { id: "2", name: "Siti", age: 28, status: "Inactive" },
    // ... more data
  ];

  const columns: Column<Patient>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "age", label: "Age", sortable: true },
    { 
      key: "status", 
      label: "Status", 
      sortable: true,
      render: (patient) => (
        <Badge variant={patient.status === "Active" ? "default" : "secondary"}>
          {patient.status}
        </Badge>
      ),
    },
  ];

  return (
    <DataTable
      data={patients}
      columns={columns}
      itemsPerPage={10}
      onRowClick={(patient) => console.log(patient)}
    />
  );
}
```

---

### **4. PDF Report Export**

```typescript
import { PDFExporter, generateAnalyticsReport } from "@/utils/pdfExport";

async function exportReport() {
  await generateAnalyticsReport({
    metadata: {
      title: "AHGI Analytics Report",
      subtitle: "Monthly TB Screening Summary",
      dateRange: { 
        from: new Date(2024, 0, 1), 
        to: new Date(2024, 0, 31) 
      },
      generatedBy: "Dr. Ahmad Rizki",
      organization: "AHGI - Jakarta",
    },
    metrics: [
      { label: "Total Screenings", value: "1,247" },
      { label: "Active Patients", value: "2,134" },
      { label: "Avg Adherence", value: "87.3%" },
    ],
    tables: [
      {
        title: "Patient Summary",
        data: {
          headers: ["ID", "Name", "Status", "Adherence"],
          rows: [
            ["TB-001", "Ahmad Rizki", "On Track", "87%"],
            ["TB-002", "Siti Nur", "At Risk", "62%"],
          ],
        },
      },
    ],
  });
}
```

**Manual PDF Creation:**

```typescript
import { PDFExporter } from "@/utils/pdfExport";

function createCustomPDF() {
  const pdf = new PDFExporter();

  // Add header
  pdf.addHeader({
    title: "Custom Report",
    subtitle: "Detailed Analysis",
  });

  // Add section
  pdf.addSection("Overview");
  pdf.addText("This is a custom PDF report with full control.");

  // Add metrics
  pdf.addKeyMetrics([
    { label: "Metric 1", value: "100" },
    { label: "Metric 2", value: "200" },
  ]);

  // Add table
  pdf.addTable({
    headers: ["Column 1", "Column 2", "Column 3"],
    rows: [
      ["Data 1", "Data 2", "Data 3"],
      ["Data 4", "Data 5", "Data 6"],
    ],
  });

  // Save
  pdf.save("my-custom-report.pdf");
}
```

---

### **5. Chart Export**

```typescript
import {
  exportChartAsPNG,
  exportChartAsSVG,
  exportChartAsJPEG,
  copyChartToClipboard,
} from "@/utils/chartExport";

function ExportButtons() {
  const chartRef = useRef<HTMLDivElement>(null);

  const handleExportPNG = async () => {
    if (chartRef.current) {
      await exportChartAsPNG(chartRef.current, "chart.png");
    }
  };

  const handleExportSVG = async () => {
    if (chartRef.current) {
      await exportChartAsSVG(chartRef.current, "chart.svg");
    }
  };

  const handleCopyToClipboard = async () => {
    if (chartRef.current) {
      await copyChartToClipboard(chartRef.current);
      toast({ title: "Chart copied to clipboard!" });
    }
  };

  return (
    <div>
      <div ref={chartRef}>
        {/* Your chart component here */}
        <YourChartComponent />
      </div>

      <Button onClick={handleExportPNG}>Export PNG</Button>
      <Button onClick={handleExportSVG}>Export SVG</Button>
      <Button onClick={handleCopyToClipboard}>Copy to Clipboard</Button>
    </div>
  );
}
```

---

## 🎨 Complete Example: Analytics Page with All Features

```typescript
import React, { useState, useRef } from "react";
import { DateRangePicker } from "@/components/DateRangePicker";
import { AdvancedFilter, FilterConfig, FilterValue } from "@/components/AdvancedFilter";
import { DataTable, Column } from "@/components/DataTable";
import { generateAnalyticsReport } from "@/utils/pdfExport";
import { exportChartAsPNG } from "@/utils/chartExport";
import { DateRange } from "react-day-picker";

export default function AdvancedAnalytics() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [filters, setFilters] = useState<FilterValue[]>([]);
  const chartRef = useRef<HTMLDivElement>(null);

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
      type: "select",
      options: [
        { value: "jakarta", label: "Jakarta" },
        { value: "surabaya", label: "Surabaya" },
      ],
    },
  ];

  const handleExportPDF = async () => {
    await generateAnalyticsReport({
      metadata: {
        title: "AHGI Analytics Report",
        dateRange: dateRange,
        generatedBy: "Admin",
      },
      metrics: [
        { label: "Total Patients", value: "2,134" },
        { label: "Active Cases", value: "1,247" },
      ],
      tables: [
        {
          title: "Patient Data",
          data: {
            headers: ["ID", "Name", "Status"],
            rows: data.map(d => [d.id, d.name, d.status]),
          },
        },
      ],
    });
  };

  const handleExportChart = async () => {
    if (chartRef.current) {
      await exportChartAsPNG(chartRef.current, "analytics-chart.png");
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex items-center gap-4">
        <DateRangePicker value={dateRange} onChange={setDateRange} />
        <AdvancedFilter
          filters={filterConfig}
          values={filters}
          onChange={setFilters}
          onReset={() => setFilters([])}
        />
        <Button onClick={handleExportPDF}>Export PDF</Button>
        <Button onClick={handleExportChart}>Export Chart</Button>
      </div>

      {/* Chart */}
      <Card ref={chartRef}>
        {/* Your chart component */}
      </Card>

      {/* Data Table */}
      <DataTable
        data={filteredData}
        columns={columns}
        itemsPerPage={20}
      />
    </div>
  );
}
```

---

## 🎯 Features Breakdown

### **Date Range Picker**
- ✅ Dual month calendar
- ✅ From/To selection
- ✅ Visual feedback
- ✅ Auto-close on complete
- ✅ Custom format display

### **Advanced Filter**
- ✅ Multiple filter types (text, select, number, date)
- ✅ Side sheet UI
- ✅ Active filters display with badges
- ✅ Quick remove individual filters
- ✅ Reset all filters
- ✅ Apply/Cancel actions

### **Data Table**
- ✅ Column sorting (3-state: asc/desc/none)
- ✅ Custom renderers per column
- ✅ Pagination with page size selector
- ✅ First/Previous/Next/Last buttons
- ✅ Row count display
- ✅ Empty state
- ✅ Row click handler
- ✅ Responsive design

### **PDF Export**
- ✅ Professional layout
- ✅ Custom headers with logo support
- ✅ Metadata (date range, generated by, etc)
- ✅ Key metrics section
- ✅ Styled tables (alternating rows)
- ✅ Chart embedding
- ✅ Multi-page support
- ✅ Page numbering
- ✅ Auto page breaks

### **Chart Export**
- ✅ PNG export (high quality)
- ✅ SVG export (vector)
- ✅ JPEG export (with quality control)
- ✅ Copy to clipboard
- ✅ Custom filename
- ✅ Background color control
- ✅ Scale/resolution control

---

## 📊 Performance Considerations

### **Data Table**
- Pagination reduces DOM rendering
- Memoized sorting function
- Only renders visible rows
- Efficient re-renders

### **PDF Generation**
- Async processing
- Chunked data processing
- Memory-efficient for large datasets

### **Chart Export**
- Canvas-based rendering
- Configurable quality
- Optimized file sizes

---

## 🔧 Troubleshooting

### **PDF Generation Issues**

**Problem**: Charts not appearing in PDF
**Solution**: Ensure chart element is rendered and visible before export

**Problem**: PDF file too large
**Solution**: Reduce image quality or use SVG charts

### **Date Picker Issues**

**Problem**: Date picker not showing
**Solution**: Ensure `react-day-picker` styles are imported

**Problem**: Date format incorrect
**Solution**: Check `date-fns` locale settings

### **Filter Issues**

**Problem**: Filters not applying
**Solution**: Implement filter logic in your data fetch/filter function

---

## 🎓 Best Practices

1. **PDF Reports**
   - Generate PDFs on-demand, not automatically
   - Add loading states during generation
   - Show success toast after download

2. **Filtering**
   - Debounce text filter inputs
   - Persist filters in URL params for shareability
   - Clear filters on page navigation

3. **Pagination**
   - Start with reasonable page size (10-20)
   - Remember user's page size preference
   - Reset to page 1 when filters change

4. **Chart Export**
   - Use appropriate format (PNG for raster, SVG for vector)
   - Include timestamp in filenames
   - Show progress for large charts

---

## 📦 Dependencies Added

```json
{
  "dependencies": {
    "jspdf": "^2.5.2",
    "jspdf-autotable": "^3.8.4",
    "html2canvas": "^1.4.1"
  },
  "devDependencies": {
    "@types/jspdf-autotable": "^3.8.3"
  }
}
```

**Total size**: ~500KB (minified + gzipped: ~150KB)

---

## 🚀 Next Steps

1. **Install dependencies**: `npm install`
2. **Import components** into your pages
3. **Add export buttons** to Analytics page
4. **Test PDF generation** with sample data
5. **Customize styling** to match AHGI brand

---

## ✅ Checklist

- [x] Date range picker component
- [x] Advanced filter component
- [x] Data table with sorting
- [x] Pagination controls
- [x] PDF export utility
- [x] Chart export utility
- [x] TypeScript types
- [x] Documentation
- [x] Usage examples
- [x] Dependencies added

---

## 📞 Support

For issues or questions:
1. Check this documentation
2. Review component props in TypeScript
3. Check browser console for errors
4. Test with sample data first

---

**🎉 All Advanced Features Ready to Use!**

Made with ❤️ for AHGI - Revolutionizing TB Care!

