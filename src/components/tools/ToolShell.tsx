import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { TOOLS, toolBySlug } from "@/lib/tools";
import { TOOL_CONTENT } from "@/lib/tool-content";
import { postsByTool } from "@/lib/blog";

interface Props {
  slug: string;
  children: ReactNode;
}

export default function ToolShell({ slug, children }: Props) {
  const tool = toolBySlug(slug);
  const content = TOOL_CONTENT[slug];
  const faqs = content?.faqs ?? [];
  const sections = content?.sections ?? [];
  const guides = postsByTool(slug);
  const url = `${SITE.url}/tools/${tool.slug}`;

  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url,
    description: tool.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE.url}/tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={app} />
      {faqs.length ? <JsonLd data={faqLd} /> : null}
      <JsonLd data={crumbs} />
      <PageHero eyebrow={`${tool.icon} tool`} title={tool.title.split(" - ")[0] ?? tool.name} text={tool.short} />

      <div className="container-x py-10">
        <AdSlot placement="top" />
        <div className="max-w-[900px] rounded-xl border border-gray-200 bg-white p-5 sm:p-7">{children}</div>
        <div className="notice notice-info mt-5 max-w-[900px]">
          <strong>Privacy:</strong> this tool runs in your browser. The information you enter is not intentionally uploaded to our server.
        </div>
        <AdSlot placement="inline" />

        <div className="prose-x mt-10 max-w-[800px]">
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.steps ? <ol>{s.steps.map((t) => <li key={t}>{t}</li>)}</ol> : null}
            </section>
          ))}
        </div>

        {guides.length ? (
          <div className="mt-8 max-w-[800px] rounded-xl border border-primary/30 bg-primary-tint p-5">
            <p className="font-bold text-gray-900">Read the full guide</p>
            <ul className="mt-2 space-y-1">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/blog/${g.slug}`} className="font-semibold text-primary hover:text-primary-dark">{g.title} →</Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {faqs.length ? (
          <section className="mt-12 max-w-[800px]" aria-labelledby="faq">
            <h2 id="faq" className="h2">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-4">
                  <summary className="cursor-pointer font-bold text-gray-900">{f.q}</summary>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-14">
          <p className="eyebrow">More tools</p>
          <h2 className="h2 mt-1">Try Our Other Tools</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {TOOLS.filter((t) => t.slug !== slug).map((t) => (
              <Link key={t.slug} href={`/tools/${t.slug}`} className="card flex items-start gap-4">
                <span className="tool-icon shrink-0">{t.icon}</span>
                <span>
                  <span className="block font-bold text-gray-900">{t.name}</span>
                  <span className="text-sm text-gray-600">{t.short}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
