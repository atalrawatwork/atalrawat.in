import type { Metadata } from "next";
import ToolShell from "@/components/tools/ToolShell";
import PdfWatermarkRemover from "@/components/tools/PdfWatermarkRemover";
import { toolBySlug } from "@/lib/tools";

const tool = toolBySlug("pdf-watermark-remover");

export const metadata: Metadata = {
  title: tool.title,
  description: tool.description,
  alternates: { canonical: `/tools/${tool.slug}` },
  openGraph: { title: tool.title, description: tool.description, url: `/tools/${tool.slug}` },
};

export default function Page() {
  return (
    <ToolShell slug="pdf-watermark-remover">
      <PdfWatermarkRemover />
    </ToolShell>
  );
}
