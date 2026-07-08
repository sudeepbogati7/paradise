import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe base config. Contains NO database/bcrypt access so it can run in
 * the proxy (edge) runtime. The Credentials provider + Prisma adapter are added
 * in auth.ts, which runs in the Node runtime. Callbacks here shape the JWT and
 * session (incl. role) and gate route access optimistically.
 */
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  // Providers array is augmented in auth.ts. Google is edge-safe and lives here
  // so the proxy knows about it; Credentials is appended in auth.ts.
  providers: [],
  callbacks: {
    // Persist id + role onto the token at sign-in, and keep name/image fresh
    // when the client triggers a session update (e.g. after editing profile).
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        // `role` is present on our User model; cast since the default type omits it.
        token.role = (user as { role?: "USER" | "ADMIN" }).role ?? "USER";
      }
      // `update({ name, image })` from the client lands here as trigger "update";
      // the new values arrive on `session`. Merge them into the token (edge-safe,
      // no DB access) so the session reflects the change immediately.
      if (trigger === "update" && session) {
        const next = session as { name?: string | null; image?: string | null };
        if (typeof next.name !== "undefined") token.name = next.name;
        if (typeof next.image !== "undefined") token.picture = next.image;
      }
      return token;
    },
    // Expose id + role (and the refreshed name/image) on the session.
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as "USER" | "ADMIN") ?? "USER";
        if (typeof token.name !== "undefined") session.user.name = token.name ?? null;
        if (typeof token.picture !== "undefined") session.user.image = (token.picture as string | null) ?? null;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
