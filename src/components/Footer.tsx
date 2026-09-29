import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";
import { POSTS } from "@/lib/blog";

export default function Footer() {
  const guides = POSTS.filter((p) => p.category === "Deployment");
  return (
    <footer className="mt-20 bg-[#111] text-white">
      <div className="container-x grid gap-10 pb-11 pt-14 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <p className="text-2xl font-extrabold">Atal<span className="text-primary">Rawat</span></p>
          <p className="mt-3 max-w-xs text-sm text-zinc-400">
            Full-Stack Web Developer, WordPress Expert and SEO Specialist in Jaipur, Rajasthan, India.
          </p>
          <p className="mt-3 text-sm text-zinc-500">
            <a href={SITE.sameAs[0]} rel="noopener" className="hover:text-white">goviira.com</a>
            {" · "}
            <a href={SITE.sameAs[1]} rel="noopener" className="hover:text-white">fitbyatal.in</a>
            {SITE.github ? (<>{" · "}<a href={SITE.github} rel="noopener me" className="hover:text-white">GitHub</a></>) : null}
          </p>
        </div>
        <FooterCol title="Pages" items={NAV.map((n) => ({ href: n.href, label: n.label }))} />
        <FooterCol title="Free Tools" items={TOOLS.map((t) => ({ href: `/tools/${t.slug}`, label: t.name }))} />
        <FooterCol title="Deployment guides" items={guides.map((g) => ({ href: `/blog/${g.slug}`, label: g.short }))} />
      </div>
      <div className="border-t border-[#2a2a2a]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[13px] text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[15px] font-bold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-zinc-400">
        {items.map((i) => (
          <li key={i.href}><Link href={i.href} className="hover:text-white">{i.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
