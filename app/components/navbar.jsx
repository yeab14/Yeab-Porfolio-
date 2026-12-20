"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#systems", label: "Systems" },
  { href: "/#services", label: "Approach" },
  { href: "/#expertise", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact", emphasis: true },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((link) => link.href.replace("/#", ""));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 -mx-6 border-b border-white/10 bg-[#090b0a]/85 backdrop-blur-md sm:-mx-10 lg:-mx-12">
      <div className="flex items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-[#f4efe6]"
          onClick={close}
        >
          Yeabsira Dereje
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.emphasis
                  ? "border border-[#d6b48a]/70 px-3 py-1.5 text-sm text-[#d6b48a] transition hover:bg-[#d6b48a] hover:text-[#1a1610]"
                  : `text-sm transition hover:text-[#f4efe6] ${
                      active === link.href.replace("/#", "")
                        ? "text-[#d6b48a]"
                        : "text-[#d9d3c8]"
                    }`
              }
              aria-current={active === link.href.replace("/#", "") ? "true" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="border border-white/15 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-[#f4efe6] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        className="absolute bottom-0 left-0 h-px origin-left bg-[#d6b48a]"
        style={{ transform: `scaleX(${progress})`, width: "100%" }}
        aria-hidden
      />

      {open ? (
        <nav
          id="mobile-nav"
          className="flex flex-col border-t border-white/10 px-6 py-3 md:hidden"
          aria-label="Mobile"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="border-b border-white/10 py-3 text-sm text-[#f4efe6] last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export default Navbar;
