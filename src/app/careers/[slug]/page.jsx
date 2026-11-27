"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  MapPin,
  Briefcase,
  Calendar,
  DollarSign,
  Users,
  Upload,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiGet, apiPost } from "@/lib/api";

export default function CareerDetailPage() {
  const { slug } = useParams();
  const [job, setJob] = useState(null);
  const [otherJobs, setOtherJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    cover_note: "",
  });
  const [resume, setResume] = useState(null);

  useEffect(() => {
    if (!slug) return;
    apiGet(`/careers/${slug}/`)
      .then((res) => {
        setJob(res.job);
        setOtherJobs(res.other_jobs || []);
      })
      .catch(() => setJob(null))
      .finally(() => setLoading(false));
  }, [slug]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("full_name", form.full_name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("cover_note", form.cover_note);
      if (resume) fd.append("resume", resume);

      const res = await apiPost(`/careers/${slug}/apply/`, fd);
      toast.success(res.message || "Application submitted!");
      setSubmitted(true);
      setForm({ full_name: "", email: "", phone: "", cover_note: "" });
      setResume(null);
    } catch (err) {
      toast.error(err.message || "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="h-64 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-3">Position Not Found</h1>
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-[#FE540E] font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        eyebrow={job.department || "Open Position"}
        title={job.title}
        subtitle={job.summary}
        crumbs={[
          { href: "/careers", label: "Careers" },
          { label: job.title },
        ]}
      />

      <section className="py-12 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Job Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap gap-3 pb-5 mb-6 border-b border-slate-100 dark:border-slate-800 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] font-bold">
                  <Briefcase className="w-3.5 h-3.5" />
                  {job.employment_type_display}
                </span>
                {job.location && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-[#FE540E]" />
                    {job.location}
                  </span>
                )}
                {job.salary_range && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    <DollarSign className="w-3.5 h-3.5 text-[#FE540E]" />
                    {job.salary_range}
                  </span>
                )}
                {job.vacancies > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    <Users className="w-3.5 h-3.5 text-[#FE540E]" />
                    {job.vacancies} Vacanc{job.vacancies > 1 ? "ies" : "y"}
                  </span>
                )}
                {job.application_deadline && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-[#FE540E]" />
                    Deadline: {job.application_deadline}
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold mb-4">Role Description</h2>
              <div
                className="gi-prose text-sm sm:text-base"
                dangerouslySetInnerHTML={{ __html: job.description }}
              />
            </div>

            {otherJobs.length > 0 && (
              <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-base font-bold mb-4">Other Open Roles</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {otherJobs.map((oj) => (
                    <Link
                      key={oj.id}
                      href={`/careers/${oj.slug}`}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#FE540E] transition-colors"
                    >
                      <div className="font-bold text-sm">{oj.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {oj.location} &middot; {oj.employment_type_display}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Application Form */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-1">Apply for This Role</h2>
              <p className="text-xs text-slate-500 mb-5">
                Submit your details and CV (PDF, DOC, or DOCX up to 5 MB).
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                  <h3 className="font-bold text-base mb-1">
                    Application Received!
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Thank you for applying for {job.title}. Our HR team will
                    review your application and contact shortlisted candidates.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                      placeholder="Your full name"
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
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                      placeholder="you@example.com"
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
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                      placeholder="98XXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Resume / CV (PDF, DOC, DOCX)
                    </label>
                    <label className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-600 dark:text-slate-300 cursor-pointer hover:border-[#FE540E]">
                      <Upload className="w-4 h-4 text-[#FE540E]" />
                      <span className="truncate">
                        {resume ? resume.name : "Choose file (max 5 MB)"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResume(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Cover Note
                    </label>
                    <textarea
                      rows={4}
                      value={form.cover_note}
                      onChange={(e) =>
                        setForm({ ...form, cover_note: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                      placeholder="Briefly tell us about your relevant experience..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#FE540E] hover:bg-[#e04708] disabled:opacity-60 text-white font-semibold py-3 rounded-full text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
