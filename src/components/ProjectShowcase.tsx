"use client";

import { useState } from "react";

interface Project {
  id: string;
  icon: string;
  name: string;
  blurb: string;
  url: string;
  display: string;
}

const PROJECTS: readonly Project[] = [
  { id: "goviira", icon: "🛍️", name: "Goviira", blurb: "WordPress e-commerce store with payments and order workflows.", url: "https://goviira.com", display: "goviira.com" },
  { id: "Gaurav-gimbal", icon: "📷", name: "Gaurav-gimbal", blurb: "with fully claud ai ", url: "https://gaurav-gimbal.vercel.app/", display: "https://gaurav-gimbal.vercel.app/" },
  { id: "fitbyatal", icon: "💪", name: "FitByAtal", blurb: "Fitness platform built on WordPress.", url: "https://fitbyatal.in", display: "fitbyatal.in" },
  { id: "atalrawat", icon: "🛠️", name: "AtalRawat.in", blurb: "Lightweight online tools built with Next.js and TypeScript.", url: "/tools", display: "atalrawat.in/tools" },
] as const;

export default function ProjectShowcase() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0]!.id);
  const [loaded, setLoaded] = useState<boolean>(false);
  const active = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]!;

  const select = (id: string): void => {
    if (id === activeId) return;
    setLoaded(false);
    setActiveId(id);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Select project" className="flex flex-col gap-4">
        <p className="font-hand text-2xl text-primary">Select project:</p>
        {PROJECTS.map((p, i) => {
          const on = p.id === activeId;
          return (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => select(p.id)}
              onMouseEnter={() => select(p.id)}
              className={`p-4 text-left transition-colors ${on ? "sketch !bg-primary-tint" : "rounded-xl border border-gray-200 bg-white hover:border-primary"}`}
            >
              <span className="flex items-center gap-2 font-extrabold text-gray-900">
                <span aria-hidden>{p.icon}</span> {i + 1}. {p.name}
              </span>
              <span className="mt-1 block text-sm leading-5 text-gray-600">{p.blurb}</span>
            </button>
          );
        })}
      </div>

      <div className="sketch overflow-hidden">
        <div className="flex items-center gap-3 border-b-2 border-[#1f1235] bg-gray-50 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-3 w-3 rounded-full border border-[#1f1235] bg-red-300" />
            <i className="h-3 w-3 rounded-full border border-[#1f1235] bg-amber-300" />
            <i className="h-3 w-3 rounded-full border border-[#1f1235] bg-green-300" />
          </span>
          <div className="flex-1 truncate rounded-md border border-gray-300 bg-white px-3 py-1 text-xs text-gray-600">🔒 {active.display}</div>
          <a href={active.url} target="_blank" rel="noopener noreferrer" className="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-semibold text-gray-800 hover:border-primary hover:text-primary">
            Open ↗
          </a>
        </div>
        <div className="relative aspect-[16/11] w-full bg-white">
          {!loaded ? <div className="absolute inset-0 grid place-items-center bg-gray-50 text-sm text-gray-500">Loading {active.name}…</div> : null}
          <iframe
            key={active.id}
            src={active.url}
            title={`${active.name} live preview`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
        <p className="border-t border-gray-200 bg-gray-50 px-4 py-2 text-xs text-gray-500">
          Preview blank? The site may block embedding. Use “Open ↗” to view it in a new tab.
        </p>
      </div>
    </div>
  );
}
