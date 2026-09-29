import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AdSlot from "@/components/AdSlot";
import { TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Free Online Tools - QR Code, JSON to Excel, PDF",
  description:
    "Free, fast, privacy-friendly online tools by Atal Rawat: QR code generator, JSON to Excel converter and PDF watermark remover. No signup, no uploads.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <>
      <PageHero eyebrow="Tools" title="Free Online Utilities" text="Simple browser-based tools designed to help you complete common tasks quickly. No signup and no file uploads." />
      <div className="container-x py-12">
        <AdSlot placement="top" />
        <div className="grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} className="card group block">
              <span className="tool-icon mb-5">{t.icon}</span>
              <h2 className="text-xl font-bold text-gray-900">{t.name}</h2>
              <p className="mb-5 mt-2 text-[15px] text-gray-600">{t.short}</p>
              <span className="font-bold text-primary group-hover:text-primary-dark">Use Tool →</span>
            </Link>
          ))}
        </div>
        <AdSlot placement="inline" />
      </div>
    </>
  );
}
