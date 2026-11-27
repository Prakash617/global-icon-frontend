"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Briefcase,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet } from "@/lib/api";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [types, setTypes] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1 });
  const [empType, setEmpType] = useState("");
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q, 300);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiGet("/careers/", { type: empType, q: debouncedQ, page, page_size: 9 })
      .then((res) => {
        setJobs(res.results || []);
        setTypes(res.employment_types || []);
        setPagination(res.pagination || { page: 1, total_pages: 1 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [empType, debouncedQ, page]);

  return (
    <div>
      <PageHero
        eyebrow="Join Global Icon"
        title="Careers & Open Positions"
        subtitle="Build your career with Nepal's growing education consultancy. Explore openings in counseling, language instruction, and operations."
        crumbs={[{ label: "Careers" }]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmpType("");
                  setPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  empType === ""
                    ? "bg-[#FE540E] text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                }`}
              >
                All Roles
              </button>
              {types.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => {
                    setEmpType(t.value);
                    setPage(1);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    empType === t.value
                      ? "bg-[#FE540E] text-white"
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search jobs..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-[#FE540E]"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-56 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 text-center">
              <h3 className="text-lg font-bold mb-2">
                No Active Vacancies Right Now
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-5">
                We are always happy to hear from passionate counselors and
                Japanese/English instructors. Send us your CV via the contact
                page.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#FE540E] text-white text-sm font-semibold px-5 py-2.5 rounded-full"
              >
                Contact HR <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                  <Link
                    key={job.id}
                    href={`/careers/${job.slug}`}
                    className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:border-[#FE540E] hover:shadow-lg transition-all flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[#FE540E]">
                        {job.employment_type_display}
                      </span>
                      {job.vacancies > 0 && (
                        <span className="text-xs text-slate-500">
                          {job.vacancies} opening{job.vacancies > 1 ? "s" : ""}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold group-hover:text-[#FE540E] transition-colors">
                      {job.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                      {job.department && (
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#FE540E]" />
                          {job.department}
                        </span>
                      )}
                      {job.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#FE540E]" />
                          {job.location}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 flex-1">
                      {job.summary}
                    </p>
                    <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {job.application_deadline
                          ? `Deadline: ${job.application_deadline}`
                          : "Open until filled"}
                      </span>
                      <span className="font-bold text-[#FE540E] inline-flex items-center gap-1">
                        Apply <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {pagination.total_pages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={!pagination.has_previous}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-medium disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  <span className="text-sm font-semibold">
                    Page {pagination.page} of {pagination.total_pages}
                  </span>
                  <button
                    type="button"
                    disabled={!pagination.has_next}
                    onClick={() => setPage((p) => p + 1)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-medium disabled:opacity-40 cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
