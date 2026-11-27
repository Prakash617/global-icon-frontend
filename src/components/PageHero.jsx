import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#162244] to-[#0F172A] text-white py-16 md:py-20">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(254, 84, 14, 0.45), transparent 45%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.25), transparent 45%)",
        }}
      />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {eyebrow && (
          <span className="gi-hero-rise-1 inline-block text-xs font-bold uppercase tracking-widest text-[#FE540E] mb-2">
            {eyebrow}
          </span>
        )}
        <h1 className="gi-hero-rise-2 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="gi-hero-rise-3 mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {crumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="gi-hero-rise-4 mt-6 flex items-center justify-center flex-wrap gap-1.5 text-xs sm:text-sm text-slate-300"
          >
            <Link href="/" className="hover:text-[#FE540E] transition-colors">
              Home
            </Link>
            {crumbs.map((c, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                {c.href ? (
                  <Link
                    href={c.href}
                    className="hover:text-[#FE540E] transition-colors"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-[#FE540E] font-medium">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
