import { DEMO_USER_ID } from "@/server/db/seed";

export interface SessionUser {
  id: string;
  firstName: string;
  /** Verified mobile number, used as the contact on requests the user posts. */
  phone: string;
}

/**
 * Returns the signed-in user. Until Auth.js and phone verification are connected the
 * prototype runs as one demo person ("Rafi"), so dashboard and "my requests" have someone to show.
 */
export async function getCurrentUser(): Promise<SessionUser> {
  return { id: DEMO_USER_ID, firstName: "Rafi", phone: "01712345678" };
}
