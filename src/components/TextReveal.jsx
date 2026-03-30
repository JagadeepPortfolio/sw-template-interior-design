"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({
  children,
  as: Tag = "h2",
  className = "",
  type = "words", // "words" | "chars" | "lines"
  stagger = 0.06,
  duration = 1,
  y = 60,
  rotate = 0,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitType(el, {
      types: type === "lines" ? "lines" : type === "chars" ? "chars" : "words",
    });

    const targets =
      type === "chars" ? split.chars : type === "lines" ? split.lines : split.words;

    gsap.set(el, { visibility: "visible" });

    gsap.from(targets, {
      y,
      rotateX: rotate,
      opacity: 0,
      duration,
      stagger,
      ease: "power3.out",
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
  }, [type, stagger, duration, y, rotate]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ visibility: "hidden", overflow: "hidden" }}
    >
      {children}
    </Tag>
  );
}
