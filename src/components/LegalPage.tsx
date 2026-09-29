import type { ReactNode } from "react";
import PageHero from "./PageHero";

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

export default function LegalPage({ title, updated, children }: Props) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={`Last updated: ${updated}`} />
      <div className="container-x prose-x max-w-3xl py-12">{children}</div>
    </>
  );
}
