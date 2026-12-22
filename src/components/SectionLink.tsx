"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { scrollToTarget } from "@/lib/scroll";

/** An in-page link that glides to its section through the smooth scroller. */
export default function SectionLink({ to, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { to: string }) {
  return (
    <Link
      href={`#${to}`}
      scroll={false}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        scrollToTarget(to);
      }}
      {...props}
    />
  );
}
