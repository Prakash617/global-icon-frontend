import Link from "next/link";
import { Send, ArrowRight, Star } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal, CountUp, TestimonialSlider } from "@/components/Motion";
import { apiGet, STATIC_SERVICES } from "@/lib/api";

export const revalidate = 60;
export const metadata = { title: "Our Services" };

export default async function ServicesPage() {
  let data = { counters: [], teams: [], testimonials: [] };
  try {
    data = await apiGet("/services/");
  } catch {
    // fallback
  }

  const counters =
    data.counters?.length > 0
      ? data.counters
      : [
          { id: 1, title: "Visas Approved", count: 1500 },
          { id: 2, title: "Partner Institutions", count: 120 },
          { id: 3, title: "Students Counseled", count: 5000 },
          { id: 4, title: "Years Experience", count: 10 },
        ];

  return (
    <div>
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        subtitle="End-to-end study abroad counseling, Japanese & English test preparation, documentation, and visa support."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-16 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Comprehensive Support
              </span>
              <h2 className="mt-1 text-3xl font-extrabold">
                Comprehensive Study Abroad Services
              </h2>
            </div>
            <Link
              href="/inquiry"
              className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white text-sm font-semibold px-6 py-2.5 rounded-full self-start md:self-auto"
            >
              <Send className="w-4 h-4" /> Book Free Counseling
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_SERVICES.map((svc, idx) => (
              <Reveal key={svc.step} delay={idx * 80} className="h-full">
                <div className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="relative h-52 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-950/75 text-white">
                    {svc.step}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-2">{svc.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 leading-relaxed">
                    {svc.description}
                  </p>
                  <Link
                    href={svc.ctaHref}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FE540E]"
                  >
                    {svc.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.slice(0, 4).map((c, idx) => (
            <Reveal key={c.id} delay={idx * 90} direction="scale">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl font-extrabold text-[#FE540E]">
                  <CountUp target={c.count} />
                </div>
                <div className="mt-1 text-sm text-slate-300">{c.title}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {data.teams?.length > 0 && (
        <section className="py-16 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Our Team
              </span>
              <h2 className="mt-1 text-3xl font-extrabold">
                Expert Team Members
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.teams.slice(0, 4).map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center"
                >
                  <img
                    src={member.image || "/images/p1.jpeg"}
                    alt={member.name}
                    className="w-full h-64 object-cover object-top"
                  />
                  <div className="p-4">
                    <h3 className="font-bold">{member.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {member.designation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.testimonials?.length > 0 && (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Testimonials
              </span>
              <h2 className="mt-1 text-3xl font-extrabold">
                Our Students&apos; Reviews
              </h2>
            </div>
            <TestimonialSlider items={data.testimonials} />
          </div>
        </section>
      )}
    </div>
  );
}
