import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PopupAdModal from "@/components/PopupAdModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { TopProgressBar, BackToTop } from "@/components/Motion";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Global Icon Education Pvt. Ltd. | Study Abroad Consultancy Nepal",
    template: "%s | Global Icon Education",
  },
  description:
    "Global Icon Education Pvt. Ltd. provides expert consultancy services to Nepalese students aspiring to study abroad in Japan, Australia, UK, USA, Canada, and South Korea.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
        <SiteProvider>
          <TopProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
          <FloatingWhatsApp />
          <PopupAdModal />
          <Toaster position="top-right" richColors />
        </SiteProvider>
      </body>
    </html>
  );
}
