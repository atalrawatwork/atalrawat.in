import type { Metadata } from "next";
import ToolShell from "@/components/tools/ToolShell";
import JsonToExcel from "@/components/tools/JsonToExcel";
import { toolBySlug } from "@/lib/tools";

const tool = toolBySlug("json-to-excel");

export const metadata: Metadata = {
  title: tool.title,
  description: tool.description,
  alternates: { canonical: `/tools/${tool.slug}` },
  openGraph: { title: tool.title, description: tool.description, url: `/tools/${tool.slug}` },
};

export default function Page() {
  return (
    <ToolShell slug="json-to-excel">
      <JsonToExcel />
    </ToolShell>
  );
}
