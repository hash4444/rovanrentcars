"use client";

import { useEffect } from "react";
import { animate, stagger } from "motion";

export function Experience() {
  useEffect(() => {
    const root = document.documentElement;
    const nav = document.querySelector<HTMLElement>(".site-nav");
    const heroMedia = document.querySelector<HTMLElement>(".hero-media");
    const loaderTimer = window.setTimeout(() => root.classList.add("site-ready"), 720);
    const heroAnimation = animate(
      ".hero-sequence",
      { opacity: [0, 1], transform: ["translateY(26px)", "translateY(0px)"] },
      { duration: 0.8, delay: stagger(0.1, { startDelay: 0.18 }), ease: [0.22, 1, 0.36, 1] },
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const target = Number(element.dataset.count || 0);
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3))).toString();
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObserver.unobserve(element);
      });
    }, { threshold: 0.8 });

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((element) => countObserver.observe(element));

    const onScroll = () => {
      nav?.classList.toggle("is-scrolled", window.scrollY > 48);
      if (heroMedia && window.scrollY < window.innerHeight) {
        heroMedia.style.transform = `translate3d(0, ${window.scrollY * 0.13}px, 0) scale(1.035)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(loaderTimer);
      window.removeEventListener("scroll", onScroll);
      heroAnimation.stop();
      revealObserver.disconnect();
      countObserver.disconnect();
    };
  }, []);

  return null;
}
