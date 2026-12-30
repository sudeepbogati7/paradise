import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

// Edge-safe Auth.js instance (base config only — no Prisma/bcrypt) for reading
// the session in the proxy. The full instance lives in auth.ts (Node runtime).
const { auth } = NextAuth(authConfig);

// Only admins have accounts. /account holds the admin's own profile + password.
const ADMIN_AREAS = ["/admin", "/account"];

/**
 * Optimistic route gating (reads JWT only — no DB). The real authorization
 * checks still happen in each page / server action via lib/auth.ts. Everything
 * else, including /book, is open to guests.
 */
export default auth((req) => {
  const { pathname } = req.nextUrl;

  // The admin login page is the one /admin route that must stay open.
  if (pathname === "/admin/login") return NextResponse.next();

  const gated = ADMIN_AREAS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (gated && req.auth?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/admin/login", req.nextUrl));
  }
  return NextResponse.next();
});

export const config = {
  // Run on page routes only — skip all API routes and static assets. API
  // handlers do their own auth (upload, stripe webhook needs the raw body).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|mp4|ico)$).*)"],
};
