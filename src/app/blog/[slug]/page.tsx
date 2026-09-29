import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import PostBody from "@/components/PostBody";
import PostCard from "@/components/PostCard";
import { POSTS, fmtDate, getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { toolBySlug } from "@/lib/tools";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: [...post.keywords],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, url: `/blog/${post.slug}`, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE.url}/blog/${post.slug}`;
  const tool = post.tool ? toolBySlug(post.tool) : null;
  const related = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: url,
    keywords: post.keywords.join(", "),
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={crumbs} />
      <article>
        <header className="border-b border-gray-200 bg-gray-50">
          <div className="container-x max-w-[820px] py-12">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
              <Link href="/blog" className="hover:text-primary">Blog</Link> / <span>{post.category}</span>
            </nav>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-gray-600">{post.description}</p>
            <p className="mt-4 text-sm text-gray-500">By {SITE.name} · {fmtDate(post.date)} · {post.readMin} min read</p>
          </div>
        </header>

        <div className="container-x max-w-[820px] py-10">
          <AdSlot placement="top" />
          <PostBody blocks={post.body} />
          <AdSlot placement="inline" />

          {tool ? (
            <div className="sketch mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="font-hand text-2xl leading-none text-primary">Try it now</p>
                <p className="mt-1 font-extrabold text-gray-900">{tool.name}</p>
                <p className="text-sm text-gray-600">{tool.short}</p>
              </div>
              <Link href={`/tools/${tool.slug}`} className="btn-primary">Open tool →</Link>
            </div>
          ) : null}
        </div>
      </article>

      {related.length ? (
        <section className="border-t border-gray-200 bg-gray-50">
          <div className="container-x py-12">
            <h2 className="h2">Keep reading</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      ) : null}
    </>
  );
}
