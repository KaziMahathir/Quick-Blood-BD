export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: readonly Faq[] = [
  { question: "Do I need an account to search?", answer: "No. Anyone can search and call a donor. You only sign in to post or manage a request." },
  { question: "Why do I only see some donors?", answer: "We hide donors who gave blood in the last 4 months, so everyone you see can give today." },
  {
    question: "What are compatible groups?",
    answer: "Some patients can receive more than one group. B- patients can take B- or O-, for example. We add these to your search automatically.",
  },
  { question: "How does the private call work?", answer: "We connect you through a Quick Blood number. Neither side sees the other's real number." },
  {
    question: "How is a donor verified?",
    answer: "Verified donors confirmed their phone and have at least one donation recorded by a partner blood bank.",
  },
  { question: "Is Quick Blood free?", answer: "Yes, for everyone. Donors never charge for blood." },
];

export const FRAUD_RULES: readonly string[] = [
  "Never send bKash, Nagad or Rocket money before the donor arrives.",
  "Call only through the private line, so calls are logged.",
  "Meet at the hospital's blood bank, nowhere else.",
  "Never buy blood from paid donors. It may be unscreened.",
];
