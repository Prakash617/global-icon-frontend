"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet } from "@/lib/api";

export default function ExtraActivitiesPage() {
  const [programs, setPrograms] = useState([]);
  const [details, setDetails] = useState([]);
  const [activeProgram, setActiveProgram] = useState("all");
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    apiGet("/extra-activities/")
      .then((res) => {
        setPrograms(res.programs || []);
        setDetails(res.program_details || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeProgram === "all"
      ? details
      : details.filter((d) => String(d.program_id) === String(activeProgram));

  return (
    <div>
      <PageHero
        eyebrow="Community & Exchange"
        title="Programs & Extra Activities"
        subtitle="Explore our cultural exchange initiatives, seminars, orientations, and student engagement programs."
        crumbs={[{ label: "Extra Activities" }]}
      />

      <section className="py-14 bg-slate-50 dark:bg-slate-900/40 min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setActiveProgram("all")}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                activeProgram === "all"
                  ? "bg-[#FE540E] text-white shadow-sm"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#FE540E]"
              }`}
            >
              All Programs
            </button>
            {programs.map((prog) => (
              <button
                key={prog.id}
                type="button"
                onClick={() => setActiveProgram(prog.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  String(activeProgram) === String(prog.id)
                    ? "bg-[#FE540E] text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#FE540E]"
                }`}
              >
                {prog.title}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              No activities available in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => item.image && setLightbox(item)}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={item.image || "/images/p3.jpeg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    {item.program_title && (
                      <span className="text-[11px] font-bold uppercase text-[#FE540E]">
                        {item.program_title}
                      </span>
                    )}
                    <h3 className="font-bold text-base mt-0.5">{item.title}</h3>
                    {item.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl bg-slate-900 border border-white/15 p-3"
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
              alt={lightbox.title}
              className="w-full max-h-[72vh] object-contain rounded-xl"
            />
            <div className="p-3 text-white">
              <div className="font-bold">{lightbox.title}</div>
              {lightbox.description && (
                <p className="text-xs text-slate-300 mt-1">
                  {lightbox.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
