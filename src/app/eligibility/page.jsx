"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ClipboardCheck,
  CheckCircle2,
  Lightbulb,
  Calculator,
  MessageCircle,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { useSite } from "@/components/SiteProvider";
import { apiPost } from "@/lib/api";

export default function EligibilityPage() {
  const { siteSettings } = useSite();
  const waDigits = siteSettings?.whatsapp_digits || "9779848012433";

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    email: "",
    country: "Japan",
    education_level: "high_school",
    gpa_band: "60_70",
    language_status: "none",
    interested_intake: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiPost("/eligibility/", form);
      setResult(res.result);
      toast.success("Eligibility assessment complete!");
    } catch (err) {
      toast.error(err.message || "Failed to evaluate eligibility.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHero
        eyebrow="Free Assessment Tool"
        title="Study Abroad Eligibility Checker"
        subtitle="Check your study abroad match in 30 seconds and get personalized intake, language test, and visa guidance from our counselors."
        crumbs={[{ label: "Eligibility Check" }]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold mb-1">
              Enter Your Academic Profile
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              We use your details only to calculate your match and connect you
              with a counselor.
            </p>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
                  placeholder="e.g. Aarav Shrestha"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Preferred Destination
                </label>
                <select
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  {[
                    "Japan",
                    "Australia",
                    "UK",
                    "USA",
                    "Canada",
                    "South Korea",
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Latest Education Level
                </label>
                <select
                  value={form.education_level}
                  onChange={(e) =>
                    setForm({ ...form, education_level: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  <option value="high_school">12th Pass / +2</option>
                  <option value="bachelor">Bachelor&apos;s Degree</option>
                  <option value="master">Master&apos;s Degree</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Academic Score / GPA
                </label>
                <select
                  value={form.gpa_band}
                  onChange={(e) =>
                    setForm({ ...form, gpa_band: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  <option value="above_70">70%+ / 3.2+ GPA</option>
                  <option value="60_70">60% – 70% / 2.6 – 3.2 GPA</option>
                  <option value="50_60">50% – 60% / 2.2 – 2.6 GPA</option>
                  <option value="below_50">Below 50% / Gap Year</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Language Test Status
                </label>
                <select
                  value={form.language_status}
                  onChange={(e) =>
                    setForm({ ...form, language_status: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  <option value="none">Not Taken Yet (Need Prep)</option>
                  <option value="jlpt_n5">JLPT N5 / NAT-5Q Passed</option>
                  <option value="jlpt_n4_plus">JLPT N4+ / NAT-4Q+</option>
                  <option value="ielts_6_0">IELTS 6.0 / PTE 50+</option>
                  <option value="ielts_6_5">IELTS 6.5+ / PTE 58+</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Target Intake
                </label>
                <input
                  type="text"
                  value={form.interested_intake}
                  onChange={(e) =>
                    setForm({ ...form, interested_intake: e.target.value })
                  }
                  placeholder="e.g. April 2026 / Sept 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] disabled:opacity-60 text-white font-semibold px-7 py-3 rounded-full text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  {submitting ? "Evaluating..." : "Check My Eligibility"}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            {result ? (
              <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-4 border-t-[#FE540E] p-6 sm:p-8 shadow-md">
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 mb-3">
                  {result.verdict}
                </span>
                <h3 className="text-4xl font-extrabold text-[#FE540E]">
                  {result.score}% Match
                </h3>
                <p className="text-xs text-slate-500 mt-1 mb-5">
                  Destination: <strong>{result.country}</strong> &middot; Saved
                  for Counselor Follow-Up
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      Available Intakes
                    </div>
                    <div className="text-sm font-semibold mt-0.5">
                      {result.intakes}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase text-slate-400">
                      Key Requirements
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {result.requirement}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <div className="text-xs font-bold flex items-center gap-1.5 mb-1">
                      <Lightbulb className="w-4 h-4 text-[#FE540E]" />
                      Recommended Next Step
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {result.next_step}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={`https://wa.me/${waDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-full text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Discuss Result on
                    WhatsApp
                  </a>
                  <Link
                    href="/cost-calculator"
                    className="inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 hover:border-[#FE540E] hover:text-[#FE540E] font-semibold py-2.5 rounded-full text-sm"
                  >
                    <Calculator className="w-4 h-4" /> Estimate Study Cost
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white p-6 sm:p-8 shadow-lg">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                  How It Works
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-4">
                  Instant Profile Assessment
                </h3>
                <ul className="space-y-3 text-sm text-slate-300 mb-6">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                    Evaluates your academic band &amp; language readiness
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                    Shows upcoming intake windows for your target country
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                    Connects you with our Kathmandu or Dang counselors
                  </li>
                </ul>
                <Link
                  href="/cost-calculator"
                  className="inline-flex items-center justify-center gap-2 w-full border border-white/25 hover:bg-white/10 text-white font-semibold py-2.5 rounded-full text-sm transition-colors"
                >
                  <Calculator className="w-4 h-4" /> Try Cost Calculator
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
