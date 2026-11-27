"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import { useSite } from "@/components/SiteProvider";
import { apiPost } from "@/lib/api";

function InquiryFormInner() {
  const searchParams = useSearchParams();
  const { siteSettings } = useSite();
  const waDigits = siteSettings?.whatsapp_digits || "9779848012433";

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    gender: "",
    date_of_birth: "",
    country: "Japan",
    permanent_address: "",
    temporary_address: "",
    city: "",
    education_level: "high_school",
    interested_intake: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const c = searchParams.get("country");
    if (c) {
      setForm((prev) => ({ ...prev, country: c }));
    }
  }, [searchParams]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiPost("/inquiries/", form);
      toast.success(res.message || "Inquiry submitted successfully!");
      setSubmitted(true);
    } catch (err) {
      toast.error(err.message || "Please check all required fields.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {submitted ? (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-12 text-center shadow-sm">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Thank You for Your Inquiry!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-6">
              Our certified study abroad counselor has received your details and
              will contact you shortly with university options, scholarship
              eligibility, and intake timelines.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-full text-sm"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp Now
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-700 font-semibold px-6 py-3 rounded-full text-sm"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold mb-1">
              Free Counseling &amp; Admission Inquiry
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Complete the form below to schedule your free 1-on-1 counseling
              session at our Kathmandu or Dang office.
            </p>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.first_name}
                  onChange={(e) =>
                    setForm({ ...form, first_name: e.target.value })
                  }
                  placeholder="First Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.last_name}
                  onChange={(e) =>
                    setForm({ ...form, last_name: e.target.value })
                  }
                  placeholder="Last Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={form.date_of_birth}
                  onChange={(e) =>
                    setForm({ ...form, date_of_birth: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Preferred Destination Country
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
                    "USA",
                    "UK",
                    "Canada",
                    "South Korea",
                    "Europe",
                    "Other",
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Destination City
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="e.g. Tokyo, Sydney, London"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Permanent Address
                </label>
                <input
                  type="text"
                  value={form.permanent_address}
                  onChange={(e) =>
                    setForm({ ...form, permanent_address: e.target.value })
                  }
                  placeholder="Permanent Address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Temporary Address
                </label>
                <input
                  type="text"
                  value={form.temporary_address}
                  onChange={(e) =>
                    setForm({ ...form, temporary_address: e.target.value })
                  }
                  placeholder="Temporary Address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Education Level
                </label>
                <select
                  value={form.education_level}
                  onChange={(e) =>
                    setForm({ ...form, education_level: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                >
                  <option value="high_school">12th Pass / +2</option>
                  <option value="bachelor">Bachelor</option>
                  <option value="master">Master</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Interested Intake / Course
                </label>
                <input
                  type="text"
                  value={form.interested_intake}
                  onChange={(e) =>
                    setForm({ ...form, interested_intake: e.target.value })
                  }
                  placeholder="e.g. April 2027 / Bachelor in IT"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5">
                  Message / Specific Queries
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your interests, language level, or specific questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FE540E] hover:bg-[#e04708] disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-full text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Submitting..." : "Submit Inquiry"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export default function InquiryPage() {
  return (
    <div>
      <PageHero
        eyebrow="Start Your Journey"
        title="Student Inquiry Form"
        subtitle="Get personalized counseling for Japan, Australia, UK, USA, Canada, and South Korea."
        crumbs={[{ label: "Inquiry" }]}
      />
      <Suspense fallback={<div className="py-16 text-center text-sm text-slate-500">Loading form...</div>}>
        <InquiryFormInner />
      </Suspense>
    </div>
  );
}
