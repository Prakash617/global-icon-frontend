"use client";

import { useEffect, useState } from "react";
import { Globe, ChevronLeft, ChevronRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SocialIcon from "@/components/SocialIcon";
import { apiGet } from "@/lib/api";

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiGet("/teams/", { page, page_size: 8 })
      .then((res) => {
        setTeams(res.results || []);
        setPagination(res.pagination || { page: 1, total_pages: 1 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div>
      <PageHero
        eyebrow="Meet Our Experts"
        title="Our Team"
        subtitle="Experienced counselors, visa documentation officers, and certified language instructors dedicated to your success."
        crumbs={[{ label: "Team" }]}
      />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : teams.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              No team members published yet.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {teams.map((member) => {
                  const socials = [
                    { label: "Facebook", url: member.facebook_link },
                    { label: "Twitter", url: member.twitter_link },
                    { label: "LinkedIn", url: member.linkedin_link },
                    { label: "Instagram", url: member.instagram_link },
                  ].filter((s) => s.url);

                  return (
                    <div
                      key={member.id}
                      className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all text-center"
                    >
                      <div className="relative h-72 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={member.image || "/images/p1.jpeg"}
                          alt={member.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        {socials.length > 0 && (
                          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {socials.map((s) => (
                              <a
                                key={s.label}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={s.label}
                                className="w-8 h-8 rounded-full bg-[#FE540E] text-white flex items-center justify-center shadow"
                              >
                                <SocialIcon
                                  name={s.label}
                                  link={s.url}
                                  className="w-4 h-4"
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-base">{member.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {member.designation}
                        </p>
                      </div>
                    </div>
                  );
                })}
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
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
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
