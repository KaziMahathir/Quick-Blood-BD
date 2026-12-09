import { contactMessageRepository } from "@/server/repositories/contact-message.repository";
import type { ContactInput } from "../schemas/contact.schema";

/** Stores the message for the support team. Email/Slack forwarding comes with the backend. */
export async function submitContactMessage(input: ContactInput): Promise<void> {
  await contactMessageRepository.create(input);
}
