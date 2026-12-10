"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, CircleAlert, LoaderCircle, Phone } from "lucide-react";
import { TTR_FORM_ENDPOINT, TTR_SITE_KEY } from "@/lib/ttr-os";
import { MIN_FILL_MS } from "@/lib/lead-options";

/*
 * The dentist Growth offer form (/dentists/pay-for-results). It goes to TTR OS
 * only, through the same public endpoint and site key the TTR OS tracker uses
 * for every other form on the site (k, p, r, u and one f_<name> per field).
 * It does not go to /api/lead, so no GoHighLevel workflow runs on it: the only
 * automatic message is TTR OS's fixed acknowledgement.
 *
 * The form carries data-ttr-skip so the tracker does not send it a second time.
 * f_form_name=growth marks it as a Growth lead. Field names that the contact
 * form also has (name, email, phone, business, website) are the same, so TTR OS
 * reads them the same way.
 */

type Field = "business" | "website" | "town" | "services" | "name" | "email" | "phone";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const validators: Record<Field, (v: string) => string | undefined> = {
  business: (v) => (v.trim().length < 2 ? "Please enter your practice name." : undefined),
  website: (v) => (v.length > 300 ? "Please shorten the website address." : undefined),
  town: (v) => (v.trim().length < 2 ? "Please enter your town and state." : undefined),
  services: (v) => (v.trim().length < 2 ? "Please list your main services." : undefined),
  name: (v) => (v.trim().length < 2 ? "Please enter your name." : undefined),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : "Please enter a valid email address."),
  phone: (v) => (v.replace(/\D/g, "").length < 10 ? "Please enter a phone number with area code." : undefined),
};

const order: Field[] = ["business", "website", "town", "services", "name", "email", "phone"];
const empty: Values = { business: "", website: "", town: "", services: "", name: "", email: "", phone: "" };

/** Field names sent to TTR OS (as f_<name>). */
const wireName: Record<Field, string> = {
  business: "business",
  website: "website",
  town: "town_state",
  services: "main_services",
  name: "name",
  email: "email",
  phone: "phone",
};

export const GROWTH_THANKS =
  "Thanks. We'll check where you stand from your town and get back to you within one business day with your audit and whether you qualify.";

function storedVisit() {
  // The tracker keeps the first referrer and landing page of the visit in sessionStorage.
  try {
    return { r: sessionStorage.getItem("ttr_r") ?? "", u: sessionStorage.getItem("ttr_u") ?? "" };
  } catch {
    return { r: "", u: "" };
  }
}

export function GrowthForm({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef<number>(0);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const setField = (f: Field, v: string) => {
    setValues((s) => ({ ...s, [f]: v }));
    if (touched[f]) setErrors((e) => ({ ...e, [f]: validators[f](v) }));
  };
  const blur = (f: Field) => {
    setTouched((t) => ({ ...t, [f]: true }));
    setErrors((e) => ({ ...e, [f]: validators[f](values[f]) }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const next: Errors = {};
    for (const f of order) {
      const msg = validators[f](values[f]);
      if (msg) next[f] = msg;
    }
    setErrors(next);
    setTouched(Object.fromEntries(order.map((f) => [f, true])));
    const bad = order.filter((f) => next[f]);
    if (bad.length) {
      setSummary(`Please fix ${bad.length === 1 ? "1 field" : `${bad.length} fields`} below.`);
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${uid}-${bad[0]}`)}`)?.focus();
      return;
    }
    setSummary("");

    // Spam: a filled hidden field and a send faster than a person can type both
    // point to a bot. Show the thank-you and send nothing.
    const honeypot = (formRef.current?.elements.namedItem("hp_ttr") as HTMLInputElement | null)?.value ?? "";
    if (honeypot && Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus("success");
      return;
    }

    if (!TTR_SITE_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const visit = storedVisit();
    const body = new URLSearchParams({
      k: TTR_SITE_KEY,
      p: window.location.pathname,
      r: visit.r || document.referrer || "",
      u: visit.u || window.location.href,
      f_form_name: "growth",
      f_service: "Growth offer (dentists, pay for results)",
    });
    for (const f of order) body.set(`f_${wireName[f]}`, values[f].trim().slice(0, 2000));
    if (honeypot) body.set("f_hp_ttr", honeypot.slice(0, 200));

    try {
      // The endpoint answers without CORS headers (like the tracker, no-cors),
      // so the reply cannot be read. A network failure still rejects, and then
      // the visitor is told to try again or call.
      await fetch(TTR_FORM_ENDPOINT, { method: "POST", body, mode: "no-cors", keepalive: true });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex min-h-[360px] flex-col items-center justify-center text-center">
        <span className="success-pop flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-white shadow-[0_0_50px_-6px_rgb(166_107_255/0.9)]">
          <Check className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
        </span>
        <p className="mt-6 max-w-md font-display text-h3 font-semibold text-hi">{GROWTH_THANKS}</p>
      </div>
    );
  }

  const inputCls = (f: Field) =>
    `block w-full min-h-12 rounded-xl border px-4 py-2.5 text-base outline-none transition-[border-color,box-shadow,background-color] duration-150 border-line-strong bg-ink-950/60 text-hi placeholder:text-meta focus:border-violet-300 focus:bg-ink-950/80 focus:shadow-[0_0_0_4px_rgb(166_107_255/0.18)] ${
      errors[f] ? "border-[#ff8fa8]/70" : ""
    }`;

  const field = (f: Field, labelText: string, input: Omit<React.ComponentProps<"input">, "id" | "name">, opts: { optional?: boolean; wide?: boolean } = {}) => (
    <div className={opts.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`${uid}-${f}`} className="mb-2 block text-small font-medium text-hi">
        {labelText}
        {opts.optional ? <span className="ml-1 font-normal text-meta">(optional)</span> : null}
      </label>
      <input
        {...input}
        id={`${uid}-${f}`}
        name={wireName[f]}
        value={values[f]}
        onChange={(e) => setField(f, e.target.value)}
        onBlur={() => blur(f)}
        aria-invalid={errors[f] ? true : undefined}
        aria-describedby={errors[f] ? `${uid}-${f}-err` : undefined}
        className={inputCls(f)}
      />
      {errors[f] ? (
        <p id={`${uid}-${f}-err`} className="mt-2 flex items-center gap-1.5 text-small text-[#ffb4c4]">
          <CircleAlert className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {errors[f]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate data-ttr-skip aria-describedby={`${uid}-summary`}>
      <p id={`${uid}-summary`} role="alert" aria-live="assertive" className={summary ? "mb-5 text-small font-medium text-[#ffb4c4]" : "sr-only"}>
        {summary}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {field("business", "Practice name", { type: "text", autoComplete: "organization" })}
        {field("website", "Website", { type: "text", inputMode: "url", autoComplete: "url", placeholder: "yourpractice.com" }, { optional: true })}
        {field("town", "Town and state", { type: "text", autoComplete: "address-level2", placeholder: "Santa Clarita, CA" })}
        {field("services", "Main services", { type: "text", placeholder: "Implants, Invisalign, cleanings" })}
        {field("name", "Your name", { type: "text", autoComplete: "name" })}
        {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email" })}
        {field("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel" }, { wide: true })}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-hp_ttr`}>Leave this field empty</label>
        <input id={`${uid}-hp_ttr`} name="hp_ttr" type="text" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-5 text-small text-[#ffb4c4]">
          Something went wrong sending your request. Please try again, or call us at{" "}
          <a href={phoneHref} data-track="click_to_call" className="font-medium underline">
            {phone}
          </a>
          .
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group/btn inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[image:var(--grad-brand)] px-7 font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_10px_30px_-12px_rgb(138_47_208/0.8)] transition-shadow duration-300 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_0_0_1px_rgb(196_155_255/0.45),0_14px_44px_-8px_rgb(166_107_255/0.9)] disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              See if you qualify
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>
        <a href={phoneHref} data-track="click_to_call" className="inline-flex min-h-11 items-center gap-2 text-small text-meta hover:underline">
          <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Prefer to talk? {phone}
        </a>
      </div>
      <p className="mt-5 text-micro text-meta">
        A real person reads every request. By sending this form you agree we may contact you by phone or email about it. See our{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-medium text-hi underline underline-offset-2">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
