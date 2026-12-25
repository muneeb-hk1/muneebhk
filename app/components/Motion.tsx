"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector<HTMLElement>(".site-header");
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let frame = 0;
    let reduceMotion = preference.matches;

    const updateScroll = () => {
      frame = 0;
      if (header) header.dataset.scrolled = String(window.scrollY > 16);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    elements.forEach((element) => {
      if (!reduceMotion && element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("will-reveal");
      }
      observer.observe(element);
    });

    const onPreferenceChange = () => {
      reduceMotion = preference.matches;
      if (reduceMotion) elements.forEach((element) => element.classList.add("is-visible"));
    };

    preference.addEventListener("change", onPreferenceChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      preference.removeEventListener("change", onPreferenceChange);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
