import type { Metadata } from "next";
import ToolShell from "@/components/tools/ToolShell";
import QrGenerator from "@/components/tools/QrGenerator";
import { toolBySlug } from "@/lib/tools";

const tool = toolBySlug("qr-code-generator");

export const metadata: Metadata = {
  title: tool.title,
  description: tool.description,
  alternates: { canonical: `/tools/${tool.slug}` },
  openGraph: { title: tool.title, description: tool.description, url: `/tools/${tool.slug}` },
};

export default function Page() {
  return (
    <ToolShell slug="qr-code-generator">
      <QrGenerator />
    </ToolShell>
  );
}
