"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mobile pe cursor mat dikha
    if (window.innerWidth < 768) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isHovering = false;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot instant follow
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;

      // Trail particle banaye - har 3rd move pe
      if (Math.random() > 0.7) {
        const spark = document.createElement("div");
        spark.className = "cursor-spark";
        spark.style.left = `${mouseX}px`;
        spark.style.top = `${mouseY}px`;
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 600);
      }

      // Hover check - link, button, card pe bada ho
      const target = e.target as HTMLElement;
      const hoverable = target.closest("a, button, [data-hover]");
      if (hoverable && !isHovering) {
        isHovering = true;
        ring.style.width = "64px";
        ring.style.height = "64px";
        ring.style.backgroundColor = "rgba(139, 92, 246, 0.15)";
        ring.style.borderColor = "rgba(139, 92, 246, 0.8)";
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(0.5)`;
      } else if (!hoverable && isHovering) {
        isHovering = false;
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.backgroundColor = "transparent";
        ring.style.borderColor = "rgba(139, 92, 246, 0.6)";
      }
    };

    // Ring smooth follow - lerp physics
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };
    animate();

    // Magnetic buttons
    const magneticEls = document.querySelectorAll("[data-magnetic]");
    const onMagneticMove = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const me = e as unknown as MouseEvent;
      const x = me.clientX - (rect.left + rect.width / 2);
      const y = me.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.03)`;
    };
    const onMagneticLeave = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = "translate(0,0) scale(1)";
    };

    magneticEls.forEach((el) => {
      el.addEventListener("mousemove", onMagneticMove);
      el.addEventListener("mouseleave", onMagneticLeave);
    });

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      magneticEls.forEach((el) => {
        el.removeEventListener("mousemove", onMagneticMove);
        el.removeEventListener("mouseleave", onMagneticLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_15px_#8b5cf6] md:block"
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-9 w-9 rounded-full border-2 border-violet-500/60 transition-[width,height,background-color,border-color] duration-200 md:block"
      />
      {/* Trail container */}
      <div ref={trailRef} />
      <style jsx global>{`
        @media (min-width: 768px) {
          * { cursor: none !important; }
        }
        .cursor-spark {
          position: fixed;
          width: 6px;
          height: 6px;
          background: #a78bfa;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9997;
          animation: sparkFade 0.6s ease-out forwards;
        }
        @keyframes sparkFade {
          0% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%,-50%) scale(0) translateY(20px); }
        }
      `}</style>
    </>
  );
}