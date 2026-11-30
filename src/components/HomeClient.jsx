"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Send,
  Compass,
  Award,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronDown,
  Phone,
  Users,
  GraduationCap,
  Heart,
  ThumbsUp,
  Target,
  Clock,
  Calendar,
  User,
  Building2,
  Star,
  Globe,
  UserCheck,
  SlidersHorizontal,
  MessageSquare,
  Languages,
  FileCheck,
  BookOpen,
  FileText,
  RefreshCw,
} from "lucide-react";
import { apiGet, STATIC_SERVICES, STUDY_DESTINATIONS } from "@/lib/api";
import { Reveal, CountUp, TestimonialSlider } from "@/components/Motion";
import SocialIcon from "@/components/SocialIcon";

const DEFAULT_COUNTERS = [
  { id: 1, title: "Visa Approvals", count: 1500 },
  { id: 2, title: "Partner Institutions", count: 120 },
  { id: 3, title: "Students Counseled", count: 5000 },
  { id: 4, title: "Years of Excellence", count: 10 },
];

const COUNTER_ICONS = [ThumbsUp, Users, GraduationCap, Heart];

const SERVICE_ICON_MAP = {
  MessageSquare,
  Languages,
  FileCheck,
  BookOpen,
  FileText,
  RefreshCw,
};

export default function HomeClient({ initialData }) {
  const [data, setData] = useState(initialData || null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!initialData) {
      apiGet("/home/")
        .then((res) => setData(res))
        .catch(() => {});
    }
  }, [initialData]);

  const slides =
    data?.carousel?.length > 0
      ? data.carousel
      : [
          {
            id: "default",
            title: "Your Trusted Path to Studying Abroad",
            description:
              "Expert counseling, university admissions, and visa guidance for Japan, Australia, UK, USA, and beyond.",
            image: "/images/p3.jpeg",
          },
        ];

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const currentSlide = slides[slideIdx] || slides[0];
  const counters = data?.counters?.length > 0 ? data.counters : DEFAULT_COUNTERS;
  const affiliations = data?.affiliations || [];
  const visaHighlights = data?.visa_highlights || [];
  const visaStats = data?.visa_stats || {};
  const teams = data?.teams || [];
  const testimonials = data?.testimonials || [];
  const faqs = data?.faqs || [];
  const latestBlogs = data?.latest_blogs || [];

  return (
    <div>
      {/* 1. Hero Carousel */}
      <section className="relative h-[360px] sm:h-[440px] md:h-[520px] lg:h-[640px] max-h-[60vh] overflow-hidden bg-[#0F172A]">
        <img
          key={`hero-img-${slideIdx}`}
          src={currentSlide.image || "/images/p3.jpeg"}
          alt={currentSlide.title}
          className="gi-kenburns absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950/85" />

        <div
          key={`hero-text-${slideIdx}`}
          className="relative z-10 h-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center text-white"
        >
          <div className="gi-hero-rise-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide mb-5">
            <span className="w-2 h-2 rounded-full bg-[#FE540E] animate-pulse" />
            <span>Best Consultancy &middot; Est. 2018</span>
          </div>

          <h1 className="gi-hero-rise-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] max-w-4xl">
            {currentSlide.title}
          </h1>

          <p className="gi-hero-rise-3 mt-4 text-sm sm:text-lg text-slate-200 max-w-2xl leading-relaxed whitespace-pre-line">
            {currentSlide.description}
          </p>

          <div className="gi-hero-rise-4 mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/inquiry"
              className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] hover:-translate-y-0.5 text-white font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-full shadow-lg shadow-orange-600/30 transition-all"
            >
              <Send className="w-4 h-4" />
              Inquire Now
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 hover:-translate-y-0.5 backdrop-blur-md border border-white/25 text-white font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all"
            >
              <Compass className="w-4 h-4" />
              Explore Services
            </Link>
            <Link
              href="/visa-success"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 hover:-translate-y-0.5 backdrop-blur-md border border-white/25 text-white font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-full transition-all"
            >
              <Award className="w-4 h-4 text-amber-400" />
              Visa Success
            </Link>
          </div>

          <div className="gi-hero-rise-5 hidden md:inline-flex items-center gap-5 mt-8 px-5 py-2.5 rounded-full bg-slate-950/50 border border-white/15 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FE540E]" />
              2,000+ Visas Granted
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#FE540E]" />
              CTEVT Recognized
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#FE540E]" />
              Kathmandu &amp; Dang
            </span>
          </div>
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
              }
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/50 hover:bg-[#FE540E] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/50 hover:bg-[#FE540E] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? "w-8 bg-[#FE540E]" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* 2. Mobile Promotional Call & Inquiry Banner */}
      <section className="lg:hidden p-4 bg-slate-50 dark:bg-slate-900">
        <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-5 text-white shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-orange-300">
              <span className="w-2 h-2 rounded-full bg-[#FE540E] animate-pulse" />
              Free Study Abroad Assessment
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10">
              2026 Intakes Open
            </span>
          </div>
          <h2 className="text-lg font-bold mb-1">
            Speak With Our Visa Counselors Today
          </h2>
          <p className="text-xs text-slate-300 mb-4">
            Get free university shortlisting, scholarship advice &amp; visa
            documentation support for Japan, Australia, UK, USA &amp; Canada.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="tel:+97714599251"
              className="inline-flex items-center justify-center gap-1.5 bg-white text-slate-900 font-semibold text-xs py-2.5 rounded-full"
            >
              <Phone className="w-3.5 h-3.5 text-[#FE540E]" /> Call Office
            </a>
            <Link
              href="/inquiry"
              className="inline-flex items-center justify-center gap-1.5 bg-[#FE540E] text-white font-semibold text-xs py-2.5 rounded-full"
            >
              <Send className="w-3.5 h-3.5" /> Free Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Official Affiliations & Memberships Marquee */}
      <section className="py-10 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
            Accredited &amp; Recognized By
          </span>
          <h2 className="text-xl sm:text-2xl font-bold mt-1">
            Official Affiliations &amp; Memberships
          </h2>
        </div>
        <div className="relative overflow-hidden">
          <div className="gi-marquee-track gap-6 px-4">
            {[
              ...(affiliations.length > 0
                ? affiliations
                : [
                    { id: "ctevt", name: "CTEVT", logo: "/images/ctevt.png" },
                    { id: "jalsan", name: "JALSAN", logo: "/images/jalsan.png" },
                    { id: "epcan", name: "EPCAN", logo: "/images/epcan.png" },
                    { id: "aecan", name: "AECAN", logo: "/images/aecan.jpg" },
                  ]),
              ...(affiliations.length > 0
                ? affiliations
                : [
                    { id: "ctevt2", name: "CTEVT", logo: "/images/ctevt.png" },
                    { id: "jalsan2", name: "JALSAN", logo: "/images/jalsan.png" },
                    { id: "epcan2", name: "EPCAN", logo: "/images/epcan.png" },
                    { id: "aecan2", name: "AECAN", logo: "/images/aecan.jpg" },
                  ]),
            ].map((item, idx) => {
              const CardInner = (
                <div
                  title={item.name}
                  className="w-44 h-24 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#FE540E] hover:shadow-md transition-all flex items-center justify-center p-4 shrink-0"
                >
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={item.name}
                      className="max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 text-center">
                      {item.name}
                    </span>
                  )}
                </div>
              );
              return item.website_url ? (
                <a
                  key={`${item.id}-${idx}`}
                  href={item.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CardInner}
                </a>
              ) : (
                <div key={`${item.id}-${idx}`}>{CardInner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. About Section (Full Collage + Highlights) */}
      <section className="py-16 lg:py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal direction="left">
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="/images/p4.jpeg"
                alt="Global Icon Counseling"
                className="rounded-2xl h-48 sm:h-56 w-full object-cover shadow-md hover:-translate-y-1 transition-transform duration-300"
              />
              <img
                src="/images/p2.jpeg"
                alt="Global Icon Students"
                className="rounded-2xl h-48 sm:h-56 w-full object-cover shadow-md hover:-translate-y-1 transition-transform duration-300 mt-6"
              />
              <div className="relative col-span-2">
                <img
                  src="/images/p3.jpeg"
                  alt="Global Icon Campus"
                  className="rounded-2xl h-48 sm:h-56 w-full object-cover shadow-md hover:-translate-y-1 transition-transform duration-300"
                />
                <div className="hidden sm:block absolute -bottom-5 -right-4 w-32 h-32 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-950 shadow-xl bg-white">
                  <img
                    src="/images/p1.jpeg"
                    alt="Global Icon Community"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Welcome to Global Icon Education
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                Premier Study Abroad &amp; Career Consultancy in Nepal
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                Established in 2018, Global Icon Education Pvt. Ltd. is one of
                Nepal&apos;s most trusted study abroad consultancies—headquartered
                in New Baneshwor, Kathmandu, with a branch in Lamahi, Dang and a
                dedicated student support office in Japan.
              </p>

              {/* Featured sub-block matching original about-2.jpg + 2 icon callouts */}
              <div className="mt-6 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-4 rounded-2xl overflow-hidden shadow-sm">
                  <img
                    src="/images/about-2.jpg"
                    alt="Global Icon Education Counseling"
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </span>
                    <p className="text-sm font-semibold leading-snug">
                      Committed to transparent guidance, ethical documentation,
                      and consistent student support.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center shrink-0">
                      <SlidersHorizontal className="w-5 h-5" />
                    </span>
                    <p className="text-sm font-semibold leading-snug">
                      Personalized 1-on-1 counseling tailored to each
                      student&apos;s academic background and goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium">
                {[
                  "98%+ Visa Documentation Accuracy",
                  "Certified Counselors",
                  "End-to-End Visa & Documentation",
                  "Transparent & Cost-Effective",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/inquiry"
                  className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white font-semibold px-6 py-3 rounded-full shadow-sm transition-colors"
                >
                  Book Free Counseling
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-700 hover:border-[#FE540E] hover:text-[#FE540E] font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. YouTube Campus Overview */}
      {data?.youtube_link && (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Inside Global Icon
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Watch Our Campus &amp; Counseling Overview
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Take a quick tour of our classrooms, Japanese language labs, and
                counseling desks.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-8 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 aspect-video bg-slate-950">
                <iframe
                  src={`${data.youtube_link}${data.youtube_link.includes("?") ? "&" : "?"}autoplay=0&mute=1&controls=1&modestbranding=1&rel=0`}
                  title="Global Icon Education Overview"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 6. Mission & Objectives */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal direction="left" className="h-full">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm h-full">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Our Mission
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                Empowering Students for a Brighter Future
              </h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                Our organization is solely focused on helping students choose
                the best institutions so they can build a rewarding global
                career. By combining academic insight with years of visa and
                admission expertise, we match every student with the right
                university or college.
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                With our head office in New Baneshwor, Kathmandu, a branch in
                Lamahi, Dang, and a support office in Japan, Global Icon stands
                as a trusted partner for students and parents from counseling
                through post-arrival support.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="h-full">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 shadow-sm h-full">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-11 h-11 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </span>
                <h3 className="text-2xl font-extrabold">Our Objectives</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[
                  "Deliver personalized career counseling and university placement across top study destinations.",
                  "Conduct preparatory classes for IELTS, PTE, JLPT, NAT, TOPIK, and academic bridge courses.",
                  "Provide language and cultural orientation training for students preparing to study or work abroad.",
                  "Coordinate accredited skill and vocational programs in health, engineering, IT, and hospitality.",
                ].map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                  <div>
                    <span>
                      Facilitate Nepali students&apos; international studies by:
                    </span>
                    <ul className="mt-2 ml-1 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <li className="flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#FE540E]" />
                        Coordinating agreements with schools, colleges, and
                        universities.
                      </li>
                      <li className="flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#FE540E]" />
                        Organizing direct university interaction &amp; admission
                        sessions.
                      </li>
                      <li className="flex items-center gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#FE540E]" />
                        Offering transparent visa documentation &amp;
                        scholarship guidance.
                      </li>
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Popular Study Destinations */}
      <section className="py-16 lg:py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
              Explore Global Campuses
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">
              Popular Study Destinations
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Choose your ideal destination and get tailored university
              shortlisting, scholarship guidance, and visa support.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDY_DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.code} delay={idx * 80} className="h-full">
                <div className="group rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:border-[#FE540E] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#FE540E]">
                      {dest.code} &bull; {dest.name}
                    </span>
                    <GraduationCap className="w-5 h-5 text-slate-400 group-hover:text-[#FE540E] transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{dest.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 leading-relaxed">
                    {dest.description}
                  </p>
                  <Link
                    href={`/inquiry?country=${encodeURIComponent(dest.name === "United Kingdom" ? "UK" : dest.name === "United States" ? "USA" : dest.name)}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FE540E] group-hover:gap-2.5 transition-all"
                  >
                    Inquire for {dest.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us (Services) */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Our Services
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                Why Choose Us
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-xl">
                Comprehensive counseling, test preparation, and visa support
                designed for a smooth, transparent study abroad journey.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-[#FE540E] text-[#FE540E] hover:bg-[#FE540E] hover:text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-colors self-start md:self-auto"
            >
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STATIC_SERVICES.map((svc, idx) => {
              const SvcIcon = SERVICE_ICON_MAP[svc.icon] || BookOpen;
              return (
                <Reveal key={svc.step} delay={idx * 80} className="h-full">
                  <div className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                    <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
                      <img
                        src={svc.image}
                        alt={svc.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-xs font-extrabold px-2.5 py-1 rounded-full bg-slate-950/75 text-white">
                        {svc.step}
                      </span>
                      <span className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-[#FE540E] text-white flex items-center justify-center shadow-lg">
                        <SvcIcon className="w-5 h-5" />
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Fact Counter */}
      <section className="py-16 bg-gradient-to-r from-[#0F172A] via-[#162244] to-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          {counters.slice(0, 4).map((item, idx) => {
            const Icon = COUNTER_ICONS[idx % COUNTER_ICONS.length];
            return (
              <Reveal key={item.id || idx} delay={idx * 100} direction="scale">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center backdrop-blur-xs hover:-translate-y-1 hover:border-[#FE540E]/50 transition-all duration-300">
                  <Icon className="w-9 h-9 text-[#FE540E] mx-auto mb-3" />
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    <CountUp target={item.count} />
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-300 font-medium">
                    {item.title}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 10. Recent Visa Success Stories */}
      {visaHighlights.length > 0 && (
        <section className="py-16 lg:py-20 bg-slate-50 dark:bg-slate-900/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                  Verified Visa Approvals
                </span>
                <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                  Recent Visa Success Stories
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  <strong>{visaStats.total_count}</strong> published approvals
                  across <strong>{visaStats.country_count}</strong>{" "}
                  {visaStats.country_count === 1 ? "country" : "countries"}
                  {visaStats.latest_year
                    ? ` · Latest batch ${visaStats.latest_year}`
                    : ""}
                </p>
              </div>
              <Link
                href="/visa-success"
                className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white font-semibold text-sm px-5 py-2.5 rounded-full self-start md:self-auto shadow-sm"
              >
                <Award className="w-4 h-4" /> View All Visa Success
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {visaHighlights.map((visa, idx) => (
                <Reveal key={visa.id} delay={(idx % 4) * 70} className="h-full">
                  <Link
                    href={
                      visa.year
                        ? `/visa-success?year=${visa.year}`
                        : "/visa-success"
                    }
                    className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="relative h-56 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      {visa.image ? (
                        <img
                          src={visa.image}
                          alt={`${visa.name} - ${visa.country} Visa Approved`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <Award className="w-10 h-10" />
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
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. Meet Our Counseling & Language Experts */}
      {teams.length > 0 && (
        <section className="py-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Our Team
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                Meet Our Counseling &amp; Language Experts
              </h2>
              <Link
                href="/teams"
                className="mt-4 inline-flex items-center gap-2 border border-[#FE540E] text-[#FE540E] hover:bg-[#FE540E] hover:text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
              >
                View Full Team <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teams.map((member, idx) => {
                const socials = [
                  { label: "Facebook", url: member.facebook_link },
                  { label: "Twitter", url: member.twitter_link },
                  { label: "LinkedIn", url: member.linkedin_link },
                  { label: "Instagram", url: member.instagram_link },
                ].filter((s) => s.url);

                return (
                  <Reveal key={member.id} delay={idx * 80}>
                    <div className="group rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 text-center">
                      <div className="relative h-72 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={member.image || "/images/p1.jpeg"}
                          alt={member.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        {socials.length > 0 && (
                          <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            {socials.map((s) => (
                              <a
                                key={s.label}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={s.label}
                                className="w-8 h-8 rounded-full bg-[#FE540E] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform"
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
                      <div className="p-4 bg-white dark:bg-slate-900">
                        <h3 className="font-bold text-base">{member.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {member.designation}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 12. Latest News & Study Abroad Guides */}
      {latestBlogs.length > 0 && (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                News &amp; Blog
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                Latest News &amp; Study Abroad Guides
              </h2>
              <Link
                href="/blogs"
                className="mt-4 inline-flex items-center gap-2 border border-[#FE540E] text-[#FE540E] hover:bg-[#FE540E] hover:text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors"
              >
                View All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestBlogs.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 90} className="h-full">
                  <div className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="h-56 bg-slate-200 dark:bg-slate-800 overflow-hidden block"
                    >
                      <img
                        src={post.image || "/images/blog-1.jpg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#FE540E]" />
                          {post.published_date
                            ? new Date(post.published_date).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )
                            : ""}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-[#FE540E]" />
                          {post.author || "Global Icon"}
                        </span>
                      </div>
                      <Link
                        href={`/blogs/${post.slug}`}
                        className="font-bold text-lg group-hover:text-[#FE540E] transition-colors line-clamp-2"
                      >
                        {post.title}
                      </Link>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-3 flex-1">
                        {post.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between">
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="inline-flex items-center gap-1.5 bg-[#FE540E] hover:bg-[#e04708] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                        >
                          Read More <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <Clock className="w-3.5 h-3.5" /> {post.reading_time}{" "}
                          min
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#FE540E] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
              >
                View All Blogs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 13. Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Testimonials
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                What Our Students Say
              </h2>
            </Reveal>
            <TestimonialSlider items={testimonials} />
          </div>
        </section>
      )}

      {/* 14. Mid-Page Counseling CTA Banner */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#162244] to-[#0F172A] p-8 sm:p-12 text-white shadow-xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                  Free Career &amp; Visa Assessment
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                  Ready to Start Your Study Abroad Journey?
                </h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Meet our experienced counselors in New Baneshwor, Kathmandu or
                  Lamahi, Dang for personalized university shortlisting,
                  scholarship guidance, and visa documentation support.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <Link
                  href="/inquiry"
                  className="bg-[#FE540E] hover:bg-[#e04708] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-colors"
                >
                  Book Free Counseling
                </Link>
                <Link
                  href="/contact"
                  className="border border-white/30 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 15. Frequently Asked Questions (with HTML rendering!) */}
      {faqs.length > 0 && (
        <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Reveal className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                FAQs
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold">
                Frequently Asked Questions
              </h2>
            </Reveal>
            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={item.id} delay={idx * 60}>
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-[#FE540E] transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#FE540E] shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div
                          className="gi-prose px-6 pb-5 pt-3 text-sm border-t border-slate-100 dark:border-slate-800"
                          dangerouslySetInnerHTML={{ __html: item.answer }}
                        />
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
