import type { Metadata } from "next";
import Link from "next/link";
import HeroStage from "@/components/HeroStage";
import HeroPhoto from "@/components/HeroPhoto";
import Roadmap from "@/components/Roadmap";
import ProjectShowcase from "@/components/ProjectShowcase";
import Section from "@/components/Section";
import PostCard from "@/components/PostCard";
import AdSlot from "@/components/AdSlot";
import { TOOLS } from "@/lib/tools";
import { POSTS } from "@/lib/blog";
import { whatsappLink } from "@/lib/site";
import { findPhoto } from "@/lib/photo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const SKILLS = ["WordPress", "Next.js 15", "React", "TypeScript", "Tailwind CSS", "SEO", "Git & GitHub", "Vercel", "Hostinger"] as const;

const WORKFLOW = [
  { icon: "💻", name: "VS Code", note: "Editor, terminal and Git in one place", slug: "vs-code-git-github-setup" },
  { icon: "🐙", name: "Git & GitHub", note: "Version control and cloud backup", slug: "vs-code-git-github-setup" },
  { icon: "▲", name: "Vercel", note: "Next.js deploys on every push", slug: "deploy-nextjs-on-vercel" },
  { icon: "🌐", name: "Hostinger", note: "WordPress, static sites and Node.js apps", slug: "deploy-website-on-hostinger" },
] as const;

export default function HomePage() {
  const photo = findPhoto();
  return (
    <>
      <HeroStage>
        <div className="container-x grid items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="eyebrow">Web Developer · Jaipur, Rajasthan</p>
            <h1 className="h1 mt-3">
              <span aria-hidden>👋 </span>Hi, I&apos;m <span className="marker">Atal Bihari Rawat</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-gray-600">
              Building lightweight utilities and web apps using Next.js &amp; TypeScript 🚀 I also build fast WordPress
              stores and search-friendly websites for businesses across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#projects" className="btn-primary">View Projects</Link>
              <Link href="/tools" className="btn-ghost">Free Online Tools</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp Me</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core skills">
              {SKILLS.map((s) => (
                <li key={s} className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700">{s}</li>
              ))}
            </ul>
          </div>
          <HeroPhoto src={photo} />
        </div>
      </HeroStage>

      <div className="container-x"><AdSlot placement="top" /></div>

      <Section id="journey" tone="gray" eyebrow="📍 My Journey & Skills" title="Tech stack covered" intro="Step by step: from the web basics to a complete full-stack pathway, and where I am on it right now.">
        <Roadmap />
      </Section>

      <Section id="projects" eyebrow="📂 Live Projects" title="Hover or click to preview" intro="Pick a project and the live site opens right here, no tab redirection.">
        <ProjectShowcase />
      </Section>

      <Section tone="gray" eyebrow="🛠️ Free Tools" title="Lightweight online utilities" intro="Simple browser-based tools designed to help you complete common tasks quickly. Your files never leave your device.">
        <div className="grid gap-5 md:grid-cols-3">
          {TOOLS.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} className="card group block !p-7">
              <span className="tool-icon mb-5">{t.icon}</span>
              <h3 className="text-xl font-bold text-gray-900">{t.name}</h3>
              <p className="mb-5 mt-2 text-[15px] text-gray-600">{t.short}</p>
              <span className="font-bold text-primary group-hover:text-primary-dark">Use Tool →</span>
            </Link>
          ))}
        </div>
      </Section>

      <div className="container-x"><AdSlot placement="inline" /></div>

      <Section eyebrow="🚀 Deployment" title="How I build and ship" intro="My daily workflow, explained step by step so you can follow it too.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW.map((w) => (
            <Link key={w.name} href={`/blog/${w.slug}`} className="card block">
              <span className="text-3xl" aria-hidden>{w.icon}</span>
              <h3 className="mt-3 font-extrabold text-gray-900">{w.name}</h3>
              <p className="mt-1 text-sm text-gray-600">{w.note}</p>
              <span className="mt-3 inline-block text-sm font-bold text-primary">Read the guide →</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="gray" eyebrow="✍️ Blog" title="Latest guides">
        <div className="grid gap-5 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
        <p className="mt-8"><Link href="/blog" className="font-bold text-primary hover:text-primary-dark">All guides →</Link></p>
      </Section>
    </>
  );
}
