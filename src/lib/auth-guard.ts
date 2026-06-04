// Tiny re-export so route files don't both import from auth.ts.
// (We keep auth.ts as the canonical source.)
export { getCurrentUser as getCurrentAuthedUser } from "@/lib/auth";
