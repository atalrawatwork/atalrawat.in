import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Atal Bihari Rawat | Hire a Web Developer in Jaipur",
  description: "Contact Atal Bihari Rawat on WhatsApp or email for WordPress, Next.js and SEO projects in Jaipur and across India.",
  alternates: { canonical: "/contact" },
};

interface ContactCard {
  icon: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  external: boolean;
}

export default function ContactPage() {
  const cards: ContactCard[] = [
    { icon: "💬", title: "WhatsApp", text: "Fastest way to reach me.", href: whatsappLink(), cta: "Chat on WhatsApp", external: true },
    { icon: "✉️", title: "Email", text: SITE.email, href: `mailto:${SITE.email}`, cta: "Send an email", external: false },
    { icon: "📍", title: "Location", text: "Jaipur, Rajasthan, India", href: "https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan", cta: "View on map", external: true },
    { icon: "🌐", title: "Live work", text: "goviira.com · fitbyatal.in", href: SITE.sameAs[0], cta: "See a project", external: true },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build something great" text="Tell me about your website, store or web app. I usually reply the same day." />
      <Section eyebrow="Get in touch" title="Choose how to connect">
        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((c) => (
            <div key={c.title} className="card flex flex-col">
              <span className="text-3xl" aria-hidden>{c.icon}</span>
              <h2 className="mt-3 font-semibold text-gray-900">{c.title}</h2>
              <p className="mt-1 flex-1 text-sm text-gray-600">{c.text}</p>
              <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-ghost mt-5 self-start">{c.cta} →</a>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
