"use client";
import { useRef, useCallback } from "react";
import Link from "next/link";

export default function MagneticButton({ children, className = "", href, target, rel, isLink = false, onClick }) {
  const ref = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    const inner = el.querySelector(".magnetic-inner");
    if (inner) inner.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
    el.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    const inner = el.querySelector(".magnetic-inner");
    if (inner) {
      inner.style.transform = "translate(0, 0)";
      inner.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    }
    setTimeout(() => {
      if (el) el.style.transition = "";
      if (inner) inner.style.transition = "";
    }, 500);
  }, []);

  const props = {
    ref,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { display: "inline-flex", willChange: "transform" },
  };

  // Use Next.js Link for internal navigation, <a> for external
  if (isLink) {
    return (
      <Link href={href} {...props}>
        <span className="magnetic-inner">{children}</span>
      </Link>
    );
  }

  return (
    <a href={href} target={target} rel={rel} onClick={onClick} {...props}>
      <span className="magnetic-inner">{children}</span>
    </a>
  );
}
