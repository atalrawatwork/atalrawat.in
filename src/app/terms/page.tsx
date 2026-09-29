import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for atalrawat.in and its free online tools.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <LegalPage title="Terms of Use" updated="September 2026">
      <p>By using this website you agree to these terms.</p>
      <h2>Use of tools</h2>
      <p>The tools are provided free of charge, as is. Use them only on content you own or have permission to modify.</p>
      <h2>No warranty</h2>
      <p>We make no guarantee that results are error-free. You are responsible for checking output before relying on it.</p>
      <h2>Changes</h2>
      <p>We may update the site and these terms at any time.</p>
    </LegalPage>
  );
}
