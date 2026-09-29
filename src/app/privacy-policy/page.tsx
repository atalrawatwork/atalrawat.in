import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How atalrawat.in handles data, cookies and Google AdSense advertising.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="September 2026">
      <p>This policy explains how atalrawat.in handles information when you use the website and its free tools.</p>
      <h2>Your files stay with you</h2>
      <p>The QR Code Generator, JSON to Excel Converter and PDF tool run in your browser. Text, JSON data and PDF files you use are not uploaded to our servers.</p>
      <h2>Cookies and advertising</h2>
      <p>We use Google AdSense to show ads. Google and its partners may use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at <a href="https://www.google.com/settings/ads" rel="noopener">Google Ads Settings</a>.</p>
      <h2>Analytics</h2>
      <p>We may use privacy-respecting analytics to understand traffic. No personally identifiable information is sold.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </LegalPage>
  );
}
