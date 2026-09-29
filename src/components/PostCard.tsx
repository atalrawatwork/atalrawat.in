import Link from "next/link";
import { fmtDate, type Post } from "@/lib/blog";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col">
      <span className="w-fit rounded-full bg-primary-tint px-2.5 py-0.5 text-[11px] font-bold text-primary-dark">{post.category}</span>
      <h3 className="mt-3 text-lg font-bold leading-snug text-gray-900 group-hover:text-primary">{post.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{post.description}</p>
      <p className="mt-4 text-xs text-gray-500">{fmtDate(post.date)} · {post.readMin} min read</p>
    </Link>
  );
}
