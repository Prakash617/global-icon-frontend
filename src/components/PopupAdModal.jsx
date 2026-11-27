"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ArrowRight, Send } from "lucide-react";
import { useSite } from "./SiteProvider";

export default function PopupAdModal() {
  const { popupAd } = useSite();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!popupAd || !popupAd.slides?.length) return;

    const storageKey = `adModalSeen_${popupAd.id}_${popupAd.updated_at || 0}`;
    let lastShown = 0;
    try {
      lastShown = parseInt(localStorage.getItem(storageKey) || "0", 10);
    } catch {
      lastShown = 0;
    }
    const now = Date.now();
    const waitTime = 12 * 60 * 60 * 1000;

    if (!lastShown || now - lastShown > waitTime) {
      const timer = setTimeout(() => {
        setOpen(true);
        try {
          localStorage.setItem(storageKey, String(now));
        } catch {
          // ignore
        }
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [popupAd]);

  useEffect(() => {
    if (!open || !popupAd?.slides || popupAd.slides.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % popupAd.slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [open, popupAd]);

  if (!open || !popupAd || !popupAd.slides?.length) return null;

  const slides = popupAd.slides;
  const current = slides[index] || slides[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="gi-popup-in relative w-full max-w-xl rounded-3xl bg-slate-900/95 border border-white/15 p-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close announcement"
          className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-slate-900/80 border border-white/25 text-white flex items-center justify-center hover:bg-[#FE540E] hover:border-[#FE540E] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative h-[52vh] max-h-[440px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#162244] to-[#090f20] flex items-center justify-center">
          {current.link ? (
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full flex items-center justify-center"
            >
              <img
                src={current.image}
                alt={current.caption || popupAd.name}
                className="w-full h-full object-contain p-2"
              />
            </a>
          ) : (
            <img
              src={current.image}
              alt={current.caption || popupAd.name}
              className="w-full h-full object-contain p-2"
            />
          )}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setIndex((i) => (i - 1 + slides.length) % slides.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/75 text-white border border-white/20 flex items-center justify-center hover:bg-[#FE540E] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % slides.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/75 text-white border border-white/20 flex items-center justify-center hover:bg-[#FE540E] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === index ? "w-6 bg-[#FE540E]" : "w-2 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 px-2 pb-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FE540E] shrink-0" />
            <span className="text-sm font-semibold text-white truncate">
              {popupAd.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {popupAd.link ? (
              <a
                href={popupAd.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#FE540E] hover:bg-[#e04708] text-white text-xs font-semibold px-4 py-2 rounded-full"
              >
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <Link
                href="/inquiry"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 bg-[#FE540E] hover:bg-[#e04708] text-white text-xs font-semibold px-4 py-2 rounded-full"
              >
                <Send className="w-3.5 h-3.5" /> Inquire Now
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
