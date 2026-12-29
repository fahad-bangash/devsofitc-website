import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Original, lightweight SVG cover art for blog posts (no stock imagery).
 * Each `cover` theme draws a different abstract pattern in brand colours.
 */
export function BlogCover({
  theme,
  label,
  className,
}: {
  theme: "network" | "orbit" | "grid" | "wave";
  label?: string;
  className?: string;
}) {
  const gradientId = useId();
  return (
    <div
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("relative overflow-hidden bg-navy-900", className)}
    >
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={gradientId} cx="75%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#00bdff" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0b4d72" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#081335" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${gradientId})`} />
        {theme === "network" && (
          <g stroke="#69d7ff" strokeOpacity="0.5" fill="#d3f3ff">
            {[
              [40, 60, 130, 30], [130, 30, 210, 90], [210, 90, 300, 50], [300, 50, 370, 110], [210, 90, 170, 170],
              [170, 170, 260, 200], [260, 200, 330, 160], [330, 160, 370, 110], [40, 60, 90, 150], [90, 150, 170, 170],
              [300, 50, 330, 160], [130, 30, 90, 150],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
            {[[40, 60], [130, 30], [210, 90], [300, 50], [370, 110], [170, 170], [260, 200], [330, 160], [90, 150]].map(
              ([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={i % 2 ? 3 : 4.5} />
              ),
            )}
          </g>
        )}
        {theme === "orbit" && (
          <g fill="none" stroke="#69d7ff">
            {[30, 60, 90, 120].map((r, i) => (
              <ellipse key={r} cx="280" cy="120" rx={r * 1.4} ry={r} strokeOpacity={0.55 - i * 0.1} />
            ))}
            <circle cx="280" cy="120" r="14" fill="#00bdff" stroke="none" />
            <circle cx="238" cy="92" r="5" fill="#d3f3ff" stroke="none" />
            <circle cx="390" cy="150" r="4" fill="#d3f3ff" stroke="none" />
            <circle cx="160" cy="160" r="4" fill="#d3f3ff" stroke="none" />
          </g>
        )}
        {theme === "grid" && (
          <g>
            {Array.from({ length: 8 }).map((_, row) =>
              Array.from({ length: 13 }).map((_, col) => {
                const on = (row * 7 + col * 3) % 5 === 0;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={col * 32 + 6}
                    y={row * 32 - 4}
                    width="24"
                    height="24"
                    rx="5"
                    fill={on ? "#00bdff" : "#69d7ff"}
                    fillOpacity={on ? 0.75 : 0.08}
                  />
                );
              }),
            )}
          </g>
        )}
        {theme === "wave" && (
          <g fill="none" strokeWidth="1.5">
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={i}
                d={`M-10 ${150 + i * 8} C 80 ${90 + i * 10}, 160 ${210 - i * 6}, 260 ${130 + i * 6} S 380 ${80 + i * 8}, 420 ${110 + i * 7}`}
                stroke="#69d7ff"
                strokeOpacity={0.15 + i * 0.07}
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
