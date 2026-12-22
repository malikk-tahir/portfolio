import { cn } from "@/lib/utils";

/** An endless row. Motion.tsx drives it; it speeds up with the scroll and pauses under the pointer or focus. */
export default function Marquee({ children, seconds = 40, reverse = false, className, label }: { children: React.ReactNode; seconds?: number; reverse?: boolean; className?: string; label: string }) {
  return (
    <div data-marquee={seconds} data-reverse={reverse || undefined} role="group" aria-label={label} className={cn("overflow-hidden", className)}>
      <div data-marquee-track className="flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div data-marquee-copy aria-hidden inert className="flex shrink-0">{children}</div>
      </div>
    </div>
  );
}
