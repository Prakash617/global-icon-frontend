"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
  Send,
  Award,
  ClipboardCheck,
  Calculator,
  CalendarCheck,
  Newspaper,
  Briefcase,
  FileDown,
  Globe,
  MessageCircle,
} from "lucide-react";
import { useSite } from "./SiteProvider";
import SocialIcon from "./SocialIcon";
import { BROCHURE_URL, MAPS_URL, ADMIN_LOGIN_URL, INQUIRY_URL } from "@/lib/api";

const EXPLORE_LINKS = [
  { href: "/visa-success", label: "Success Stories", icon: Award },
  { href: "/eligibility", label: "Eligibility Check", icon: ClipboardCheck },
  { href: "/cost-calculator", label: "Cost Calculator", icon: Calculator },
  { href: "/extra-activities", label: "Extra Activities", icon: CalendarCheck },
  { href: "/blogs", label: "Blog & Updates", icon: Newspaper },
  { href: "/careers", label: "Careers", icon: Briefcase },
];

export default function Navbar() {
  const pathname = usePathname();
  const { siteSettings, socialMedia, theme, toggleTheme } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const dropdownRef = useRef(null);
  const lastScrollRef = useRef(0);

  const logoSrc = siteSettings?.logo || "/images/logo.png";
  const waDigits = siteSettings?.whatsapp_digits || "9779848012433";

  useEffect(() => {
    setMobileOpen(false);
    setExploreOpen(false);
    setNavHidden(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const current = window.scrollY || 0;
      if (current <= 100 || mobileOpen || exploreOpen) {
        setNavHidden(false);
        lastScrollRef.current = Math.max(current, 0);
        return;
      }
      if (Math.abs(current - lastScrollRef.current) <= 8) return;
      setNavHidden(current > lastScrollRef.current);
      lastScrollRef.current = current;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, exploreOpen]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isExploreActive = EXPLORE_LINKS.some((item) =>
    pathname.startsWith(item.href)
  );

  const navLinkClass = (active) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      active
        ? "text-[#FE540E] bg-orange-50 dark:bg-orange-500/10 font-semibold"
        : "text-slate-700 dark:text-slate-200 hover:text-[#FE540E] dark:hover:text-[#FE540E]"
    }`;

  return (
    <>
      {/* Topbar */}
      <div className="hidden xl:block bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FE540E] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#FE540E]" />
              New Baneshwor, Kathmandu
            </a>
            <a
              href="tel:+977-1-4599251"
              className="flex items-center gap-1.5 hover:text-[#FE540E] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FE540E]" />
              +977-1-4599251
            </a>
            <a
              href="mailto:globaliconedu@gmail.com"
              className="flex items-center gap-1.5 hover:text-[#FE540E] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FE540E]" />
              globaliconedu@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FE540E]" />
              Sun – Fri: 6:00 AM – 5:00 PM
            </span>
            {socialMedia.length > 0 && (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
                {socialMedia.map((item) => (
                  <a
                    key={item.id}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.name}
                    aria-label={item.name || "Social link"}
                    className="w-7 h-7 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#FE540E] hover:text-white hover:border-[#FE540E] transition-colors"
                  >
                    <SocialIcon
                      name={item.name}
                      icon={item.icon}
                      link={item.link}
                      className="w-3.5 h-3.5"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs transition-transform duration-300 ${
          navHidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[74px]">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <img
                src={logoSrc}
                alt="Global Icon Education"
                className="h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className={navLinkClass(pathname === "/")}>
                Home
              </Link>
              <Link href="/about" className={navLinkClass(pathname === "/about")}>
                About
              </Link>
              <Link
                href="/services"
                className={navLinkClass(pathname === "/services")}
              >
                Services
              </Link>
              <Link href="/teams" className={navLinkClass(pathname === "/teams")}>
                Team
              </Link>

              {/* Explore Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setExploreOpen((o) => !o)}
                  className={`${navLinkClass(isExploreActive)} inline-flex items-center gap-1 cursor-pointer`}
                >
                  Explore
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      exploreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {exploreOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50">
                    {EXPLORE_LINKS.map((item) => {
                      const Icon = item.icon;
                      const active = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                            active
                              ? "text-[#FE540E] bg-orange-50 dark:bg-orange-500/10 font-semibold"
                              : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          <Icon className="w-4 h-4 text-[#FE540E]" />
                          {item.label}
                        </Link>
                      );
                    })}
                    <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />
                    <a
                      href={BROCHURE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <FileDown className="w-4 h-4 text-rose-500" />
                      Download Brochure
                    </a>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className={navLinkClass(pathname === "/contact")}
              >
                Contact
              </Link>
              <a
                href={INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClass(false)}
              >
                Inquiry
              </a>
              <a
                href={ADMIN_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-[#FE540E] transition-colors"
              >
                Login
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="ml-1 w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-[#FE540E] hover:text-[#FE540E] transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <Link
                href="/inquiry"
                className="ml-2 inline-flex items-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-colors"
              >
                <Send className="w-4 h-4" />
                Inquire Now
              </Link>
            </nav>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-800 dark:text-white"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <Link href="/" className="flex items-center gap-2">
                <img
                  src={logoSrc}
                  alt="Global Icon Education"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-1 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-1">
                Navigation
              </div>
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/teams", label: "Team" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClass(pathname === link.href)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClass(false)}
              >
                Inquiry
              </a>
              <a
                href={ADMIN_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={navLinkClass(false)}
              >
                Login
              </a>

              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mt-4 mb-1">
                Explore & Tools
              </div>
              {EXPLORE_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2.5 ${navLinkClass(
                      pathname.startsWith(item.href)
                    )}`}
                  >
                    <Icon className="w-4 h-4 text-[#FE540E]" />
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={BROCHURE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#FE540E]"
              >
                <FileDown className="w-4 h-4 text-rose-500" />
                Download Brochure
              </a>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/inquiry"
                  className="inline-flex items-center justify-center gap-2 bg-[#FE540E] hover:bg-[#e04708] text-white font-semibold py-2.5 rounded-full text-sm shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Inquire Now
                </Link>
                <a
                  href={`https://wa.me/${waDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-full text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FE540E]" />
                +977-1-4599251
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FE540E]" />
                Sun – Fri: 6:00 AM – 5:00 PM
              </div>
              {socialMedia.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {socialMedia.map((item) => (
                    <a
                      key={item.id}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.name}
                      aria-label={item.name || "Social link"}
                      className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#FE540E] hover:text-white transition-colors"
                    >
                      <SocialIcon
                        name={item.name}
                        icon={item.icon}
                        link={item.link}
                        className="w-4 h-4"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
