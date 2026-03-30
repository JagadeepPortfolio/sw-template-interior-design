"use client";

export default function MarqueeStrip({ items, separator = "·", speed = 30 }) {
  const content = items.join(` ${separator} `) + ` ${separator} `;

  return (
    <div className="overflow-hidden border-y border-border-copper py-5 bg-surface-accent">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ "--marquee-speed": `${speed}s` }}
      >
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-display text-cream/60 text-lg lg:text-xl italic tracking-wide px-4"
            aria-hidden={i === 1}
          >
            {content}
          </span>
        ))}
      </div>
    </div>
  );
}
