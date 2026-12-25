import { buildSeed } from "./seed";

export interface ContactMessage {
  id: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: Date;
}

type Store = ReturnType<typeof buildSeed> & { hiddenPhones?: Set<string>; contactMessages: ContactMessage[]; version: number };

/** Bump when the seed's shape changes, so a running dev server rebuilds its store instead of serving stale data. */
const STORE_VERSION = 3;

const globalForStore = globalThis as unknown as { __quickBloodStore?: Store };

/**
 * Development data store. It lives in server memory (kept across hot reloads) and
 * resets when the server restarts. Only repositories in src/server/repositories may
 * import it — swap those for database queries and nothing else needs to change.
 */
export function getStore(): Store {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Supabase is required in production. In-memory storage is disabled.");
  }
  if (globalForStore.__quickBloodStore?.version === 2) {
    const store = globalForStore.__quickBloodStore;
    const demoRequest = store.requests.find((request) => request.id === "req-o4p9");
    if (demoRequest?.status === "open") {
      demoRequest.neededBy = new Date(Date.now() + 24 * 60 * 60 * 1000);
    }
    store.version = STORE_VERSION;
  }
  if (globalForStore.__quickBloodStore?.version !== STORE_VERSION) {
    globalForStore.__quickBloodStore = { ...buildSeed(), contactMessages: [], version: STORE_VERSION };
  }
  return globalForStore.__quickBloodStore;
}
