"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

/** Session-aware auth block for the mobile slide-down menu (dark panel). */
export default function MobileAuth({ onNavigate }: { onNavigate: () => void }) {
  const { data: session, status } = useSession();
  const link =
    "py-1 text-sm font-semibold text-cream/70 transition-colors hover:text-coral-bright";

  if (status === "authenticated" && session?.user) {
    const isAdmin = session.user.role === "ADMIN";
    return (
      <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-cream/45">
          {session.user.name || session.user.email}
        </p>
        <Link href="/account" onClick={onNavigate} className={link}>My account</Link>
        <Link href="/account/bookings" onClick={onNavigate} className={link}>My bookings</Link>
        {isAdmin && (
          <Link href="/admin" onClick={onNavigate} className="py-1 text-sm font-semibold text-coral-bright">
            Admin panel
          </Link>
        )}
        <button
          onClick={() => {
            onNavigate();
            signOut({ callbackUrl: "/" });
          }}
          className="mt-1 w-fit rounded-full border border-white/20 px-6 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-cream"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      onClick={onNavigate}
      className="mt-4 w-fit rounded-full bg-coral px-6 py-3 text-[0.8rem] font-extrabold uppercase tracking-[0.14em] text-white"
    >
      Login
    </Link>
  );
}
