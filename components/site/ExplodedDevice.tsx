"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DISCIPLINE_COLOR, type Discipline } from "./Logo";

const W = 1800, H = 1240;

// Bottom to top. The layers share one camera, so a plain vertical offset takes the device apart.
const layers: { id: Discipline; src: string; title: string; text: string; href: string }[] = [
  { id: "deployment", src: "device-enclosure", title: "Integration & deployment", text: "Enclosures, connections, installation", href: "/services/complete-solution-development" },
  { id: "hardware", src: "device-hardware", title: "Hardware", text: "Sensors, power, peripherals", href: "/services/hardware-engineering" },
  { id: "ai", src: "device-ai", title: "AI", text: "Models running where they’re needed", href: "/services/ai-development" },
  { id: "software", src: "device-software", title: "Software", text: "Interfaces, platforms, APIs", href: "/services/custom-software" },
];

/** A rendered device in exploded view. It opens on load and assembles as the hero scrolls past. */
export default function ExplodedDevice() {
  const root = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<Discipline | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.style.setProperty("--open", "1");
      el.closest<HTMLElement>("[data-track]")?.style.setProperty("--join", "1");
      return;
    }
    let raf = 0;
    const started = performance.now();
    const frame = () => {
      raf = 0;
      const t = Math.min(1, (performance.now() - started - 250) / 1300);
      const intro = t <= 0 ? 0 : 1 - Math.pow(1 - t, 4);
      const track = el.closest<HTMLElement>("[data-track]");
      const box = (track ?? el).getBoundingClientRect();
      // Pinned hero: progress through the extra scroll. Otherwise: how far the device has moved up the screen.
      const extra = box.height - innerHeight;
      const pinned = track && getComputedStyle(track).getPropertyValue("--pin").trim() === "1";
      const own = el.getBoundingClientRect();
      const p = pinned ? -box.top / Math.max(1, extra * 0.8) : (innerHeight * 0.42 - own.top) / (own.height * 0.75);
      const scroll = Math.min(1, Math.max(0, p));
      el.style.setProperty("--open", String(intro * (1 - scroll)));
      track?.style.setProperty("--join", String(scroll));
      el.dataset.done = scroll > 0.92 ? "true" : "false";
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    const request = () => { raf ||= requestAnimationFrame(frame); };
    request();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);

  return (
    <div ref={root} className="xd" data-focus={focus ?? undefined}>
      <div className="xd-stack">
        {layers.map((l, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- pre-optimised layer
          <img
            key={l.id}
            src={`/renders/${l.src}.webp`}
            srcSet={`/renders/${l.src}-sm.webp 900w, /renders/${l.src}.webp 1800w`}
            sizes="(max-width: 900px) 92vw, 46vw"
            width={W}
            height={H}
            alt=""
            fetchPriority="high"
            className="xd-layer"
            data-id={l.id}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </div>
      <ul className="xd-labels" aria-label="What goes into an EMOQA product">
        {layers.map((l, i) => (
          <li key={l.id} style={{ "--i": i, "--c": DISCIPLINE_COLOR[l.id] } as React.CSSProperties}>
            <Link
              href={l.href}
              onPointerEnter={() => setFocus(l.id)}
              onPointerLeave={() => setFocus(null)}
              onFocus={() => setFocus(l.id)}
              onBlur={() => setFocus(null)}
            >
              <strong>{l.title}</strong>
              <span>{l.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="xd-done" aria-hidden>One complete product.</p>
    </div>
  );
}
