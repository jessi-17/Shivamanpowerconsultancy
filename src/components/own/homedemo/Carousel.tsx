"use client";

import { Children, useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./homedemo.module.css";

type Props = {
  /** Accessible name, e.g. "Visa approvals" */
  label: string;
  /** Extra class for each slide (sets how many show at once) */
  slideClassName?: string;
  /** Auto-advance interval; 0 turns it off */
  autoplayMs?: number;
  children: ReactNode;
};

/**
 * Swipeable, looping carousel with arrows. Auto-advance pauses on hover,
 * keyboard focus or touch, and never runs for prefers-reduced-motion.
 */
export default function Carousel({ label, slideClassName = "", autoplayMs = 0, children }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [paused, setPaused] = useState(false);
  const slides = Children.toArray(children);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused || !autoplayMs) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => emblaApi.scrollNext(), autoplayMs);
    return () => window.clearInterval(id);
  }, [emblaApi, paused, autoplayMs]);

  useEffect(() => {
    if (!emblaApi) return;
    const stop = () => setPaused(true);
    emblaApi.on("pointerDown", stop);
    return () => {
      emblaApi.off("pointerDown", stop);
    };
  }, [emblaApi]);

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className={styles.carouselViewport} ref={emblaRef}>
        <div className={styles.carouselTrack}>
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`${styles.carouselSlide} ${slideClassName}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.carouselNav}>
        <button type="button" onClick={prev} aria-label="Previous">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" onClick={next} aria-label="Next">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
