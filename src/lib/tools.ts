export interface ToolMeta {
  slug: string;
  name: string;
  icon: string;
  short: string;
  title: string;
  description: string;
}

export const TOOLS: readonly ToolMeta[] = [
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    icon: "QR",
    short: "QR codes for URLs, text, email, Wi-Fi and contacts.",
    title: "QR Code Generator Online - Free QR Maker",
    description:
      "Create QR codes online for free. Generate QR codes for URLs, text, email, Wi-Fi and vCard contacts. Download as PNG. No signup, runs in your browser.",
  },
  {
    slug: "json-to-excel",
    name: "JSON to Excel Converter",
    icon: "JSON",
    short: "Validate JSON and convert it to an .xlsx spreadsheet.",
    title: "JSON to Excel Converter Online - Free JSON to XLSX",
    description:
      "Convert JSON to Excel (.xlsx) online for free. Validate JSON, preview the table and download a spreadsheet. Nested objects are flattened automatically.",
  },
  {
    slug: "pdf-watermark-remover",
    name: "PDF Watermark Remover",
    icon: "PDF",
    short: "Remove annotation-type watermarks and clean PDF metadata in your browser.",
    title: "PDF Watermark Remover Online - Free PDF Cleaner",
    description:
      "Remove annotation-type watermarks and clean metadata from PDF files directly in your browser. Files are never uploaded to a server.",
  },
] as const;

export const toolBySlug = (slug: string): ToolMeta => {
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool: ${slug}`);
  return t;
};
