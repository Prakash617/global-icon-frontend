"use client";

import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import PageHero from "@/components/PageHero";
import { apiPost } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiPost("/contact/", form);
      toast.success(res.message || "Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.message || "Error sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHero
        eyebrow="Let's Connect"
        title="Contact Us"
        subtitle="For any study abroad, language class, or visa counseling queries, reach out to our Kathmandu or Dang team."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-14 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* Form */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FE540E]">
                Send Your Message
              </span>
              <h2 className="text-2xl font-extrabold mt-1 mb-2">
                We&apos;re Here to Help
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                Fill out the form below and our counselor will get back to you
                promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="e.g. Japan April Intake Inquiry"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Write your question or message..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-[#FE540E]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FE540E] hover:bg-[#e04708] disabled:opacity-60 text-white font-semibold py-3 rounded-full text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs min-h-[420px] bg-slate-200 dark:bg-slate-800">
              <iframe
                title="Global Icon Education Kathmandu Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d19608.75899981614!2d85.3284476963253!3d27.692364308010173!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199638cf52a7%3A0xf863c266069df41!2sBhaktithapa%20Rd%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1724040382823!5m2!1sen!2snp"
                className="w-full h-full min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-bold text-base mb-1">Address</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  New Baneshwor, Baneshwor Plazza, Infront of Pipalbot,
                  Kathmandu, Nepal
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-bold text-base mb-1">Mail Us</h3>
                <a
                  href="mailto:globaliconedu@gmail.com"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#FE540E]"
                >
                  globaliconedu@gmail.com
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex items-start gap-4">
              <span className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-500/10 text-[#FE540E] flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-bold text-base mb-1">Telephone</h3>
                <a
                  href="tel:+97714599251"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#FE540E]"
                >
                  +977-1-4599251
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
