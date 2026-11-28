export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

export const ADMIN_LOGIN_URL =
  process.env.NEXT_PUBLIC_ADMIN_LOGIN_URL ||
  "https://api.globalicon.edu.np/admin/";

export const INQUIRY_URL =
  process.env.NEXT_PUBLIC_INQUIRY_URL ||
  "https://api.globalicon.edu.np/inquiry/";

export const BROCHURE_URL =
  "https://drive.google.com/file/d/1aWyUKIifxenD1LvfuCdK5jwGfFJaRZ-n/view?usp=sharing";

export const MAPS_URL =
  "https://www.google.com/maps/search/Global+Icon+Education+Consultancy/@27.695512,85.333333,15z/data=!3m1!4b1";

export function mediaUrl(url, fallback = "/images/p3.jpeg") {
  if (!url) return fallback;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${BACKEND_URL}${url}`;
  return `${BACKEND_URL}/${url}`;
}

const _clientCache = new Map();
const _inflight = new Map();
const CLIENT_TTL_MS = 30_000;

export async function apiGet(path, params = {}, options = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && String(val).trim() !== "") {
      qs.set(key, String(val));
    }
  });
  const query = qs.toString() ? `?${qs.toString()}` : "";
  const url = `${API_BASE_URL}${path}${query}`;

  const isBrowser = typeof window !== "undefined";
  const skipCache = Boolean(options.noCache);

  if (isBrowser && !skipCache) {
    const cached = _clientCache.get(url);
    if (cached && Date.now() - cached.ts < CLIENT_TTL_MS) {
      return cached.data;
    }
    if (_inflight.has(url)) {
      return _inflight.get(url);
    }
  }

  const fetchOptions = isBrowser
    ? { ...options }
    : { next: { revalidate: 60 }, ...options };

  const promise = fetch(url, fetchOptions)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`API error ${res.status} on ${path}`);
      }
      const data = await res.json();
      if (isBrowser && !skipCache) {
        _clientCache.set(url, { data, ts: Date.now() });
      }
      return data;
    })
    .finally(() => {
      if (isBrowser) _inflight.delete(url);
    });

  if (isBrowser && !skipCache) {
    _inflight.set(url, promise);
  }
  return promise;
}

export async function apiPost(path, payload) {
  const isFormData = typeof FormData !== "undefined" && payload instanceof FormData;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: isFormData ? undefined : { "Content-Type": "application/json" },
    body: isFormData ? payload : JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.data = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

export const STATIC_SERVICES = [
  {
    step: "01",
    title: "Free Career Consultation",
    description:
      "Transparent, honest guidance tailored to your academic background, budget, and study abroad goals.",
    image: "/images/service-1.jpg",
    ctaLabel: "Book Consultation",
    ctaHref: "/inquiry",
    icon: "MessageSquare",
  },
  {
    step: "02",
    title: "Language Classes",
    description:
      "Structured Japanese (N5–N3), IELTS/PTE, and Nepali language classes for Japanese expats.",
    image: "/images/service-2.jpg",
    ctaLabel: "View Class Schedule",
    ctaHref: "/contact",
    icon: "Languages",
  },
  {
    step: "03",
    title: "Free Visa Processing",
    description:
      "End-to-end visa processing, SOP review, and mock interview guidance for studying in Japan and beyond.",
    image: "/images/service-3.jpg",
    ctaLabel: "Check Eligibility",
    ctaHref: "/eligibility",
    icon: "FileCheck",
  },
  {
    step: "04",
    title: "Free JLPT & NAT-Test Prep",
    description:
      "Complimentary JLPT and NAT-Test mock exams and intensive preparation classes for applicants.",
    image: "/images/service-4.jpg",
    ctaLabel: "Join Prep Class",
    ctaHref: "/inquiry",
    icon: "BookOpen",
  },
  {
    step: "05",
    title: "Documentation & Translation",
    description:
      "Accurate academic and financial document translation formatted to Japanese and embassy standards.",
    image: "/images/service-5.jpg",
    ctaLabel: "Estimate Study Cost",
    ctaHref: "/cost-calculator",
    icon: "FileText",
  },
  {
    step: "06",
    title: "Exchange Programs",
    description:
      "Organizing social, academic, and cultural exchange programs between Japan and Nepal.",
    image: "/images/service-6.jpg",
    ctaLabel: "See Activities",
    ctaHref: "/extra-activities",
    icon: "RefreshCw",
  },
];

export const STUDY_DESTINATIONS = [
  {
    code: "JP",
    name: "Japan",
    title: "Study in Japan",
    description:
      "Language schools, vocational colleges, and universities with dedicated Japan support office assistance.",
  },
  {
    code: "AU",
    name: "Australia",
    title: "Study in Australia",
    description:
      "Globally ranked universities, post-study work opportunities, and streamlined GS/COE visa preparation.",
  },
  {
    code: "UK",
    name: "United Kingdom",
    title: "Study in United Kingdom",
    description:
      "1-year master's degrees, Russell Group pathways, and Graduate Route career opportunities.",
  },
  {
    code: "US",
    name: "United States",
    title: "Study in USA",
    description:
      "Merit scholarships, STEM OPT programs, and F-1 visa mock interview coaching with counselors.",
  },
  {
    code: "CA",
    name: "Canada",
    title: "Study in Canada",
    description:
      "Co-op diplomas, public colleges, and universities offering strong post-graduation pathways.",
  },
  {
    code: "KR",
    name: "South Korea",
    title: "Study in South Korea",
    description:
      "High-tech research universities, TOPIK preparation, and tuition-scholarship opportunities.",
  },
];
