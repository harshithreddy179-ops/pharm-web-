"use client";

import { useEffect, useState } from "react";

/** A 24-hour dial with the current India time. The store never closes,
 *  so the whole ring is green and the hand just shows "now". */
export default function OpenDial() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const ist = now
    ? new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }))
    : null;
  const minutes = ist ? ist.getHours() * 60 + ist.getMinutes() : 0;
  const angle = (minutes / 1440) * 360;
  const timeLabel = ist
    ? ist.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })
    : "";

  const ticks = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[15rem] sm:max-w-[20rem]">
      <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Open 24 hours, every day">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="1" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22c55e" stopOpacity="0" />
            <stop offset="1" stopColor="#22c55e" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="96" fill="#fff" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="url(#ring)" strokeWidth="12" />
        <path className="sweep" d="M100 100 L100 22 A78 78 0 0 1 155 45 Z" fill="url(#sweepGrad)" />
        {ticks.map((i) => {
          const a = (i / 24) * 2 * Math.PI;
          const big = i % 6 === 0;
          const r1 = big ? 62 : 66;
          return (
            <line
              key={i}
              x1={100 + Math.sin(a) * r1}
              y1={100 - Math.cos(a) * r1}
              x2={100 + Math.sin(a) * 71}
              y2={100 - Math.cos(a) * 71}
              stroke={big ? "#166534" : "#86efac"}
              strokeWidth={big ? 2.5 : 1.5}
              strokeLinecap="round"
            />
          );
        })}
        {[
          ["12 AM", 100, 50],
          ["6 AM", 150, 103],
          ["12 PM", 100, 157],
          ["6 PM", 50, 103],
        ].map(([t, x, y]) => (
          <text key={t as string} x={x as number} y={y as number} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#4b5563">
            {t}
          </text>
        ))}
        {now && (
          <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px", transition: "transform 1s" }}>
            <line x1="100" y1="100" x2="100" y2="38" stroke="#14532d" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}
        <circle cx="100" cy="100" r="5" fill="#14532d" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 -bottom-1 text-center">
        <span className="inline-block rounded-full bg-brand-700 px-4 py-1.5 text-sm font-bold tracking-wide text-white shadow-md">
          {timeLabel ? `Open now · ${timeLabel}` : "Open now"}
        </span>
      </div>
    </div>
  );
}
