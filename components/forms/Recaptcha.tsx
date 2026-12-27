"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Google reCAPTCHA v2 "I'm not a robot" checkbox, inside the form. It loads
 * once the form is near the screen and the visitor has interacted with the
 * page (moved the mouse, tapped, typed, scrolled or focused a field), so a
 * page load with no visitor (Lighthouse, bots) never pulls in Google's
 * widget, its cookies or its console messages. A real visitor triggers it
 * long before reaching the checkbox. The compact layout is used when the
 * form is narrower than the standard 304px widget (small phones).
 */

const INTERACTIONS = ["pointermove", "pointerdown", "keydown", "touchstart", "scroll", "focusin"] as const;

type Grecaptcha = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => number;
  getResponse: (id?: number) => string;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __ttrRecaptchaLoaded?: () => void;
  }
}

/**
 * With no box after this long, the form can be sent without it. Some blockers stop only a later part of the widget, which raises no
 * error. A box that still comes after that is shown and needs its tick, as usual.
 */
const LOAD_MS = 10000;

let loader: Promise<Grecaptcha> | null = null;
function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  loader ??= new Promise((resolve, reject) => {
    window.__ttrRecaptchaLoaded = () => (window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error("reCAPTCHA missing")));
    const s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js?onload=__ttrRecaptchaLoaded&render=explicit";
    s.async = true;
    s.onerror = () => {
      loader = null;
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(s);
  });
  return loader;
}

/** "failed": the widget could not load (e.g. blocked) or stopped working, and the form can be sent without it. */
export type CaptchaState = "loading" | "ready" | "failed";

export type CaptchaHandle = {
  /** The checkbox answer, or null if not ticked (or expired). */
  getToken: () => string | null;
  state: () => CaptchaState;
  reset: () => void;
  /** Loads the widget now, for a visitor who used the form before this script was there to notice. */
  load: () => void;
};

export function Recaptcha({
  siteKey,
  theme,
  handleRef,
  onChange,
}: {
  siteKey: string;
  theme: "dark" | "light";
  handleRef: React.RefObject<CaptchaHandle | null>;
  /** The box came, could not load, was ticked, or was unticked again (expired). */
  onChange?: (state: CaptchaState, ticked: boolean) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const changeRef = useRef(onChange);

  useEffect(() => {
    changeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || !siteKey) return;
    let g: Grecaptcha | null = null;
    let id: number | null = null;
    let state: CaptchaState = "loading";
    let timer: number | undefined;
    const change = (next: CaptchaState, ticked = false) => {
      state = next;
      setFailed(next === "failed");
      changeRef.current?.(next, ticked);
    };
    let started = false;

    handleRef.current = {
      getToken: () => (g && id !== null ? g.getResponse(id) || null : null),
      state: () => state,
      reset: () => {
        if (g && id !== null) g.reset(id);
        change(state);
      },
      load: () => mount(),
    };

    const mount = () => {
      if (started) return;
      started = true;
      timer = window.setTimeout(() => change("failed"), LOAD_MS);
      loadRecaptcha()
        .then((api) => {
          g = api;
          id = api.render(el, {
            sitekey: siteKey,
            theme,
            size: el.clientWidth < 304 ? "compact" : "normal",
            callback: () => change("ready", true),
            "expired-callback": () => change("ready"),
            "error-callback": () => change("failed"),
          });
          change("ready");
        })
        .catch(() => change("failed"))
        .finally(() => window.clearTimeout(timer));
    };

    // Both must be true before the widget loads: the form is near the
    // screen and the visitor has interacted with the page.
    let near = false;
    let interacted = false;
    const maybeMount = () => {
      if (near && interacted) mount();
    };
    const onInteract = () => {
      for (const e of INTERACTIONS) window.removeEventListener(e, onInteract, { capture: true });
      interacted = true;
      maybeMount();
    };
    for (const e of INTERACTIONS) window.addEventListener(e, onInteract, { passive: true, capture: true });

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          near = true;
          maybeMount();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      for (const e of INTERACTIONS) window.removeEventListener(e, onInteract, { capture: true });
      handleRef.current = null;
    };
  }, [siteKey, theme, handleRef]);

  if (!siteKey) return null;
  return (
    <div className="mt-6">
      <div ref={boxRef} className="min-h-[78px] w-full" />
      {failed ? <p className="mt-2 text-small text-meta">The security check could not load. You can still send the form.</p> : null}
    </div>
  );
}
