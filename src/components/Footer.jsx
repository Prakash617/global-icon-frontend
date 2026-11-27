"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight, Globe, ArrowUp } from "lucide-react";
import { useSite } from "./SiteProvider";
import SocialIcon from "./SocialIcon";
import { MAPS_URL } from "@/lib/api";

export default function Footer() {
  const { socialMedia } = useSite();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">
              Global Icon Education
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Trusted study abroad, test preparation, and visa counseling
              partner in Kathmandu guiding Nepali students to top global
              universities.{" "}
              <Link href="/about" className="text-[#FE540E] hover:underline">
                Read more
              </Link>
            </p>
            {socialMedia.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                {socialMedia.map((media) => (
                  <a
                    key={media.id}
                    href={media.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={media.name}
                    aria-label={media.name || "Social link"}
                    className="w-9 h-9 rounded-lg bg-[#FE540E]/90 hover:bg-[#FE540E] text-white flex items-center justify-center transition-colors"
                  >
                    <SocialIcon
                      name={media.name}
                      icon={media.icon}
                      link={media.link}
                      className="w-4 h-4"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-base font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/visa-success", label: "Visa Success" },
                { href: "/teams", label: "Our Team" },
                { href: "/blogs", label: "Blogs & Updates" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#FE540E] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FE540E]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Study Destinations */}
          <div>
            <h4 className="text-white text-base font-bold mb-4">
              Study Destinations
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Japan",
                "Australia",
                "United Kingdom",
                "USA",
                "Canada",
                "South Korea",
              ].map((dest) => (
                <li key={dest}>
                  <Link
                    href={`/inquiry?country=${encodeURIComponent(dest === "United Kingdom" ? "UK" : dest)}`}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#FE540E] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#FE540E]" />
                    Study in {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-base font-bold mb-4">
              Contact Info
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-400 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#FE540E] shrink-0 mt-0.5" />
                New Baneshwor, Kathmandu, Nepal
              </a>
              <a
                href="tel:+977-1-4599251"
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FE540E] shrink-0" />
                +977-1-4599251
              </a>
              <a
                href="mailto:globaliconedu@gmail.com"
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FE540E] shrink-0" />
                globaliconedu@gmail.com
              </a>
              <div className="pt-2">
                <Link
                  href="/inquiry"
                  className="inline-flex items-center justify-center bg-[#FE540E] hover:bg-[#e04708] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                >
                  Book Free Counseling
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-800/80 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()}{" "}
            <Link href="/" className="text-white hover:text-[#FE540E] underline">
              globalicon.edu.np
            </Link>
            . All rights reserved.
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#FE540E] cursor-pointer"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
