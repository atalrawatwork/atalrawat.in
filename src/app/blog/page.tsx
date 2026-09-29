import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog - Free Tool Guides & Deployment Tutorials",
  description:
    "Practical guides by Atal Rawat: how to create QR codes, convert JSON to Excel, handle PDF watermarks, and deploy websites with VS Code, Git, GitHub, Vercel and Hostinger.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE.shortName} Blog`,
    url: `${SITE.url}/blog`,
    blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
  };
  const tools = POSTS.filter((p) => p.category === "Tools");
  const deploy = POSTS.filter((p) => p.category === "Deployment");
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow="Blog" title="Guides & tutorials" text="How-tos for the free tools on this site, plus my deployment workflow with VS Code, Git, GitHub, Vercel and Hostinger." />
      <div className="container-x py-12">
        <AdSlot placement="top" />
        <h2 className="h2">Free tool guides</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">{tools.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        <AdSlot placement="inline" />
        <h2 className="h2 mt-12">Deployment &amp; workflow</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">{deploy.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </div>
    </>
  );
}
