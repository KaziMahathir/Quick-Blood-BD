import { cookies } from "next/headers";
import { getSignedInDonorId } from "./donor-auth";

// Guest requests belong to one browser, never to a shared demo account.
export async function getCurrentUser(createGuest = false) {
  const donorId = await getSignedInDonorId();
  if (donorId) return { id: donorId, phone: "" };
  const jar = await cookies();
  const existing = jar.get("qb-request-owner")?.value;
  const token = existing && /^[a-f0-9-]{36}$/.test(existing) ? existing : crypto.randomUUID();
  if (createGuest && token !== existing) {
    jar.set("qb-request-owner", token, {
      httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 2592000,
    });
  }
  return { id: "guest-" + token, phone: "" };
}
