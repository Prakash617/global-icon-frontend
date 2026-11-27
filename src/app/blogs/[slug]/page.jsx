import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet } from "@/lib/api";

export const revalidate = 60;

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  let data = null;
  try {
    data = await apiGet(`/blogs/${slug}/`);
  } catch {
    notFound();
  }

  const post = data?.post;
  if (!post) notFound();
  const related = data?.related_posts || [];

  return (
    <div>
      <PageHero
        eyebrow={post.category?.name || "Blog Article"}
        title={post.title}
        crumbs={[
          { href: "/blogs", label: "Blog" },
          { label: post.title.slice(0, 40) },
        ]}
      />

      <article className="py-12 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#FE540E]" />
              {post.author || "Global Icon Editorial"}
            </span>
            {post.published_date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#FE540E]" />
                {new Date(post.published_date).toLocaleDateString()}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#FE540E]" />
              {post.reading_time} min read
            </span>
          </div>

          {post.image && (
            <div className="rounded-3xl overflow-hidden mb-8 shadow-md bg-slate-100 dark:bg-slate-900">
              <img
                src={post.image}
                alt={post.title}
                className="w-full max-h-[480px] object-cover"
              />
            </div>
          )}

          <div
            className="gi-prose text-base"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#FE540E]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Articles
            </Link>
            <Link
              href="/inquiry"
              className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Book Free Counseling <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-14 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blogs/${item.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="h-44 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={item.image || "/images/blog-1.jpg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-base group-hover:text-[#FE540E] line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500 line-clamp-2 flex-1">
                      {item.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
