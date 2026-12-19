/**
 * Contact page (served at /partner). Hero, "Connect With Us." details and the enquiry
 * options are the client's copy, word for word, from the Google Doc "neXr - Website Shreni",
 * Contact Us section. Email, phone and LinkedIn stay placeholders until supplied.
 */
import { CONTACT } from "../site";

export const PARTNER = {
  meta: {
    title: "Contact Us",
    description:
      "From specialised manufacturing to strategic technology partnerships, let's explore what we can achieve together. Contact neXr Optronics, Mahape, Navi Mumbai.",
  },
  hero: {
    eyebrow: "Contact Us",
    headline: "Let's Build What Comes Next.",
    lead: "Connect with neXr for electro-optics manufacturing, technology partnerships, product integration and business opportunities.",
  },
  connect: {
    headline: "Manufacturing & Business Enquiries",
    intro: "Have a requirement or collaboration opportunity? Our team is ready to connect.",
    facility: {
      label: "Visit Our Facility",
      lines: ["neXr Optronics", "Mahape, Navi Mumbai, India."],
      cta: { label: "Request a Facility Visit", href: "/infrastructure" },
    },
    email: { label: "Business Enquiries", value: CONTACT.email },
    phone: { label: "Telephone", value: CONTACT.phone },
    linkedin: { label: "Follow Us on LinkedIn", value: CONTACT.linkedin },
  },
  form: {
    heading: "Tell us about your requirement",
    labels: {
      fullName: "Full name",
      organisation: "Organisation",
      role: "Role (optional)",
      email: "Email",
      phone: "Phone (optional)",
      enquiryType: "Nature of enquiry",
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
} as const;
