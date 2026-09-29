import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web Development Services in Jaipur | WordPress & Full-Stack",
  description:
    "Custom WordPress development, WooCommerce e-commerce, and Full-Stack engineering with React, TypeScript, Next.js and Tailwind CSS. Hire a web developer in Jaipur, India.",
  alternates: { canonical: "/services" },
};

const WP = [
  ["E-Commerce Setups", "WooCommerce stores with product catalogs, variations, coupons and tax setup."],
  ["Payment Nodes", "Razorpay, UPI, cards and COD gateways configured and tested end to end."],
  ["Order Workflows", "Order status automation, invoices, email/WhatsApp notifications and inventory."],
  ["Custom Themes & Plugins", "Lightweight, hand-built themes and plugins instead of bloated page builders."],
  ["Speed & Core Web Vitals", "Caching, image optimization and clean code for green PageSpeed scores."],
  ["Hostinger Setup & Migration", "Domain, hosting, SSL, email and safe migration of existing sites to Hostinger."],
  ["Technical SEO", "Schema markup, sitemaps, clean URLs and on-page optimization for local ranking."],
] as const;

const FS = [
  ["React & TypeScript", "Type-safe component architecture with reusable hooks and clean state management."],
  ["Next.js 15 (App Router)", "SSR/SSG, metadata API, dynamic sitemaps and SEO-first routing."],
  ["Tailwind CSS", "Responsive, accessible, design-system driven interfaces."],
  ["Git, GitHub & Deployment", "VS Code + GitHub workflow with automatic deploys to Vercel or Hostinger Node.js Apps."],
  ["Node.js, Express & MongoDB", "REST APIs, auth and database design. Actively expanding into this stack."],
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url },
  areaServed: "India",
  serviceType: ["WordPress Development", "Full-Stack Web Development", "SEO"],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PageHero eyebrow="Services" title="Web development that ships and ranks" text="Custom WordPress and modern full-stack solutions for businesses in Jaipur and across India." />

      <Section id="wordpress" eyebrow="01 · WordPress" title="Custom WordPress Development" intro="Operational stores and business sites, from checkout to fulfilment.">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WP.map(([t, d]) => (
            <article key={t} className="card"><h3 className="font-semibold text-gray-900">{t}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{d}</p></article>
          ))}
        </div>
      </Section>

      <Section id="fullstack" eyebrow="02 · Full-Stack" title="Full-Stack Engineering" intro="Modern apps with React, TypeScript, Next.js and Tailwind CSS. Node/Express/Mongo integrations are on the roadmap.">
        <div className="grid gap-5 md:grid-cols-2">
          {FS.map(([t, d]) => (
            <article key={t} className="card"><h3 className="font-semibold text-gray-900">{t}</h3><p className="mt-2 text-sm leading-6 text-gray-600">{d}</p></article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsappLink("Hi Atal, I want a quote for a web project.")} target="_blank" rel="noopener noreferrer" className="btn-primary">Get a Quote on WhatsApp</a>
          <Link href="/contact" className="btn-ghost">Contact</Link>
        </div>
      </Section>
    </>
  );
}
