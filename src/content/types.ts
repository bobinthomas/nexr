/** A fact the client still has to supply. Rendered visibly on the preview. */
export type Placeholder = { placeholder: true; label: string };
export type Text = string | Placeholder;

export const ph = (label: string): Placeholder => ({ placeholder: true, label });

export const isPlaceholder = (v: unknown): v is Placeholder =>
  typeof v === "object" && v !== null && (v as Placeholder).placeholder === true;

export type Cta = { label: string; href: string };
export type Item = { number?: string; title: string; body: string };

export type DomainSlug = "weapon-mounted-eo" | "night-vision" | "laser-systems" | "surveillance" | "airborne-payloads";

export type Figure = { value: number; suffix?: string; display: string; label: string; body: string };
