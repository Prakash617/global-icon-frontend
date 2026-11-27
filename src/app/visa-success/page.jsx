"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Award,
  Search,
  X,
  CheckCircle2,
  Building2,
  Star,
  Loader2,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet } from "@/lib/api";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

function VisaSuccessContent() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ years: [], countries: [] });
  const [stats, setStats] = useState({
    total_count: 0,
    filtered_count: 0,
    country_count: 0,
    latest_year: null,
  });
  const [year, setYear] = useState(() => searchParams.get("year") || "");
  const [country, setCountry] = useState(() => searchParams.get("country") || "");
  const [q, setQ] = useState(() => searchParams.get("q") || "");
  const debouncedQ = useDebouncedValue(q, 300);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const sentinelRef = useRef(null);
  const requestIdRef = useRef(0);

  // Reset pagination when filters change
  const updateFilter = useCallback((setter, value) => {
    setter(value);
    setPage(1);
    setItems([]);
    setHasNext(false);
  }, []);

  useEffect(() => {
    const reqId = ++requestIdRef.current;
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    apiGet("/visa-success/", { year, country, q: debouncedQ, page, page_size: 12 })
      .then((res) => {
        if (reqId !== requestIdRef.current) return;
        const incoming = res.results || [];
        setItems((prev) => {
          if (page === 1) return incoming;
          const seen = new Set(prev.map((i) => i.id));
          return [...prev, ...incoming.filter((i) => !seen.has(i.id))];
        });
        setFilters(res.filters || { years: [], countries: [] });
        setStats(res.stats || {});
        setHasNext(Boolean(res.pagination?.has_next));
      })
      .catch(() => {})
      .finally(() => {
        if (reqId !== requestIdRef.current) return;
        setLoading(false);
        setLoadingMore(false);
      });
  }, [year, country, debouncedQ, page]);

  // Infinite scroll IntersectionObserver
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasNext || loading || loadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNext && !loadingMore && !loading) {
          setPage((p) => p + 1);
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNext, loading, loadingMore]);

  return (
    <div>
      <PageHero
        eyebrow="Verified Visa Approvals"
        title="Visa Success Stories"
        subtitle="Celebrating our students who successfully secured visas to Japan, Australia, UK, USA, Canada, and South Korea."
        crumbs={[{ label: "Visa Success" }]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats & Filter Bar */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 text-sm">
              <div className="flex flex-wrap items-center gap-4">
                <span>
                  <strong className="text-[#FE540E]">{stats.total_count}</strong>{" "}
                  Total Approvals
                </span>
                <span>
                  <strong className="text-[#FE540E]">
                    {stats.country_count}
                  </strong>{" "}
                  {stats.country_count === 1 ? "Country" : "Countries"}
                </span>
                {stats.latest_year && (
                  <span>
                    Latest Batch:{" "}
                    <strong className="text-[#FE540E]">
                      {stats.latest_year}
                    </strong>
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500">
                Showing {items.length} of {stats.filtered_count} matching
                record(s)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={q}
                  onChange={(e) => updateFilter(setQ, e.target.value)}
                  placeholder="Search student, institution, intake..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <select
                value={country}
                onChange={(e) => updateFilter(setCountry, e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
              >
                <option value="">All Countries</option>
                {filters.countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <select
                value={year}
                onChange={(e) => updateFilter(setYear, e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
              >
                <option value="">All Years</option>
                {filters.years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              No visa success records matched your filter.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {items.map((visa) => (
                  <div
                    key={visa.id}
                    onClick={() => visa.image && setLightbox(visa)}
                    className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                  >
                    <div className="relative h-56 sm:h-60 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      {visa.image ? (
                        <img
                          src={visa.image}
                          alt={visa.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <Award className="w-12 h-12" />
                        </div>
                      )}
                      <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1">
                        {visa.is_featured ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 shadow-xs">
                            <Star className="w-3 h-3 fill-slate-950" /> Featured
                          </span>
                        ) : (
                          <span />
                        )}
                        {visa.year && (
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-950/75 text-white backdrop-blur-xs">
                            {visa.year}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {visa.country}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm sm:text-base truncate group-hover:text-[#FE540E] transition-colors">
                          {visa.name}
                        </h3>
                        {visa.institution && (
                          <p
                            className="text-xs text-slate-500 dark:text-slate-400 truncate mt-1 flex items-center gap-1"
                            title={visa.institution}
                          >
                            <Building2 className="w-3 h-3 shrink-0" />
                            <span className="truncate">{visa.institution}</span>
                          </p>
                        )}
                      </div>

                      {(visa.visa_type || visa.intake) && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                          {visa.visa_type && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {visa.visa_type}
                            </span>
                          )}
                          {visa.intake && (
                            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-500/10 text-[#FE540E]">
                              {visa.intake}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Infinite scroll sentinel & status */}
              <div
                ref={sentinelRef}
                className="mt-10 flex flex-col items-center justify-center py-4 text-xs text-slate-500"
              >
                {loadingMore ? (
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs text-slate-700 dark:text-slate-200 font-semibold">
                    <Loader2 className="w-4 h-4 animate-spin text-[#FE540E]" />
                    Loading more visa approvals...
                  </div>
                ) : hasNext ? (
                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    className="px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#FE540E] hover:text-[#FE540E] font-semibold transition-colors cursor-pointer"
                  >
                    Load More ({stats.filtered_count - items.length} remaining)
                  </button>
                ) : (
                  <span>
                    All {items.length} visa success stories loaded.
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="gi-popup-in relative max-w-2xl w-full rounded-2xl bg-slate-900 border border-white/15 p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/80 text-white flex items-center justify-center hover:bg-[#FE540E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightbox.image}
              alt={lightbox.name}
              className="w-full max-h-[70vh] object-contain rounded-xl"
            />
            <div className="p-3 text-white flex items-center justify-between">
              <div>
                <div className="font-bold">{lightbox.name}</div>
                <div className="text-xs text-slate-300">
                  {lightbox.institution} &middot; {lightbox.country}{" "}
                  {lightbox.year ? `(${lightbox.year})` : ""}
                </div>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FE540E]">
                {lightbox.intake || "Approved"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VisaSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Loading visa success stories...
        </div>
      }
    >
      <VisaSuccessContent />
    </Suspense>
  );
}
