"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const header = document.querySelector<HTMLElement>(".site-header");
    const scene = document.querySelector<HTMLElement>(".stack-scene");
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let frame = 0;
    let sceneVisible = false;
    let reduceMotion = preference.matches;

    function updateScroll() {
      frame = 0;
      if (header) header.dataset.scrolled = String(window.scrollY > 16);
      if (scene && sceneVisible && !reduceMotion) {
        const offset = Math.max(-28, Math.min(28, (window.innerHeight / 2 - scene.getBoundingClientRect().top - scene.offsetHeight / 2) * 0.055));
        scene.style.setProperty("--scene-shift", `${offset}px`);
      }
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    elements.forEach((element) => {
      if (!reduceMotion && element.getBoundingClientRect().top > window.innerHeight) element.classList.add("will-reveal");
      observer.observe(element);
    });
    const sceneObserver = new IntersectionObserver(([entry]) => {
      sceneVisible = entry.isIntersecting;
      onScroll();
    });
    if (scene) sceneObserver.observe(scene);
    function onPreferenceChange() {
      reduceMotion = preference.matches;
      if (reduceMotion) {
        elements.forEach((element) => element.classList.add("is-visible"));
        scene?.style.removeProperty("--scene-shift");
      }
    }
    preference.addEventListener("change", onPreferenceChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      sceneObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      preference.removeEventListener("change", onPreferenceChange);
      cancelAnimationFrame(frame);
      scene?.style.removeProperty("--scene-shift");
    };
  }, [pathname]);
  return null;
}
