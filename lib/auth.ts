import { redirect } from "next/navigation";
import { auth } from "@/auth";

/**
 * Data-access-layer auth helpers. Use these close to the data — in Server
 * Components, Server Actions and Route Handlers — not just in the proxy.
 */

/** Current session, or null. */
export async function getSession() {
  return auth();
}

/** Require an ADMIN; send everyone else to the admin login. Returns the user. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/admin/login");
  return session.user;
}
