"use client";

import Link from "next/link";
import { Phone, Send, MessageCircle } from "lucide-react";
import { useSite } from "./SiteProvider";

export default function FloatingWhatsApp() {
  const { siteSettings } = useSite();
  const waDigits = siteSettings?.whatsapp_digits || "9779848012433";

  return (
    <>
      {/* Desktop Floating WhatsApp Pill */}
      <a
        href={`https://wa.me/${waDigits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm px-5 py-3 rounded-full shadow-lg shadow-emerald-500/30 transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5" />
        <span>Chat with Counselor</span>
      </a>

      {/* Mobile Sticky Conversion Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 grid grid-cols-3 gap-2 shadow-lg">
        <a
          href="tel:+97714599251"
          className="flex flex-col items-center justify-center py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-[12px] font-semibold gap-0.5 min-h-[11px]"
        >
          <Phone className="w-4 h-4 text-[#FE540E]" />
          <span>Call Now</span>
        </a>
        <Link
          href="/inquiry"
          className="flex flex-col items-center justify-center py-2 rounded-xl bg-[#FE540E] text-white text-[12px] font-semibold gap-0.5 shadow-sm min-h-[11px]"
        >
          <Send className="w-4 h-4" />
          <span>Free Inquiry</span>
        </Link>
        <a
          href={`https://wa.me/${waDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 rounded-xl bg-emerald-600 text-white text-[12px] font-semibold gap-0.5 min-h-[11px]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
