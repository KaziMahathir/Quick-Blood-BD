import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { isDemoDonorRegistrationEnabled } from "./donor-auth";

const derive = promisify(scrypt);
type Account = { id: string; name: string; salt: Buffer; hash: Buffer };
const state = globalThis as typeof globalThis & { demoAccounts?: Map<string, Account> };

// Follow the same development-only lifetime as the in-memory donor repository.
export async function createDemoAccount(email: string, password: string, name: string, create: () => Promise<string>) {
  if (!isDemoDonorRegistrationEnabled()) throw new Error("Demo mode disabled");
  const accounts = state.demoAccounts ??= new Map<string, Account>();
  const key = email.trim().toLowerCase();
  const salt = randomBytes(16);
  const hash = await derive(password, salt, 64) as Buffer;
  if (accounts.has(key)) return null;
  const account = { id: "", name, salt, hash };
  accounts.set(key, account);
  try {
    account.id = await create();
    return account.id;
  } catch (error) {
    accounts.delete(key);
    throw error;
  }
}

export async function verifyDemoAccount(email: string, password: string) {
  if (!isDemoDonorRegistrationEnabled()) return null;
  const account = state.demoAccounts?.get(email.trim().toLowerCase());
  const hash = await derive(password, account?.salt ?? randomBytes(16), 64) as Buffer;
  if (!account?.id || !timingSafeEqual(account.hash, hash)) return null;
  return { id: account.id, name: account.name };
}
