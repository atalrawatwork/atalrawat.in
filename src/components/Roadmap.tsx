import TechIcon, { type IconKey } from "./TechIcon";

type Status = "done" | "now" | "next";

interface Node {
  key: IconKey;
  name: string;
  note: string;
  status: Status;
}

const NODES: readonly Node[] = [
  { key: "html", name: "HTML", note: "Semantic, accessible page structure", status: "done" },
  { key: "css", name: "CSS", note: "Responsive layouts and clean UI", status: "done" },
  { key: "js", name: "JavaScript", note: "Browser tools and interactivity", status: "done" },
  { key: "git", name: "Git", note: "Version control and GitHub workflow", status: "done" },
  { key: "react", name: "React", note: "Components, hooks, TypeScript, Next.js 15", status: "now" },
  { key: "node", name: "Node.js", note: "JavaScript on the server", status: "next" },
  { key: "express", name: "Express JS", note: "Routing and middleware for APIs", status: "next" },
  { key: "mongo", name: "MongoDB", note: "Database design and queries", status: "next" },
  { key: "api", name: "APIs", note: "Building and consuming REST APIs", status: "next" },
  { key: "deploy", name: "Deployment", note: "Hostinger for WordPress, Vercel for Next.js", status: "done" },
] as const;

const TILT = ["-rotate-[0.8deg]", "rotate-[0.6deg]", "-rotate-[0.4deg]", "rotate-[0.9deg]", "-rotate-[0.6deg]"] as const;

const BADGE: Record<Status, { label: string; cls: string }> = {
  done: { label: "✓ Done", cls: "bg-green-50 text-green-700" },
  now: { label: "● Learning now", cls: "bg-primary-tint text-primary-dark" },
  next: { label: "Up next", cls: "bg-gray-100 text-gray-600" },
};

export default function Roadmap() {
  return (
    <ol className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-5" aria-label="Tech stack roadmap">
      {NODES.map((n, i) => {
        const badge = BADGE[n.status];
        const arrow = i % 5 !== 4 && i !== NODES.length - 1;
        return (
          <li key={n.key} className="relative">
            <div className={`sketch h-full p-4 text-center ${TILT[i % TILT.length] ?? ""}`}>
              <p className="font-hand text-lg leading-none text-primary">{String(i + 1).padStart(2, "0")}</p>
              <div className="mx-auto mt-1 grid h-12 w-12 place-items-center">
                <TechIcon name={n.key} />
              </div>
              <h3 className="mt-2 font-extrabold text-gray-900">{n.name}</h3>
              <p className="mt-1 text-xs leading-5 text-gray-600">{n.note}</p>
              <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badge.cls}`}>{badge.label}</span>
            </div>
            {arrow ? (
              <span aria-hidden className="absolute -right-6 top-1/2 hidden -translate-y-1/2 font-hand text-3xl text-primary lg:block">
                →
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
