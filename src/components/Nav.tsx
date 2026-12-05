"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

function PlusIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M5 1V9M1 5H9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const MobileLink = motion.create(Link);

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link href={href} className="nav-link" aria-current={active ? "page" : undefined}>
      <span className="nav-text" aria-hidden="true"><span>{label}</span><span>{label}</span></span>
      <span className="sr-only">{label}</span>
      <span className="nav-icon"><PlusIcon /></span>
      <span className="nav-bg" />
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 0);
    const closeOnHistory = () => setOpen(false);
    window.addEventListener("popstate", closeOnHistory);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("popstate", closeOnHistory);
    };
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 70);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousBody = document.body.style.overflow;
    const previousHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("nexus:menu", { detail: true }));
    const timer = window.setTimeout(() => menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus(), 70);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const first = links[0];
      const last = links.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); toggleRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === toggleRef.current && last) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === toggleRef.current && first) {
        event.preventDefault(); first.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousHtml;
      window.dispatchEvent(new CustomEvent("nexus:menu", { detail: false }));
    };
  }, [open]);

  return (
    <motion.header
      className={`nav-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-shell">
        <Brand />
        <nav className="nav-links" aria-label="Main navigation">
          {site.nav.map((item) => <NavLink key={item.label} {...item} active={pathname === item.href} />)}
        </nav>
        <div className="nav-actions">
          <div className="nav-desktop-cta"><Button {...site.navCta} /></div>
          <button
            ref={toggleRef}
            type="button"
            className="nav-link nav-menu-button"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-text"><span>{open ? "Close" : "Menu"}</span><span>{open ? "Close" : "Menu"}</span></span>
            <span className="nav-icon" style={{ transform: open ? "rotate(45deg)" : "none", transition: "transform .3s" }}><PlusIcon /></span>
            <span className="nav-bg" />
          </button>
        </div>
      </div>

      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={menuRef}
              id="mobile-menu"
              className="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              data-lenis-prevent
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: reduce ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-menu-inner">
                <p className="label-text eyebrow is-inverse mb-5">{site.descriptor} / {site.location}</p>
                <nav aria-label="Mobile navigation">
                  {[...site.nav, site.navCta].map((item, i) => (
                    <MobileLink
                      key={`${item.label}-${i}`}
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="mobile-menu-link"
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : 0.05 + i * 0.055 }}
                    >
                      {item.label}
                    </MobileLink>
                  ))}
                </nav>
                <p className="label-text eyebrow is-inverse mt-8">{site.slogan}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>, document.body, "nexus-mobile-menu")}
    </motion.header>
  );
}
