"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState(LINKS[0].id);
  const lock = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    // The section crossing a line near the upper-middle of the screen is "active"
    const observer = new IntersectionObserver(
      (entries) => {
        if (lock.current) return;
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    // A short last section may never reach that line, so handle the page bottom
    const onScroll = () => {
      if (lock.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 0;
      if (atBottom) setActive(LINKS[LINKS.length - 1].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleClick = (id: string) => {
    setActive(id);
    // Pause scroll tracking while the smooth scroll runs, so the bar doesn't flicker
    if (lock.current) clearTimeout(lock.current);
    lock.current = setTimeout(() => (lock.current = null), 900);
  };

  return (
    <>
      <nav
        aria-label="Primary"
        className="sticky top-0 z-50  backdrop-blur dark:bg-black/80"
      >
        <ul className="flex w-full justify-center sm:justify-end md:justify-end lg:justify-end gap-4 px-6 py-10 text-base font-semibold md:px-20 lg:px-60">
          {LINKS.map(({ id, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                onClick={() => handleClick(id)}
                aria-current={active === id ? "true" : undefined}
                className={`transition-colors ${
                  active === id
                    ? "text-black dark:text-white"
                    : "text-zinc-500 hover:text-black dark:hover:text-white"
                }`}
              >
                {label}
              </a>
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-black dark:bg-white"
                />
              )}
            </li>
          ))}

          {/* Tablet and desktop: sized to match the nav links */}
          <li className="hidden md:block">
            <ThemeToggle className="h-6 w-6 text-zinc-500 hover:text-black dark:hover:text-white" />
          </li>
        </ul>
      </nav>

      {/* Phones: your links fill the whole width, so the toggle floats instead */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <ThemeToggle className="h-11 w-11 rounded-full border border-zinc-300 bg-background text-foreground shadow-sm dark:border-zinc-800" />
      </div>
    </>
  );
}
