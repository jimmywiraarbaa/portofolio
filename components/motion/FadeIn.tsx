"use client";

import { HTMLAttributes, ReactNode, useEffect, useRef, useState } from "react";
import { observeElement } from "@/lib/intersectionObserver";

interface FadeInProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  y?: number;
  x?: number;
}

/**
 * Fade-in component with scroll-triggered GPU-composited CSS transition
 */
export function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  threshold = 0.1,
  once = true,
  y = 30,
  x = 0,
  className = "",
  style,
  ...props
}: FadeInProps) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    return observeElement(element, threshold, once, setIsInView);
  }, [once, threshold]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translate3d(0, 0, 0)" : `translate3d(${x}px, ${y}px, 0)`,
        transitionProperty: "opacity, transform",
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
        transitionTimingFunction: "cubic-bezier(0.25, 0.4, 0.25, 1)",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
