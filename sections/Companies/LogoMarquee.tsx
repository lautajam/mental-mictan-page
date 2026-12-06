"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { companies } from "@/data/companies";
import styles from "./Companies.module.css";

// Enough copies so the track always fills wide screens while looping
const COPIES = 6;
// Auto-scroll speed in px per second
const SPEED = 48;
// How long auto-scroll stays paused after touch / wheel interaction (ms)
const RESUME_DELAY = 2000;

export function LogoMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const el: HTMLDivElement = viewport;
    const trackEl: HTMLDivElement = track;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let setWidth = 0; // width of one full set of logos
    let pos = 0; // float scroll position (scrollLeft is rounded by browsers)
    let hovering = false;
    let pressing = false;
    let touching = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    let raf = 0;
    let last = performance.now();

    function measure() {
      setWidth = trackEl.scrollWidth / COPIES;
      if (setWidth <= 0) return;
      // Keep the position inside the middle window [setWidth, 2*setWidth)
      if (el.scrollLeft < setWidth || el.scrollLeft >= setWidth * 2) {
        el.scrollLeft = setWidth + (el.scrollLeft % setWidth);
      }
      pos = el.scrollLeft;
    }

    // Seamless wrap: jump by exactly one set, which looks identical
    function wrap() {
      if (setWidth <= 0) return;
      if (el.scrollLeft >= setWidth * 2) el.scrollLeft -= setWidth;
      else if (el.scrollLeft < setWidth) el.scrollLeft += setWidth;
    }

    function holdThenResume() {
      touching = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        touching = false;
        pos = el.scrollLeft;
      }, RESUME_DELAY);
    }

    function tick(now: number) {
      const dt = Math.min(now - last, 50);
      last = now;

      if (hovering || pressing || touching || reduceMotion || setWidth <= 0) {
        pos = el.scrollLeft;
      } else {
        pos += (SPEED * dt) / 1000;
        if (pos >= setWidth * 2) pos -= setWidth;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    }

    // --- Mouse: hover pauses, click-and-drag moves ---
    let startX = 0;
    let startScroll = 0;

    function onPointerDown(e: PointerEvent) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      pressing = true;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      setDragging(true);
    }

    function onPointerMove(e: PointerEvent) {
      if (!pressing) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
    }

    function onPointerUp(e: PointerEvent) {
      if (!pressing) return;
      pressing = false;
      setDragging(false);
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      pos = el.scrollLeft;
    }

    function onPointerEnter(e: PointerEvent) {
      if (e.pointerType === "mouse") hovering = true;
    }

    function onPointerLeave(e: PointerEvent) {
      if (e.pointerType === "mouse") {
        hovering = false;
        pos = el.scrollLeft;
      }
    }

    // --- Touch / trackpad / wheel: native scroll, auto-scroll waits ---
    const onTouchStart = () => holdThenResume();
    const onTouchMove = () => holdThenResume();
    const onWheel = () => holdThenResume();
    const onScroll = () => wrap();

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackEl);

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (resumeTimer) clearTimeout(resumeTimer);
      ro.disconnect();
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className={`${styles.marquee} ${dragging ? styles.dragging : ""}`}
      aria-label="Logos de empresas que confiaron en Mictan"
    >
      <div ref={trackRef} className={styles.track}>
        {Array.from({ length: COPIES }).map((_, copy) =>
          companies.map((company) => (
            <div
              key={`${copy}-${company.id}`}
              className={styles.logo}
              aria-hidden={copy > 0 ? "true" : undefined}
            >
              <Image
                src={company.logo}
                alt={copy === 0 ? company.name : ""}
                width={0}
                height={0}
                sizes="170px"
                draggable={false}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
