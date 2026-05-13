"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

type Theme = "light" | "dark" | "system";
type Screen = { file: string; label: string };

type Section = {
  id: string;
  title: string;
  accentBg: string;
  accentTextLight: string;
  accentTextDark: string;
  borderColor: string;
  screens: Screen[];
};

type LightboxState = { sectionIdx: number; screenIdx: number } | null;

const sections: Section[] = [
  {
    id: "auth",
    title: "Authentication",
    accentBg: "bg-indigo-500/15",
    accentTextLight: "text-indigo-700",
    accentTextDark: "text-indigo-300",
    borderColor: "border-indigo-500/20",
    screens: [
      { file: "signin_page.png", label: "Sign In" },
      { file: "register_page.png", label: "Register" },
    ],
  },
  {
    id: "customer",
    title: "Customer",
    accentBg: "bg-emerald-500/15",
    accentTextLight: "text-emerald-700",
    accentTextDark: "text-emerald-300",
    borderColor: "border-emerald-500/20",
    screens: [
      { file: "customer_menu.png", label: "Menu" },
      { file: "customer_cart.png", label: "Cart" },
      { file: "customer_empty_cart.png", label: "Empty Cart" },
      { file: "customer_order_live_status.png", label: "Order Live Status" },
      { file: "customer_completed_order.png", label: "Completed Order" },
      { file: "customer_completed_payment.png", label: "Completed Payment" },
    ],
  },
  {
    id: "admin",
    title: "Admin",
    accentBg: "bg-amber-500/15",
    accentTextLight: "text-amber-700",
    accentTextDark: "text-amber-300",
    borderColor: "border-amber-500/20",
    screens: [
      { file: "admin_dashboard_dashboard.png", label: "Dashboard Overview" },
      { file: "admin_dashboard_menu.png", label: "Menu Management" },
      { file: "admin_dashboard_orders.png", label: "Orders" },
      { file: "admin_dashboard_tables.png", label: "Tables" },
      { file: "admin_tables_dashboard.png", label: "Tables Dashboard" },
      { file: "admin_completed_customer_order.png", label: "Completed Order" },
      { file: "admin_settle_customer_payment.png", label: "Settle Payment" },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    accentBg: "bg-rose-500/15",
    accentTextLight: "text-rose-700",
    accentTextDark: "text-rose-300",
    borderColor: "border-rose-500/20",
    screens: [
      { file: "kitchen_active_dashboard.png", label: "Active Dashboard" },
      { file: "kitchen_preparing_dashboard.png", label: "Preparing Dashboard" },
    ],
  },
  {
    id: "tables",
    title: "Table Management",
    accentBg: "bg-violet-500/15",
    accentTextLight: "text-violet-700",
    accentTextDark: "text-violet-300",
    borderColor: "border-violet-500/20",
    screens: [
      { file: "table_qr_code.png", label: "QR Code" },
      {
        file: "table_dashboard_notification_animation_customer_place_order.png",
        label: "Order Notification",
      },
    ],
  },
];

const flat = sections.flatMap((s, si) =>
  s.screens.map((screen, screenIdx) => ({ ...screen, si, screenIdx, section: s }))
);

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export default function GalleryClient() {
  const [theme, setThemeState] = useState<Theme>("system");
  const [isDark, setIsDark] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  const currentFlatIdx =
    lightbox !== null
      ? flat.findIndex(
          (f) => f.si === lightbox.sectionIdx && f.screenIdx === lightbox.screenIdx
        )
      : -1;

  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    if (stored === "light" || stored === "dark" || stored === "system") {
      setThemeState(stored);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const apply = (dark: boolean) => {
      setIsDark(dark);
      dark ? root.classList.add("dark") : root.classList.remove("dark");
    };

    if (theme === "dark") {
      apply(true);
      return;
    }
    if (theme === "light") {
      apply(false);
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    apply(mq.matches);
    const handler = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem("theme", t);
  }, []);

  const open = useCallback(
    (sectionIdx: number, screenIdx: number) => setLightbox({ sectionIdx, screenIdx }),
    []
  );
  const close = useCallback(() => setLightbox(null), []);

  const prev = useCallback(() => {
    if (currentFlatIdx <= 0) return;
    const f = flat[currentFlatIdx - 1];
    setLightbox({ sectionIdx: f.si, screenIdx: f.screenIdx });
  }, [currentFlatIdx]);

  const next = useCallback(() => {
    if (currentFlatIdx >= flat.length - 1) return;
    const f = flat[currentFlatIdx + 1];
    setLightbox({ sectionIdx: f.si, screenIdx: f.screenIdx });
  }, [currentFlatIdx]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const activeFlatItem = currentFlatIdx !== -1 ? flat[currentFlatIdx] : null;
  const d = isDark;

  const themeBtn = (t: Theme) =>
    `rounded-md p-1.5 transition-colors ${
      theme === t
        ? d
          ? "bg-gray-700 text-white shadow-sm"
          : "bg-white text-gray-900 shadow-sm"
        : d
          ? "text-gray-400 hover:text-white"
          : "text-gray-500 hover:text-gray-700"
    }`;

  return (
    <>
      {/* Nav */}
      <header className={`sticky top-0 z-10 border-b backdrop-blur-sm ${d ? "border-white/5 bg-gray-950/80" : "border-gray-200/80 bg-white/80"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <span className={`font-semibold tracking-tight ${d ? "text-white" : "text-gray-900"}`}>
            QuickServeQR
          </span>
          <nav className={`hidden gap-5 text-sm sm:flex ${d ? "text-gray-400" : "text-gray-600"}`}>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`transition-colors ${d ? "hover:text-white" : "hover:text-gray-900"}`}
              >
                {s.title}
              </a>
            ))}
          </nav>
          <div className={`flex items-center gap-1 rounded-lg p-1 ${d ? "bg-gray-800" : "bg-gray-100"}`}>
            <button onClick={() => setTheme("light")} className={themeBtn("light")} title="Light theme" aria-label="Light theme">
              <SunIcon />
            </button>
            <button onClick={() => setTheme("dark")} className={themeBtn("dark")} title="Dark theme" aria-label="Dark theme">
              <MoonIcon />
            </button>
            <button onClick={() => setTheme("system")} className={themeBtn("system")} title="System theme" aria-label="System theme">
              <MonitorIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <main className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {sections.map((section, si) => (
          <section key={section.id} id={section.id}>
            <div className="mb-8 flex items-center gap-3">
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${section.accentBg} ${d ? section.accentTextDark : section.accentTextLight}`}>
                {section.title}
              </span>
              <span className={`text-sm ${d ? "text-gray-600" : "text-gray-400"}`}>
                {section.screens.length}{" "}
                {section.screens.length === 1 ? "screen" : "screens"}
              </span>
              <div className={`h-px flex-1 ${d ? "bg-white/5" : "bg-gray-200"}`} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {section.screens.map((screen, screenIdx) => (
                <button
                  key={screen.file}
                  onClick={() => open(si, screenIdx)}
                  className={`group w-full overflow-hidden rounded-xl border text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${section.borderColor} ${
                    d
                      ? "bg-gray-900 hover:border-white/20 hover:shadow-black/40"
                      : "bg-white hover:border-gray-300 hover:shadow-gray-200/50"
                  }`}
                >
                  <div className={`relative h-72 ${d ? "bg-gray-950" : "bg-gray-50"}`}>
                    <Image
                      src={`/screens/${screen.file}`}
                      alt={screen.label}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  </div>
                  <div className={`border-t px-4 py-3 ${d ? "border-white/5" : "border-gray-100"}`}>
                    <p className={`text-sm font-medium ${d ? "text-gray-200" : "text-gray-800"}`}>{screen.label}</p>
                    <p className={`mt-0.5 text-xs opacity-70 ${d ? section.accentTextDark : section.accentTextLight}`}>
                      {section.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className={`mt-24 border-t py-8 text-center text-sm ${d ? "border-white/5 text-gray-600" : "border-gray-200 text-gray-400"}`}>
        QuickServeQR &mdash; App Screens Showcase
      </footer>

      {/* Lightbox — always dark */}
      {lightbox !== null && activeFlatItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md"
          onClick={close}
        >
          {currentFlatIdx > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              aria-label="Previous screen"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          <div className="flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={`/screens/${activeFlatItem.file}`}
              alt={activeFlatItem.label}
              className="max-h-[88vh] max-w-[88vw] rounded-xl object-contain shadow-2xl"
            />
          </div>

          {currentFlatIdx < flat.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
              aria-label="Next screen"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          <button
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-sm font-medium text-white">{activeFlatItem.label}</p>
            <p className={`mt-0.5 text-xs opacity-60 ${activeFlatItem.section.accentTextDark}`}>
              {activeFlatItem.section.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
