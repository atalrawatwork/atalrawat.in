import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for atalrawat.in tools and content.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <LegalPage title="Disclaimer" updated="September 2026">
      <p>Information and tools on this website are provided for general purposes. We are not liable for any loss arising from their use.</p>
      <p>Do not use the PDF tool to remove watermarks or protections from documents you do not have the right to edit.</p>
      <p>External links (including embedded project previews) are owned by their respective sites.</p>
    </LegalPage>
  );
}
