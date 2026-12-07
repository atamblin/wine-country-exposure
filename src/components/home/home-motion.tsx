"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SLIDE_SECONDS = 6;

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-reveal]", { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const slides = gsap.utils.toArray<HTMLElement>("[data-hero-slide]");
        // The first photo stays visible from first paint (it is what Google measures); the rest start hidden.
        gsap.set(slides.slice(1), { autoAlpha: 0 });
        let current = 0;
        let timer: gsap.core.Tween | undefined;

        const show = (index: number) => {
          const previous = slides[current];
          const next = slides[index];
          gsap.set(next, { zIndex: 2 });
          if (previous !== next) gsap.set(previous, { zIndex: 1 });
          gsap.fromTo(next, { scale: 1.12 }, { scale: 1, duration: SLIDE_SECONDS + 2, ease: "none" });
          gsap.to(next, {
            autoAlpha: 1,
            duration: 1.6,
            ease: "power2.out",
            onComplete: () => {
              if (previous !== next) gsap.set(previous, { autoAlpha: 0 });
            },
          });
          current = index;
          if (slides.length > 1) {
            timer = gsap.delayedCall(SLIDE_SECONDS, () => show((index + 1) % slides.length));
          }
        };
        if (slides.length) show(0);

        gsap.to("[data-hero-media]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });

        // Hero text is not animated: it shows on first paint so Google counts the page as loaded right away.
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { autoAlpha: 0, y: 48 },
              { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" },
            ),
        });

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const speed = Number(el.dataset.speed);
          gsap.fromTo(
            el,
            { y: speed * 60 },
            {
              y: speed * -60,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        return () => {
          timer?.kill();
          gsap.killTweensOf(slides);
        };
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
