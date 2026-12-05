/**
 * Partner With Us validation, shared by the browser form and /api/partner
 * so both apply the same rules.
 */
import { ENQUIRY_TYPES, type EnquiryType } from "@/content/site";

export type PartnerPayload = {
  fullName: string;
  organisation: string;
  role: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType | "";
  message: string;
  /** Honeypot: must stay empty. */
  website?: string;
  /** Cloudflare Turnstile token (only when Turnstile is configured). */
  turnstileToken?: string;
};

export type PartnerErrors = Partial<Record<keyof PartnerPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** International format: leading +, then 7 to 15 digits (spaces, dashes, brackets allowed). */
const PHONE_RE = /^\+[\d\s()-]{7,20}$/;
export const MIN_MESSAGE = 20;

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEnquiryType = (v: string): v is EnquiryType => ENQUIRY_TYPES.some((t) => t.value === v);

export function normalisePartner(input: unknown): PartnerPayload {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const enquiryType = str(o.enquiryType, 40);
  return {
    fullName: str(o.fullName, 120),
    organisation: str(o.organisation, 200),
    role: str(o.role, 120),
    email: str(o.email, 200).toLowerCase(),
    phone: str(o.phone, 30),
    enquiryType: isEnquiryType(enquiryType) ? enquiryType : "",
    message: str(o.message, 5000),
    website: str(o.website, 200),
    turnstileToken: str(o.turnstileToken, 4096),
  };
}

export function validatePartner(p: PartnerPayload): PartnerErrors {
  const e: PartnerErrors = {};
  if (!p.fullName) e.fullName = "Please enter your full name.";
  if (!p.organisation) e.organisation = "Please enter your organisation.";
  if (!p.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(p.email)) e.email = "Please enter a valid email address.";
  if (p.phone && !PHONE_RE.test(p.phone)) e.phone = "Please enter the number in international format, starting with +.";
  if (!p.enquiryType) e.enquiryType = "Please choose what your enquiry is about.";
  if (!p.message) e.message = "Please tell us about your requirement.";
  else if (p.message.length < MIN_MESSAGE) e.message = `Please write at least ${MIN_MESSAGE} characters.`;
  return e;
}
