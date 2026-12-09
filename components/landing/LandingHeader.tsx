"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { lenisStore } from "@/lib/lenis-store";

/** In-page sections, in page order. Each id lives on a section of the landing page. */
const SECTIONS = [
  { id: "how-it-works", label: "How it works" },
  { id: "pricing", label: "Pricing" },
  { id: "how-we-do-it", label: "How we do it" },
  { id: "the-goal", label: "The goal" },
  { id: "faq", label: "FAQ" },
];
const FORM_ID = "check";

function scrollToId(id: string | null) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = lenisStore.get();
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return;
  if (lenis) {
    lenis.scrollTo(el ?? 0, { offset: el ? -80 : 0 });
  } else if (el) {
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }
  if (el) {
    history.replaceState(null, "", `#${id}`);
    // Move focus for keyboard and screen reader users without a second scroll.
    const target = el.querySelector<HTMLElement>("h2") ?? el;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  } else {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

/** Slim sticky bar for the standalone landing page: logo (back to top), section links, phone and the form button. */
export function LandingHeader({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Glass background once the page has scrolled. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Highlight the section in the middle band of the screen. */
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        const current = SECTIONS.find((s) => visible.get(s.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  /* Phone menu: Escape closes and returns focus; a click outside closes; focus starts on the first link. */
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const go = (id: string | null) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  const link = (s: (typeof SECTIONS)[number], mobile = false) => (
    <a
      href={`#${s.id}`}
      onClick={go(s.id)}
      aria-current={active === s.id ? "true" : undefined}
      className={
        mobile
          ? `flex min-h-12 items-center rounded-xl px-4 text-[1rem] font-medium transition-colors ${
              active === s.id ? "bg-violet-400/15 text-hi" : "text-body hover:bg-white/[0.05] hover:text-hi"
            }`
          : `relative inline-flex min-h-11 items-center rounded-full px-3.5 text-small font-medium transition-colors ${
              active === s.id ? "bg-violet-400/15 text-hi" : "text-body hover:text-hi"
            }`
      }
    >
      {s.label}
    </a>
  );

  const solid = scrolled || open;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`absolute inset-0 -z-10 border-b transition-[background-color,border-color] duration-300 ${
            solid ? "border-line bg-ink-950/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent"
          }`}
        />
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-3">
          <a href="#main" onClick={go(null)} className="flex min-h-11 shrink-0 items-center rounded-md" aria-label="TTR Digital Marketing, back to top">
            <Image src="/brand/ttr-logo-on-dark.svg" alt="" width={175} height={22} loading="eager" className="h-[15px] w-auto sm:h-[18px] lg:h-[20px]" />
          </a>

          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {SECTIONS.map((s) => (
                <li key={s.id}>{link(s)}</li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 lg:gap-4">
            <a
              href={phoneHref}
              data-track="click_to_call"
              className="hidden min-h-11 items-center gap-2 text-small font-medium text-hi xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-violet-300" strokeWidth={1.5} aria-hidden="true" />
              {phone}
            </a>
            <a
              href={`#${FORM_ID}`}
              onClick={go(FORM_ID)}
              data-track="audit_cta_click"
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full bg-[image:var(--grad-brand)] px-3.5 text-[0.8125rem] font-medium text-white sm:text-small shadow-[0_8px_24px_-8px_rgb(138_47_208/0.7)] sm:px-5"
            >
              See if you qualify
            </a>
            <button
              ref={buttonRef}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close section menu" : "Open section menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-hi lg:hidden"
            >
              {open ? <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          ref={panelRef}
          id={menuId}
          hidden={!open}
          className="border-b border-line bg-ink-950/95 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="On this page" className="container-page py-3">
            <ul className="grid gap-1">
              {SECTIONS.map((s) => (
                <li key={s.id}>{link(s, true)}</li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* Phone: bottom Call / Qualify bar, as on the rest of the site. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-950/80 px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={phoneHref}
            data-track="click_to_call"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-white/[0.05] text-[0.9375rem] font-medium text-hi"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Call
          </a>
          <a
            href={`#${FORM_ID}`}
            onClick={go(FORM_ID)}
            data-track="audit_cta_click"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-[0.9375rem] font-medium text-white"
          >
            See if you qualify
          </a>
        </div>
      </div>
    </>
  );
}
