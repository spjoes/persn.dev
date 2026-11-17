"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

/** /card is a standalone page without the header and footer. */
export function ConditionalHeader() {
  const pathname = usePathname();
  if (pathname === "/card") return null;
  return <SiteHeader />;
}

export function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname === "/card") return null;
  return <SiteFooter />;
}
