import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import Timeline from "@/components/Timeline";
import Roadmap from "@/components/Roadmap";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Atal Bihari Rawat | Web Developer from Jaipur",
  description:
    "Journey of Atal Bihari Rawat: 12th PCM 90% from Bharatpur, BCA from Rajasthan University, WordPress expert now moving into the Next.js, TypeScript and Node full-stack ecosystem.",
  alternates: { canonical: "/about" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Full-Stack Web Developer & WordPress Expert",
  homeLocation: { "@type": "Place", name: "Bharatpur, Rajasthan, India" },
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Rajasthan" },
  sameAs: [...SITE.sameAs],
};

const EDU = [
  ["10th", "71%", "Bharatpur, Rajasthan"],
  ["12th (PCM)", "90%", "Bharatpur, Rajasthan"],
  ["BCA", "68%", "University of Rajasthan"],
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={person} />
      <PageHero eyebrow="About Atal Rawat" title="From Bharatpur to full-stack" text="Based in Jaipur, originally from Bharatpur, Rajasthan. A web developer focused on useful websites, online tools and practical digital projects." />

      <Section eyebrow="Who I am" title="Hi, I'm Atal Rawat">
        <div className="prose-x max-w-3xl">
          <p>
            I&apos;m a web developer interested in building useful websites, online tools and practical digital projects.
            I started with WordPress and delivered live platforms such as goviira.com and fitbyatal.in. Today I work with
            HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS and Next.js 15, and I care about technical SEO and
            websites that are simple to use.
          </p>
          <p>
            AtalRawat.in is one of my web projects. It provides lightweight online utilities that help people complete
            common digital tasks without accounts or distracting elements. Wherever technically possible, the tools
            process information directly in your browser.
          </p>
        </div>
      </Section>

      <Section tone="gray" eyebrow="Education" title="Academic foundation">
        <div className="grid gap-5 md:grid-cols-3">
          {EDU.map(([a, b, c]) => (
            <div key={a} className="card">
              <p className="text-3xl font-extrabold text-primary">{b}</p>
              <p className="mt-1 font-bold text-gray-900">{a}</p>
              <p className="text-sm text-gray-600">{c}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Professional adaptation" title="Journey & milestones" intro="From school and BCA to WordPress mastery, and now the modern full-stack ecosystem.">
        <Timeline />
      </Section>

      <Section tone="gray" eyebrow="📍 Skills" title="Tech stack covered" intro="The pathway I am following, and where I am on it.">
        <Roadmap />
      </Section>

      <Section eyebrow="Approach" title="Simple, useful and lightweight">
        <div className="prose-x max-w-3xl">
          <p>I prefer websites that are easy to understand: clear navigation, readable content and tools that do one job well. The focus is usability, performance and useful functionality.</p>
          <p>
            Want to work together? See my <Link href="/services">services</Link> or <Link href="/contact">get in touch</Link>.
          </p>
        </div>
      </Section>
    </>
  );
}
