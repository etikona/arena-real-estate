"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// One orchestrated hero sequence + hero parallax. Nothing hides content if JS or motion is off.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-img", { scale: 1.12 }, { scale: 1, duration: 2.2 })
        .from(".roof path", { strokeDasharray: 1200, strokeDashoffset: 1200, duration: 1.4 }, 0.2)
        .from("[data-hero]", { y: 36, opacity: 0, duration: 1, stagger: 0.1 }, 0.4);
      if (innerWidth > 768) gsap.to(".hero-parallax", { yPercent: 10, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
    });
    return () => ctx.revert();
  }, []);
  return null;
}
