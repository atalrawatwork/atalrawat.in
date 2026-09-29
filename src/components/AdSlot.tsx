"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Placement = "top" | "inline";

interface Props {
  placement: Placement;
  className?: string;
}

const SLOTS: Record<Placement, string | undefined> = {
  top: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP,
  inline: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INLINE,
};

/** Google AdSense responsive unit. Renders nothing until the env vars are set. */
export default function AdSlot({ placement, className = "" }: Props) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = SLOTS[placement];
  const pushed = useRef<boolean>(false);

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      /* ad blocker or script not ready */
    }
  }, [client, slot]);

  if (!client || !slot) return null;

  return (
    <aside aria-label="Advertisement" className={`my-8 overflow-hidden ${className}`}>
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-gray-400">Advertisement</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
