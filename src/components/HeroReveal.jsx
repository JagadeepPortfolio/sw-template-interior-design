"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroReveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.from(el, {
      y: 40,
      opacity: 0,
      duration: 1,
      delay: delay + 0.3,
      ease: "power3.out",
    });
  }, [delay]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
