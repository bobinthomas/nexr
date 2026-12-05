import { HOME } from "../home";

export const PARTNER = {
  meta: {
    title: "Partner With Us",
    description: "Have a product, a platform or a manufacturing requirement? Tell NEXR Optronics about your programme.",
  },
  hero: { eyebrow: "Partner with us", title: HOME.finalCta.headline, intro: HOME.finalCta.body },
  form: {
    heading: "Tell us about your requirement",
    labels: {
      fullName: "Full name",
      organisation: "Organisation",
      role: "Role (optional)",
      email: "Email",
      phone: "Phone (optional)",
      enquiryType: "Enquiry type",
      message: "Message",
    },
    phoneHint: "International format, for example +91 …",
    enquiryPlaceholder: "Choose one",
    note: "Please do not send drawings, specifications or controlled documents through this form.",
    submit: "Send enquiry",
    sending: "Sending…",
    success: "Thank you. Your enquiry has been sent and we will reply by email.",
    networkError: "We could not send your enquiry. Please check your connection and try again.",
  },
  contact: { heading: "Contact" },
} as const;
