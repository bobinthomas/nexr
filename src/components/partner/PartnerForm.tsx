"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ENQUIRY_TYPES } from "@/content/site";
import { PARTNER } from "@/content/pages/partner";
import { normalisePartner, validatePartner, type PartnerErrors, type PartnerPayload } from "@/lib/partner-validation";
import Turnstile from "./Turnstile";

type Field = Exclude<keyof PartnerPayload, "website" | "turnstileToken">;
/** Spam trap. A neutral name that browser autofill has no reason to fill. */
const TRAP_NAME = "nexr_check";

const ORDER: Field[] = ["fullName", "organisation", "role", "email", "phone", "enquiryType", "message"];
const EMPTY: Record<Field, string> = { fullName: "", organisation: "", role: "", email: "", phone: "", enquiryType: "", message: "" };

const control =
  "type-body w-full rounded-control border border-nexr-hairline bg-nexr-panel px-4 text-nexr-text placeholder:text-nexr-muted transition-colors focus:border-nexr-accent-bright focus:outline-none aria-[invalid=true]:border-nexr-danger";

export default function PartnerForm() {
  const f = PARTNER.form;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<PartnerErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const sending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const onToken = useCallback((t: string) => setToken(t), []);

  // Move focus to the confirmation once React has rendered it.
  useEffect(() => {
    if (status === "success") statusRef.current?.focus();
  }, [status]);

  const set = (k: Field) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const focusFirstError = (errs: PartnerErrors) => {
    const first = ORDER.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const website = (e.currentTarget.elements.namedItem(TRAP_NAME) as HTMLInputElement | null)?.value ?? "";
    const payload = normalisePartner({ ...values, website, turnstileToken: token });
    const errs = validatePartner(payload);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirstError(errs);
      return;
    }

    sending.current = true;
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/partner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: PartnerErrors };
      if (res.ok && data.ok) {
        setValues(EMPTY);
        setStatus("success");
      } else {
        if (data.fields) {
          setErrors(data.fields);
          focusFirstError(data.fields);
        }
        setServerError(data.error || f.networkError);
        setStatus("error");
      }
    } catch {
      setServerError(f.networkError);
      setStatus("error");
    } finally {
      sending.current = false;
      setResetKey((k) => k + 1);
    }
  }

  const field = (k: Field, input: React.ReactNode, hint?: string) => (
    <div className={k === "message" ? "sm:col-span-2" : ""}>
      <label htmlFor={`partner-${k}`} className="type-small block text-nexr-text-2">
        {f.labels[k]}
      </label>
      <div className="mt-2">{input}</div>
      {errors[k] ? (
        <p id={`partner-${k}-error`} className="type-small mt-2 text-nexr-danger">
          {errors[k]}
        </p>
      ) : null}
      {hint ? (
        <p id={`partner-${k}-hint`} className="type-small mt-2 text-nexr-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );

  const aria = (k: Field, hint = false) => ({
    id: `partner-${k}`,
    name: k,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": [errors[k] ? `partner-${k}-error` : "", hint ? `partner-${k}-hint` : ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    // method/action matter only before hydration or without JavaScript: a POST keeps personal details out of the URL.
    <form ref={formRef} onSubmit={onSubmit} method="post" action="/api/partner" noValidate className="grid gap-6 sm:grid-cols-2">
      {field("fullName", <input {...aria("fullName")} autoComplete="name" value={values.fullName} onChange={set("fullName")} className={`${control} h-12`} />)}
      {field("organisation", <input {...aria("organisation")} autoComplete="organization" value={values.organisation} onChange={set("organisation")} className={`${control} h-12`} />)}
      {field("role", <input {...aria("role")} autoComplete="organization-title" value={values.role} onChange={set("role")} className={`${control} h-12`} />)}
      {field("email", <input {...aria("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} className={`${control} h-12`} />)}
      {field("phone", <input {...aria("phone", true)} type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={`${control} h-12`} />, f.phoneHint)}
      {field(
        "enquiryType",
        <select {...aria("enquiryType")} value={values.enquiryType} onChange={set("enquiryType")} className={`${control} h-12`}>
          <option value="">{f.enquiryPlaceholder}</option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      )}
      {field("message", <textarea {...aria("message")} rows={7} value={values.message} onChange={set("message")} className={`${control} py-3`} />)}

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" data-trap className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="partner-check">Leave this empty</label>
        <input id="partner-check" name={TRAP_NAME} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <Turnstile siteKey={siteKey} onToken={onToken} resetKey={resetKey} />
      </div>

      <p className="type-small border-l border-nexr-accent-bright pl-4 text-nexr-text sm:col-span-2">{f.note}</p>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="type-small inline-flex items-center gap-2 rounded-full bg-nexr-accent-bright px-8 py-4 font-semibold text-nexr-ink transition-transform duration-300 ease-nexr hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {status === "sending" ? f.sending : f.submit}
            <span aria-hidden="true">→</span>
          </button>
        </div>
        {status === "success" ? (
          <p ref={statusRef} role="status" tabIndex={-1} className="type-body text-nexr-text focus:outline-none">
            {f.success}
          </p>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="type-body text-nexr-danger">
            {serverError}
          </p>
        ) : null}
      </div>
    </form>
  );
}
