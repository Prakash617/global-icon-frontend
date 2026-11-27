import Link from "next/link";
import {
  Calendar,
  MapPin,
  Globe,
  CheckCircle2,
  Target,
  Compass,
  Send,
  ArrowRight,
  Star,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal, CountUp, TestimonialSlider } from "@/components/Motion";
import { apiGet } from "@/lib/api";

export const revalidate = 60;
export const metadata = { title: "About Us" };

export default async function AboutPage() {
  let data = { about: null, counters: [], testimonials: [], affiliations: [] };
  try {
    data = await apiGet("/about/");
  } catch {
    // fallback to defaults
  }

  const about = data.about || {};
  const highlights =
    about.highlights?.length > 0
      ? about.highlights
      : [
          "100% Transparent Career Counseling",
          "Certified Counselors & Language Instructors",
          "End-to-End Visa & Documentation Support",
        ];

  const counters =
    data.counters?.length > 0
      ? data.counters
      : [
          { id: 1, title: "Partner Institutions", count: 10 },
          { id: 2, title: "Satisfied Students", count: 3000 },
          { id: 3, title: "Visas Granted", count: 2000 },
          { id: 4, title: "Years Experience", count: 8 },
        ];

  return (
    <div>
      <PageHero
        title="About Us"
        subtitle={
          about.tagline ||
          "Trusted study abroad counseling, language preparation, and visa guidance in Nepal since 2018."
        }
        crumbs={[{ label: "About" }]}
      />

      {/* Story & Quick Facts */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                {about.eyebrow || "WE ARE FAMILY"}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                {about.heading || "GLOBAL ICON EDUCATION PVT. LTD."}
              </h2>
              {about.paragraph1 ? (
                <div
                  className="gi-prose mt-4"
                  dangerouslySetInnerHTML={{ __html: about.paragraph1 }}
                />
              ) : (
                <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                  Established in 2018, Global Icon Education Pvt. Ltd. guides
                  Nepalese students toward top universities and language schools
                  across Japan, Australia, UK, USA, Canada, and Europe with
                  honest counseling and thorough visa preparation.
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/inquiry"
                  className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white text-sm font-semibold px-6 py-3 rounded-full"
                >
                  <Send className="w-4 h-4" /> Book Free Counseling
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-700 hover:border-[#FE540E] hover:text-[#FE540E] text-sm font-semibold px-6 py-3 rounded-full"
                >
                  Explore Services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-orange-50/60 dark:bg-orange-500/5 border border-orange-200/60 dark:border-orange-500/20 p-6 h-full">
                <h3 className="text-lg font-bold mb-4">At a Glance</h3>
                <div className="space-y-4 pb-5 mb-5 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#FE540E] text-white flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-500">Established</div>
                      <div className="font-bold text-sm">
                        Since {about.established_year || "2018"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#FE540E] text-white flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-500">Offices</div>
                      <div className="font-bold text-sm">
                        {about.branches_summary || "Kathmandu & Dang, Nepal"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#FE540E] text-white flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-slate-500">
                        Study Destinations
                      </div>
                      <div className="font-bold text-sm">
                        {about.destinations_summary ||
                          "Japan, USA, UK, Australia, Canada & Europe"}
                      </div>
                    </div>
                  </div>
                </div>

                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Why Students Trust Us
                </h4>
                <ul className="space-y-2 text-sm">
                  {highlights.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-11 h-11 rounded-2xl bg-[#FE540E] text-white flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold">Our Mission</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.mission_text ||
                  "To empower Nepalese students with honest academic counseling, structured language training, and transparent visa documentation for global education."}
              </p>
            </div>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-11 h-11 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold">Our Vision</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {about.vision_text ||
                  "To be Nepal's most trusted bridge to international universities and career opportunities, recognized for ethical guidance and student success."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 text-center">
              <img
                src={about.ceo_image || "/images/p1.jpeg"}
                alt={about.ceo_name || "CEO"}
                className="w-full max-h-80 object-cover object-top rounded-2xl shadow-md mb-4"
              />
              <h4 className="text-lg font-bold">
                {about.ceo_name || "Mr. Mahendra Thapa"}
              </h4>
              <p className="text-xs font-semibold text-[#FE540E]">
                {about.ceo_title || "Chief Executive Officer (CEO)"}
              </p>
            </div>
            <div className="md:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Leadership Message
              </span>
              {about.ceo_quote && (
                <blockquote className="mt-3 pl-4 border-l-4 border-[#FE540E] text-lg font-semibold italic text-slate-800 dark:text-slate-100">
                  &ldquo;{about.ceo_quote}&rdquo;
                </blockquote>
              )}
              {about.paragraph2 && (
                <div
                  className="gi-prose mt-4"
                  dangerouslySetInnerHTML={{ __html: about.paragraph2 }}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="py-14 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.slice(0, 4).map((c, idx) => (
            <Reveal key={c.id} delay={idx * 90} direction="scale">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#FE540E]">
                  <CountUp target={c.count} />
                </div>
                <div className="mt-1 text-sm text-slate-300 font-medium">
                  {c.title}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Affiliations */}
      {data.affiliations?.length > 0 && (
        <section className="py-16 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Accreditations &amp; Partners
              </span>
              <h2 className="mt-1 text-3xl font-extrabold">
                Recognized Affiliations &amp; Memberships
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {data.affiliations.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 text-center flex flex-col items-center justify-center"
                >
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="h-14 w-auto object-contain mb-3"
                    />
                  )}
                  <div className="text-sm font-bold">{item.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {item.kind_display}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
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
