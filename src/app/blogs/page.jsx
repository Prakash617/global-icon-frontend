"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet } from "@/lib/api";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

export default function BlogsPage() {
  const [featured, setFeatured] = useState(null);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1 });
  const [category, setCategory] = useState("");
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q, 300);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiGet("/blogs/", { category, q: debouncedQ, page, page_size: 6 })
      .then((res) => {
        setFeatured(res.featured_post || null);
        setPosts(res.results || []);
        setCategories(res.categories || []);
        setPagination(res.pagination || { page: 1, total_pages: 1 });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, debouncedQ, page]);

  return (
    <div>
      <PageHero
        eyebrow="Study Abroad Insights"
        title="Blogs & Updates"
        subtitle="Guides on university admissions, visa rules, language exams, and student life across Japan, Australia, UK, USA, and Canada."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search + Categories */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setCategory("");
                  setPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  category === ""
                    ? "bg-[#FE540E] text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#FE540E]"
                }`}
              >
                All Topics
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.slug);
                    setPage(1);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat.slug
                      ? "bg-[#FE540E] text-white"
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#FE540E]"
                  }`}
                >
                  {cat.name} ({cat.post_count})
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
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:border-[#FE540E]"
              />
            </div>
          </div>

          {/* Featured Post */}
          {featured && !loading && (
            <Link
              href={`/blogs/${featured.slug}`}
              className="group mb-10 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-6 h-64 lg:h-auto bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <img
                  src={featured.image || "/images/blog-1.jpg"}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                <span className="inline-block w-fit text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] mb-3">
                  Featured Article
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold group-hover:text-[#FE540E] transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {featured.summary}
                </p>
                <div className="mt-5 flex items-center gap-4 text-xs text-slate-500">
                  {featured.category && (
                    <span className="font-semibold text-[#FE540E]">
                      {featured.category.name}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {featured.reading_time} min
                    read
                  </span>
                  {featured.published_date && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(featured.published_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#FE540E]">
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Post Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : posts.length === 0 && !featured ? (
            <div className="text-center py-16 text-slate-500">
              No blog posts found.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blogs/${post.slug}`}
                    className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all flex flex-col"
                  >
                    <div className="h-48 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={post.image || "/images/blog-1.jpg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                        {post.category && (
                          <span className="font-semibold text-[#FE540E]">
                            {post.category.name}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {post.reading_time}{" "}
                          min read
                        </span>
                      </div>
                      <h3 className="font-bold text-base group-hover:text-[#FE540E] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-3 flex-1">
                        {post.summary}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                        <span>
                          {post.published_date
                            ? new Date(post.published_date).toLocaleDateString()
                            : ""}
                        </span>
                        <span className="font-semibold text-[#FE540E]">
                          Read More &rarr;
                        </span>
                      </div>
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
