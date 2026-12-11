"use client";

import { useRef, useEffect, useState, createElement, type ReactNode } from "react";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  animateBy?: "words" | "letters";
  threshold?: number;
  rootMargin?: string;
  /**
   * Heading level to render instead of a plain <div>. Sections use this so the
   * visual headline is also the document outline entry — without it the page
   * gets orphan H3s with no H2 parent.
   */
  as?: "h1" | "h2" | "h3";
  id?: string;
}

export default function BlurText({
  text,
  className = "",
  delay = 0,
  duration = 0.8,
  yOffset = 20,
  animateBy = "words",
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  as,
  id,
}: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold, rootMargin]);

  const chunks = animateBy === "words" ? text.split(" ") : text.split("");

  const children: ReactNode[] = chunks.map((chunk, i) => (
    <span
      key={i}
      className="inline-block"
      style={{
        filter: isVisible ? "blur(0px)" : "blur(10px)",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0px)" : `translateY(${yOffset}px)`,
        transition: `filter ${duration}s ease-out ${i * 0.03}s, opacity ${duration}s ease-out ${i * 0.03}s, transform ${duration}s ease-out ${i * 0.03}s`,
      }}
    >
      {chunk}
      {animateBy === "words" && i < chunks.length - 1 ? "\u00A0" : ""}
    </span>
  ));

  // createElement keeps the ref typed against HTMLDivElement (the observer only
  // needs a stable element) while letting the tag name be a heading.
  return createElement(
    as ?? "div",
    { ref: containerRef, id, className, "aria-label": text },
    ...children
  );
}
