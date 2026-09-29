import type { ReactNode } from "react";

interface Props {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "white" | "gray";
  children: ReactNode;
}

export default function Section({ id, eyebrow, title, intro, tone = "white", children }: Props) {
  return (
    <section id={id} className={tone === "gray" ? "bg-gray-50" : "bg-white"}>
      <div className="container-x py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2 mt-2">{title}</h2>
        {intro ? <p className="mt-3 max-w-2xl text-gray-600">{intro}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
