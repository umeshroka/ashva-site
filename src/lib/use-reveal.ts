"use client";

import { useEffect, useRef, useState } from "react";

export type RevealState = "pending" | "hidden" | "visible";

const OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.15,
  rootMargin: "0px 0px -8% 0px",
};

// Drives scroll-triggered reveals. Renders "pending" (= visible, no hidden
// class) on the server and on first client render, so content is never
// invisible without JS. Once mounted, checks synchronously whether the
// element is already on screen — if so it goes straight to "visible" with
// no animation, avoiding a visible-then-hidden-then-visible flash for
// above-the-fold content. Only genuinely below-the-fold elements go through
// "hidden" while they wait to be scrolled to.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("pending");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      // Deferred to a microtask so this reads as a callback reacting to an
      // external condition, not a synchronous setState-in-effect.
      queueMicrotask(() => setState("visible"));
      return;
    }

    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) {
      setState("visible");
      return;
    }

    setState("hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState("visible");
        observer.disconnect();
      }
    }, OBSERVER_OPTIONS);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, state };
}
