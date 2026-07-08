"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Mail, Phone, Users, Calendar, Wallet } from "lucide-react";
import { setRequestStatus, deleteRequest, convertRequestToBooking } from "@/app/actions/request";

type Req = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  preferredDate: string | null;
  groupSize: number;
  budgetUSD: number | null;
  message: string;
  status: "NEW" | "IN_PROGRESS" | "CONVERTED" | "CLOSED";
  trekName: string | null;
  bookingId: string | null;
  date: string;
};

const statusStyle: Record<string, string> = {
  NEW: "bg-saffron/15 text-saffron ring-saffron/25",
  IN_PROGRESS: "bg-[#c5621a]/10 text-[#c5621a] ring-[#c5621a]/25",
  CONVERTED: "bg-alpine/10 text-alpine ring-alpine/25",
  CLOSED: "bg-ink/5 text-muted ring-line",
};
const statusLabel: Record<string, string> = {
  NEW: "New",
  IN_PROGRESS: "In progress",
  CONVERTED: "Converted",
  CLOSED: "Closed",
};

export default function RequestRow({ req }: { req: Req }) {
  const [pending, start] = useTransition();
  const [err, setErr] = useState("");

  const status = (s: Req["status"]) => start(() => void setRequestStatus(req.id, s));
  const remove = () => {
    if (confirm("Delete this request permanently?")) start(() => void deleteRequest(req.id));
  };
  const convert = () =>
    start(async () => {
      setErr("");
      const res = await convertRequestToBooking(req.id);
      if (!res.ok) setErr(res.error ?? "Could not convert.");
    });

  const facts: [React.ComponentType<{ className?: string }>, string][] = [
    [Mail, req.email],
    [Phone, req.phone || "—"],
    [Calendar, req.preferredDate || "Flexible"],
    [Users, `${req.groupSize} ${req.groupSize === 1 ? "person" : "people"}`],
    [Wallet, req.budgetUSD ? `$${req.budgetUSD.toLocaleString("en-US")}/pp` : "—"],
  ];

  return (
    <div className="rounded-2xl border border-line bg-cream p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="display text-lg text-ink">{req.name}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ring-1 ${statusStyle[req.status]}`}>
              {statusLabel[req.status]}
            </span>
          </div>
          <p className="text-[0.72rem] text-muted">
            {req.trekName ? <span className="font-semibold text-ink-soft">{req.trekName}</span> : "No trek specified"} · {req.date}
          </p>
        </div>
        {req.bookingId && (
          <Link href="/admin/bookings" className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#c5621a] hover:underline">
            View booking →
          </Link>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
        {facts.map(([Icon, v], i) => (
          <span key={i} className="inline-flex items-center gap-1.5">
            <Icon className="h-4 w-4 text-muted" /> {v}
          </span>
        ))}
      </div>

      <p className="mt-4 rounded-xl border border-line bg-cream-deep p-4 text-sm leading-relaxed text-ink-soft">{req.message}</p>

      {err && <p className="mt-3 text-sm text-danger">{err}</p>}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
        {req.status !== "CONVERTED" && (
          <button onClick={convert} disabled={pending} className="rounded-full bg-alpine px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white hover:opacity-90 disabled:opacity-60">
            Convert to booking
          </button>
        )}
        {req.status !== "IN_PROGRESS" && req.status !== "CONVERTED" && (
          <button onClick={() => status("IN_PROGRESS")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
            Mark in progress
          </button>
        )}
        {req.status !== "CLOSED" && (
          <button onClick={() => status("CLOSED")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
            Close
          </button>
        )}
        <a href={`mailto:${req.email}`} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink">
          Reply by email
        </a>
        <button onClick={remove} disabled={pending} className="rounded-full border border-danger/30 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-danger hover:bg-danger/5 disabled:opacity-60">
          Delete
        </button>
      </div>
    </div>
  );
}
