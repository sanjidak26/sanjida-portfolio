"use client";

import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionEls = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("sk-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-indigo-100/80 bg-white/95 shadow-xs backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0D0B1F]/95"
          : "bg-white dark:bg-[#0D0B1F]"
      }`}
    >
      <div
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
        className="h-[2.5px] bg-gradient-to-r from-[#6F34FE] to-[#20C997] transition-[width] duration-150 ease-out"
      />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        {/* Reference-style Clean Logo / Name */}
        <a
          href="#home"
          className="text-2xl font-extrabold tracking-tight text-[#3F396D] transition-colors hover:text-[#6F34FE] dark:text-white dark:hover:text-[#9D7BFF]"
        >
          Portfolio
        </a>

        {/* Clean Centered Navigation Links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`text-[15px] font-semibold transition-colors ${
                    active
                      ? "text-[#6F34FE] dark:text-[#A584FF]"
                      : "text-[#3F396D] hover:text-[#6F34FE] dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Theme + Resume Link + Mint Contact Pill */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-indigo-100 bg-white text-[#3F396D] transition-colors hover:border-[#6F34FE] hover:text-[#6F34FE] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#6F34FE]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden items-center gap-1.5 rounded-full border border-[#6F34FE]/25 bg-[#F4F7FF] px-4 py-2 text-sm font-semibold text-[#3F396D] transition-all hover:border-[#6F34FE] hover:text-[#6F34FE] sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#9D7BFF]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#20C997] px-6 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#19B385] sm:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-indigo-100 bg-white text-[#3F396D] lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-indigo-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden dark:border-slate-800 dark:bg-[#0D0B1F]">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#F4F7FF] text-[#6F34FE] dark:bg-slate-900 dark:text-[#A584FF]"
                        : "text-[#3F396D] hover:bg-[#F4F7FF] dark:text-slate-300 dark:hover:bg-slate-900"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#6F34FE]/30 bg-[#F4F7FF] px-4 py-2.5 text-xs font-semibold text-[#3F396D] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#20C997] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
