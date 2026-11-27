"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

/**
 * Scroll-triggered reveal matching original .gi-reveal & WOW.js animations.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const dirClass =
    direction === "left"
      ? "gi-reveal-left"
      : direction === "right"
        ? "gi-reveal-right"
        : direction === "scale"
          ? "gi-reveal-scale"
          : "gi-reveal-up";

  return (
    <div
      ref={ref}
      style={{ "--gi-delay": `${delay}ms` }}
      className={`gi-reveal ${dirClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Animated counter matching original jQuery CounterUp.
 */
export function CountUp({ target, duration = 1600, suffix = "+" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    const end = parseInt(String(target || 0).replace(/[^\d]/g, ""), 10) || 0;
    if (!el || end === 0) {
      setValue(end);
      return;
    }

    const animate = () => {
      if (started.current) return;
      started.current = true;
      const startTime = performance.now();
      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * end));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      animate();
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate();
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Top orange progress bar triggered on Next.js route changes (matches #gi-top-progress).
 */
export function TopProgressBar() {
  const pathname = usePathname();
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(true);
    setWidth(35);
    const t1 = setTimeout(() => setWidth(80), 80);
    const t2 = setTimeout(() => setWidth(100), 220);
    const t3 = setTimeout(() => {
      setActive(false);
      setWidth(0);
    }, 420);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-[#FE540E] via-orange-400 to-[#FE540E] transition-all duration-200 pointer-events-none"
      style={{
        width: `${width}%`,
        opacity: active ? 1 : 0,
      }}
    />
  );
}

/**
 * Floating Back-to-Top button that fades in after scrolling 300px.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`hidden lg:flex fixed bottom-20 right-6 z-40 w-11 h-11 rounded-full bg-[#0F172A] hover:bg-[#FE540E] text-white shadow-lg border border-white/15 items-center justify-center transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

/**
 * Auto-playing Testimonials Carousel matching the original Owl Carousel.
 */
export function TestimonialSlider({ items = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 2) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, items.length]);

  if (!items.length) return null;

  const visibleCount = Math.min(2, items.length);
  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    return items[(index + offset) % items.length];
  });

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="gi-slide-reveal rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between relative"
          >
            <Quote className="w-9 h-9 text-[#FE540E]/20 absolute bottom-6 right-6" />
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6 pb-5 border-b border-slate-200 dark:border-slate-800">
              &ldquo;{item.description}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <img
                src={item.image || "/images/p1.jpeg"}
                alt={item.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-[#FE540E]/25 shrink-0"
              />
              <div>
                <div className="font-bold text-base">{item.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {item.designation}
                </div>
                <div className="flex gap-1 mt-1.5">
                  {Array.from({ length: item.stars || 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length > 2 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setIndex((i) => (i - 1 + items.length) % items.length)
            }
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-[#FE540E] hover:border-[#FE540E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === index
                    ? "w-7 bg-[#FE540E]"
                    : "w-2 bg-slate-300 dark:bg-slate-700"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % items.length)}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-[#FE540E] hover:border-[#FE540E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
