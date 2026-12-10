"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

export function SubscribeButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-fit">
      <div className="flex w-fit overflow-hidden rounded-lg border border-[var(--line)] text-sm text-[var(--ink-dim)] transition-colors hover:border-[var(--line-strong)]">
        <a
          href="/rss.xml"
          className="inline-flex items-center gap-2 px-3 py-2 transition-colors hover:bg-white/[0.04] hover:text-white"
        >
          <Icon.rss className="h-4 w-4" />
          Subscribe via RSS
        </a>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="More feed options"
          className="inline-flex w-9 cursor-pointer items-center justify-center border-l border-[var(--line)] transition-colors hover:bg-white/[0.04] hover:text-white focus:outline-none"
        >
          <Icon.chevronDown
            className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-1.5 min-w-44 rounded-lg border border-[var(--line)] bg-[var(--bg-soft)] p-1 text-sm text-[var(--ink-dim)] shadow-xl shadow-black/40"
        >
          <a
            role="menuitem"
            href="/atom.xml"
            onClick={() => setOpen(false)}
            className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 outline-none transition-colors hover:bg-white/[0.05] hover:text-white focus:bg-white/[0.05] focus:text-white"
          >
            <Icon.atom className="h-4 w-4" />
            Atom feed
          </a>
        </div>
      )}
    </div>
  );
}
