"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiGet } from "@/lib/api";

const SiteContext = createContext({
  siteSettings: {
    whatsapp_number: "9779848012433",
    whatsapp_digits: "9779848012433",
    logo: null,
  },
  socialMedia: [],
  popupAd: null,
  theme: "light",
  toggleTheme: () => {},
});

export function SiteProvider({ children }) {
  const [config, setConfig] = useState({
    site_settings: {
      whatsapp_number: "9779848012433",
      whatsapp_digits: "9779848012433",
      logo: null,
    },
    social_media: [],
    popup_ad: null,
  });
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gi_theme");
      const initial = saved === "dark" ? "dark" : "light";
      setTheme(initial);
      document.documentElement.classList.toggle("dark", initial === "dark");
    } catch {
      // ignore storage errors
    }

    apiGet("/site-config/")
      .then((data) => {
        if (data) setConfig(data);
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("gi_theme", next);
      } catch {
        // ignore
      }
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  };

  return (
    <SiteContext.Provider
      value={{
        siteSettings: config.site_settings || {},
        socialMedia: config.social_media || [],
        popupAd: config.popup_ad || null,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
