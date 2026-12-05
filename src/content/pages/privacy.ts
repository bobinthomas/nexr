import { CONTACT } from "../site";
import { ph, type Text } from "../types";

export const PRIVACY = {
  title: "Privacy notice",
  description: "How NEXR Optronics handles the information you send through this website.",
  draftNote: "Draft for client legal review.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "When you send an enquiry through the Partner With Us form, we receive your name, organisation, role, email address, phone number if you give one, the type of enquiry and your message.",
        "We do not use cookies for tracking. Our website analytics count visits without cookies and without identifying you.",
      ] as Text[],
    },
    {
      heading: "Why we collect it",
      body: ["We use your details only to reply to your enquiry and to discuss a possible programme or partnership with you."] as Text[],
    },
    {
      heading: "How long we keep it",
      body: [ph("Retention period")] as Text[],
    },
    {
      heading: "Your requests",
      body: ["To see, correct or delete the information we hold about you, contact us at:", CONTACT.email] as Text[],
    },
  ],
};
