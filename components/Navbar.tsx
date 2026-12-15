"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { LanguageSelector } from "./LanguageSelector";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Project", href: "/#project" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Sticky transparent navbar that adapts on scroll (zero Framer Motion in critical path)
 */
export function Navbar() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Single unified RAF-throttled scroll handler for visibility and active section
  useEffect(() => {
    setMounted(true);
    const sections = navItems.map((item) => item.href.replace(/^\/?#/, ""));
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const pastHero = window.scrollY > window.innerHeight;
      setIsPastHero((prev) => (prev === pastHero ? prev : pastHero));

      const scrollPosition = window.scrollY + window.innerHeight / 2;
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection((prev) => (prev === id ? prev : id));
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateOnScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const isVisible = mounted && isPastHero;

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md transition-[transform,opacity] duration-500 ease-out",
          isVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        )}
        style={{
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link
              href="/"
              className="text-lg md:text-xl font-sans tracking-tight text-[var(--foreground)] hover:opacity-60 transition-opacity"
            >
              JIMMY
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="hidden md:flex items-center gap-8 md:gap-12">
              {navItems.map((item) => {
                const sectionId = item.href.replace(/^\/?#/, "");
                const isActive = activeSection === sectionId;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative text-sm uppercase tracking-[0.15em] text-[var(--muted)]",
                        "hover:text-[var(--foreground)] transition-colors duration-300",
                        isActive && "text-[var(--foreground)]"
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute -bottom-1 left-0 right-0 h-px bg-[var(--foreground)] transition-transform duration-300 origin-left",
                          isActive ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Language Selector & Theme Toggle */}
            <div className="hidden md:flex items-center gap-2">
              <ThemeToggle />
              <LanguageSelector />
            </div>

            {/* Mobile Burger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex flex-col items-center justify-center w-8 h-8 gap-1.5 text-[var(--foreground)]"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={cn(
                  "w-6 h-0.5 bg-current transition-transform duration-300",
                  isMobileMenuOpen && "rotate-45 translate-y-2"
                )}
              />
              <span
                className={cn(
                  "w-6 h-0.5 bg-current transition-opacity duration-300",
                  isMobileMenuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "w-6 h-0.5 bg-current transition-transform duration-300",
                  isMobileMenuOpen && "-rotate-45 -translate-y-2"
                )}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 w-screen h-screen bg-black/95 backdrop-blur-xl z-[60] overflow-hidden">
          {/* Close Button */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-[var(--foreground)] hover:text-white transition-colors z-10"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Language Selector & Theme Toggle */}
          <div className="absolute top-6 left-6 flex items-center gap-2 max-w-[calc(100vw-5rem)]">
            <ThemeToggle />
            <LanguageSelector />
          </div>

          <ul className="flex flex-col h-full">
            {navItems.map((item) => (
              <li
                key={item.href}
                className="flex-1 flex items-center justify-center border-b border-[var(--muted)]/10 last:border-0"
              >
                <Link
                  href={item.href}
                  onClick={handleNavClick}
                  className={cn(
                    "relative text-4xl uppercase tracking-[0.15em] text-[var(--muted)]",
                    "hover:text-[var(--foreground)] transition-colors duration-300",
                    activeSection === item.href.replace(/^\/?#/, "") &&
                      "text-[var(--foreground)]"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
