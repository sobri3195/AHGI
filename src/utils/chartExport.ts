// Chart Export Utilities
// Supports PNG and SVG export for charts

export async function exportChartAsPNG(
  chartElement: HTMLElement,
  filename: string
): Promise<void> {
  try {
    // Use html2canvas if available, otherwise use fallback
    if (typeof window !== "undefined") {
      // Dynamic import html2canvas
      const html2canvas = (await import("html2canvas")).default;

      const canvas = await html2canvas(chartElement, {
        backgroundColor: "#ffffff",
        scale: 2, // Higher quality
      });

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.click();
          URL.revokeObjectURL(url);
        }
      });
    }
  } catch (error) {
    console.error("Error exporting chart as PNG:", error);
    // Fallback: manual screenshot instruction
    alert(
      "Please right-click on the chart and select 'Save image as...' to download."
    );
  }
}

export async function exportChartAsSVG(
  chartElement: HTMLElement,
  filename: string
): Promise<void> {
  try {
    // Find SVG element within the chart
    const svgElement = chartElement.querySelector("svg");

    if (!svgElement) {
      throw new Error("No SVG element found in chart");
    }

    // Clone and serialize SVG
    const svgClone = svgElement.cloneNode(true) as SVGElement;

    // Add XML namespace if not present
    if (!svgClone.getAttribute("xmlns")) {
      svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    }

    // Get SVG string
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgClone);

    // Create blob and download
    const blob = new Blob([svgString], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error exporting chart as SVG:", error);
    throw error;
  }
}

export async function exportChartAsJPEG(
  chartElement: HTMLElement,
  filename: string,
  quality: number = 0.95
): Promise<void> {
  try {
    const html2canvas = (await import("html2canvas")).default;

    const canvas = await html2canvas(chartElement, {
      backgroundColor: "#ffffff",
      scale: 2,
    });

    // Convert canvas to JPEG
    canvas.toBlob(
      (blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.click();
          URL.revokeObjectURL(url);
        }
      },
      "image/jpeg",
      quality
    );
  } catch (error) {
    console.error("Error exporting chart as JPEG:", error);
  }
}

export function copyChartToClipboard(chartElement: HTMLElement): Promise<void> {
  return new Promise(async (resolve, reject) => {
    try {
      const html2canvas = (await import("html2canvas")).default;

      const canvas = await html2canvas(chartElement, {
        backgroundColor: "#ffffff",
        scale: 2,
      });

      canvas.toBlob(async (blob) => {
        if (blob) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ "image/png": blob }),
            ]);
            resolve();
          } catch (error) {
            reject(error);
          }
        } else {
          reject(new Error("Failed to convert canvas to blob"));
        }
      });
    } catch (error) {
      reject(error);
    }
  });
}

// Get chart data URL for embedding
export async function getChartDataURL(
  chartElement: HTMLElement,
  format: "png" | "jpeg" = "png"
): Promise<string> {
  const html2canvas = (await import("html2canvas")).default;

  const canvas = await html2canvas(chartElement, {
    backgroundColor: "#ffffff",
    scale: 2,
  });

  return canvas.toDataURL(`image/${format}`);
}

