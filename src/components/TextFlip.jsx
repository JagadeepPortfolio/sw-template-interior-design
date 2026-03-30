"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function TextFlip({
  children,
  as: Tag = "h2",
  className = "",
  stagger = 0.04,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitType(el, { types: "chars" });

    gsap.set(el, { visibility: "visible" });

    gsap.from(split.chars, {
      rotateX: -90,
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger,
      ease: "back.out(1.7)",
      transformOrigin: "top center",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
      },
    });

    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [stagger]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ visibility: "hidden", perspective: "1000px" }}
    >
      {children}
    </Tag>
  );
}
