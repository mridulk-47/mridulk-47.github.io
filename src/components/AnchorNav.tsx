"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const NAV_SECTIONS = [
  { id: "biography", label: "Biography" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "qualifications", label: "Qualifications" },
  { id: "teaching", label: "Teaching" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Awards" },
  { id: "achievements", label: "Achievements" },
  { id: "service", label: "Service" },
  { id: "news", label: "News" },
  { id: "contact", label: "Contact" },
] as const;

export function AnchorNav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Publish nav height so sticky elements below can offset correctly.
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const update = () =>
      document.documentElement.style.setProperty("--nav-height", `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pathname]);

  // Close the mobile menu on navigation or Escape.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const s of NAV_SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <nav
      ref={navRef}
      aria-label="Section navigation"
      className="no-print sticky top-0 z-40 border-b border-border/70 bg-bg/85 backdrop-blur-md"
    >
      {/* Desktop links */}
      <div className="hidden flex-wrap gap-1 px-4 py-2.5 sm:px-6 lg:flex">
        {isHome ? (
          NAV_SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="relative whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium text-secondary transition-colors hover:text-primary"
            >
              {active === s.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-0 rounded-md bg-accent-soft"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{s.label}</span>
            </a>
          ))
        ) : (
          <Link
            href="/"
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-[13px] font-medium text-secondary transition-colors hover:text-primary"
          >
            ← Home
          </Link>
        )}
      </div>

      {/* Mobile / tablet bar */}
      <div className="flex items-center justify-between px-4 py-2.5 sm:px-6 lg:hidden">
        {isHome ? (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-primary"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            Menu
          </button>
        ) : (
          <Link
            href="/"
            className="rounded-md px-2 py-1.5 text-sm font-medium text-secondary"
          >
            ← Home
          </Link>
        )}
      </div>

      {/* Mobile / tablet dropdown */}
      <AnimatePresence>
        {open && isHome && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 overflow-hidden border-b border-border/70 bg-bg/95 shadow-lg backdrop-blur-md lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1 px-4 py-3 sm:grid-cols-3">
              {NAV_SECTIONS.map((s, i) => (
                <motion.a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    const id = s.id;
                    // Defer scroll until after the menu close has painted,
                    // so nothing can interrupt it.
                    requestAnimationFrame(() => {
                      requestAnimationFrame(() => {
                        const el = document.getElementById(id);
                        if (!el) return;
                        const reduce = window.matchMedia(
                          "(prefers-reduced-motion: reduce)",
                        ).matches;
                        const top =
                          el.getBoundingClientRect().top +
                          window.scrollY -
                          80;
                        window.scrollTo({
                          top,
                          behavior: reduce ? "auto" : "smooth",
                        });
                        history.replaceState(null, "", `#${id}`);
                      });
                    });
                  }}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.2 }}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active === s.id
                      ? "bg-accent-soft text-accent-strong"
                      : "text-secondary hover:bg-accent-soft/60 hover:text-primary"
                  }`}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
