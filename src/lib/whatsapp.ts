/**
 * The business WhatsApp number and the ONLY pre-filled messages the website uses.
 *
 * The Sandesh Chat chatbot starts only when a customer's first message matches
 * one of its trigger phrases EXACTLY. Every "chat on WhatsApp" link on the site
 * must therefore use one of these texts, character for character. If you
 * change a text or add one, add it as a chatbot trigger in Sandesh Chat before
 * the change goes live, or those chats won't start the bot.
 *
 * Keep them plain ASCII: no apostrophes, curly quotes or emoji. Phone keyboards
 * swap those for look-alike characters when the trigger is typed into Sandesh,
 * and then the match fails.
 */
export const WHATSAPP_NUMBER = "919815358832";

export const WHATSAPP_TEXTS = {
  /** Gulf job and visa pages, and the "Gulf jobs" choice. */
  gulf: "Hi, I am interested in Gulf jobs",
  /** Europe job and visa pages, and the "Europe jobs" choice. */
  europe: "Hi, I am interested in Europe jobs",
  /** Everywhere else a visitor is mainly looking for a job abroad. */
  general: "Hi, I am interested in overseas jobs",
  /** Service pages, FAQ, office visits, and the "Other question" choice. */
  question: "Hi, I have a question",
} as const;

export type WhatsAppTopic = keyof typeof WHATSAPP_TEXTS;

/** wa.me link to the business number with one of the fixed messages. */
export function waLink(topic: WhatsAppTopic = "general"): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXTS[topic])}`;
}

/** The choices offered in the WhatsApp button's popup and the lead popup. */
export const WHATSAPP_CHOICES: { topic: WhatsAppTopic; label: string; hint: string }[] = [
  { topic: "gulf", label: "Gulf jobs", hint: "UAE, Saudi, Qatar, Kuwait, Bahrain" },
  { topic: "europe", label: "Europe jobs", hint: "Poland, Romania, Croatia" },
  { topic: "question", label: "Other question", hint: "Visa, documents, office visit" },
];

const EUROPE = ["europe", "poland", "romania", "croatia", "schengen", "hungary", "malta", "czech", "italy", "portugal", "germany", "serbia", "slovakia", "slovenia", "lithuania", "latvia", "bulgaria"];

/** Gulf or Europe message for a destination country (e.g. from the salary calculator). */
export function topicForCountry(country?: string | null): WhatsAppTopic {
  if (!country) return "general";
  const lower = country.toLowerCase();
  return EUROPE.some((c) => lower.includes(c)) ? "europe" : "gulf";
}
