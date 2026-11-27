"use client";

import { useState } from "react";
import Link from "next/link";
import { Info, Send, ClipboardCheck } from "lucide-react";
import PageHero from "@/components/PageHero";

const PRESETS = {
  Japan: {
    cur: "JPY",
    rate: 0.9,
    tuition: 820000,
    monthly: { budget: 75000, standard: 95000, comfort: 125000 },
    misc: 180000,
    bankNpr: "NPR 22 – 28 Lakhs",
  },
  Australia: {
    cur: "AUD",
    rate: 89,
    tuition: 28000,
    monthly: { budget: 1700, standard: 2200, comfort: 2900 },
    misc: 2800,
    bankNpr: "NPR 45 – 60 Lakhs",
  },
  UK: {
    cur: "GBP",
    rate: 172,
    tuition: 15500,
    monthly: { budget: 950, standard: 1250, comfort: 1650 },
    misc: 1800,
    bankNpr: "NPR 35 – 48 Lakhs",
  },
  USA: {
    cur: "USD",
    rate: 135,
    tuition: 22000,
    monthly: { budget: 1000, standard: 1350, comfort: 1850 },
    misc: 2200,
    bankNpr: "NPR 45 – 65 Lakhs",
  },
  Canada: {
    cur: "CAD",
    rate: 98,
    tuition: 19000,
    monthly: { budget: 1200, standard: 1550, comfort: 2050 },
    misc: 2200,
    bankNpr: "NPR 38 – 52 Lakhs",
  },
  "South Korea": {
    cur: "USD",
    rate: 135,
    tuition: 6500,
    monthly: { budget: 550, standard: 750, comfort: 1050 },
    misc: 1200,
    bankNpr: "NPR 20 – 28 Lakhs",
  },
};

function fmt(cur, amount) {
  return `${cur} ${Math.round(amount).toLocaleString()}`;
}

export default function CostCalculatorPage() {
  const [country, setCountry] = useState("Japan");
  const [lifestyle, setLifestyle] = useState("standard");
  const [months, setMonths] = useState(12);

  const p = PRESETS[country] || PRESETS.Japan;
  const living = p.monthly[lifestyle] * months;
  const total = p.tuition + living + p.misc;
  const nprLakhs = (total * p.rate) / 100000;

  return (
    <div>
      <PageHero
        eyebrow="Financial Planning Tool"
        title="Study Cost & Bank Balance Calculator"
        subtitle="Estimate first-year tuition, living expenses, and recommended sponsor bank balance in both foreign currency and NPR."
        crumbs={[{ label: "Cost Calculator" }]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Controls */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-5">
            <div>
              <h2 className="text-xl font-bold">Configure Your Study Plan</h2>
              <p className="text-xs text-slate-500 mt-1">
                Adjust destination, lifestyle, and duration for an instant
                estimate.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Destination Country
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
              >
                <option value="Japan">
                  Japan (Language School / University)
                </option>
                <option value="Australia">Australia (Bachelor / Master)</option>
                <option value="UK">United Kingdom (Bachelor / Master)</option>
                <option value="USA">USA (Undergraduate / Graduate)</option>
                <option value="Canada">Canada (Diploma / Degree)</option>
                <option value="South Korea">South Korea (D-4 / D-2)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Living Lifestyle
              </label>
              <select
                value={lifestyle}
                onChange={(e) => setLifestyle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
              >
                <option value="budget">Budget / Shared Dorm</option>
                <option value="standard">Standard Student Accommodation</option>
                <option value="comfort">Private Studio / Metro Center</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span>Living Expense Duration</span>
                <span className="text-[#FE540E] font-bold">
                  {months} months
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={12}
                step={3}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-full accent-[#FE540E]"
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
              <span>
                Figures are indicative estimates based on typical university or
                language school fees and embassy financial guidelines. Book a
                counseling session for exact fee quotes.
              </span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
              Estimated Breakdown
            </span>
            <h3 className="text-xl font-extrabold mt-1 mb-5">
              {country} — First Year Estimate
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              <div className="py-3 flex justify-between">
                <span className="text-slate-500">
                  Estimated Tuition (1 Year)
                </span>
                <span className="font-bold">{fmt(p.cur, p.tuition)}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-slate-500">
                  Living &amp; Accommodation ({months} mo)
                </span>
                <span className="font-bold">{fmt(p.cur, living)}</span>
              </div>
              <div className="py-3 flex justify-between">
                <span className="text-slate-500">
                  Visa, Insurance &amp; Flight Buffer
                </span>
                <span className="font-bold">{fmt(p.cur, p.misc)}</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-between">
              <span className="font-bold text-sm">Total Estimated Budget</span>
              <span className="text-xl font-extrabold text-[#FE540E]">
                {fmt(p.cur, total)}
              </span>
            </div>

            <div className="mt-3 px-2 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-xs text-slate-500">Approx. in NPR</span>
                <span className="font-bold">
                  &approx; NPR {nprLakhs.toFixed(1)} Lakhs
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500">
                  Recommended Sponsor Bank Balance
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {p.bankNpr}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href={`/inquiry?country=${encodeURIComponent(country)}`}
                className="inline-flex items-center justify-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white font-semibold py-3 rounded-full text-sm"
              >
                <Send className="w-4 h-4" /> Get Personalized Financial Plan
              </Link>
              <Link
                href="/eligibility"
                className="inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 hover:border-[#FE540E] hover:text-[#FE540E] font-semibold py-2.5 rounded-full text-sm"
              >
                <ClipboardCheck className="w-4 h-4" /> Check Study Eligibility
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
