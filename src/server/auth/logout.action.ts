"use server";

import { redirect } from "next/navigation";
import { clearDonorSession } from "./donor-auth";

export async function logout() {
  await clearDonorSession();
  redirect("/");
}
