import { z } from "zod";

export const CONTACT_TOPICS = ["Report a scam", "Partner with us", "Host a campaign", "Something else"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  contact: z.string().trim().min(5, "Enter a phone number or email so we can reply.").max(120),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
