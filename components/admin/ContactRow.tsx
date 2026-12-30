"use client";

import { useTransition } from "react";
import { Mail, Users, Calendar } from "lucide-react";
import { setContactStatus, deleteContact } from "@/app/actions/contact";

type Msg = {
  id: string;
  name: string;
  email: string;
  trekName: string | null;
  preferredMonth: string | null;
  groupSize: number;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  date: string;
};

const statusStyle: Record<string, string> = {
  NEW: "bg-saffron/15 text-saffron ring-saffron/25",
  READ: "bg-[#c5621a]/10 text-[#c5621a] ring-[#c5621a]/25",
  REPLIED: "bg-alpine/10 text-alpine ring-alpine/25",
  ARCHIVED: "bg-ink/5 text-muted ring-line",
};
const statusLabel: Record<string, string> = {
  NEW: "New",
  READ: "Read",
  REPLIED: "Replied",
  ARCHIVED: "Archived",
};

export default function ContactRow({ msg }: { msg: Msg }) {
  const [pending, start] = useTransition();
  const status = (s: Msg["status"]) => start(() => void setContactStatus(msg.id, s));
  const remove = () => {
    if (confirm("Delete this enquiry permanently?")) start(() => void deleteContact(msg.id));
  };

  const facts: [React.ComponentType<{ className?: string }>, string][] = [
    [Mail, msg.email],
    [Calendar, msg.preferredMonth || "Flexible"],
    [Users, `${msg.groupSize} ${msg.groupSize === 1 ? "person" : "people"}`],
  ];

  return (
    <div className="rounded-2xl border border-line bg-cream p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="display text-lg text-ink">{msg.name}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] ring-1 ${statusStyle[msg.status]}`}>
              {statusLabel[msg.status]}
            </span>
          </div>
          <p className="text-[0.72rem] text-muted">
            {msg.trekName ? <span className="font-semibold text-ink-soft">{msg.trekName}</span> : "No trek specified"} · {msg.date}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
        {facts.map(([Icon, v], i) => (
          <span key={i} className="inline-flex items-center gap-1.5">
            <Icon className="h-4 w-4 text-muted" /> {v}
          </span>
        ))}
      </div>

      {msg.message && (
        <p className="mt-4 rounded-xl border border-line bg-cream-deep p-4 text-sm leading-relaxed whitespace-pre-line text-ink-soft">{msg.message}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
        {msg.status === "NEW" && (
          <button onClick={() => status("READ")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
            Mark read
          </button>
        )}
        {msg.status !== "REPLIED" && (
          <button onClick={() => status("REPLIED")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
            Mark replied
          </button>
        )}
        {msg.status !== "ARCHIVED" && (
          <button onClick={() => status("ARCHIVED")} disabled={pending} className="rounded-full border border-line px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-soft hover:border-ink hover:text-ink disabled:opacity-60">
            Archive
          </button>
        )}
        <a href={`mailto:${msg.email}`} className="rounded-full bg-ink px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-cream hover:bg-coral hover:text-ink">
          Reply by email
        </a>
        <button onClick={remove} disabled={pending} className="rounded-full border border-danger/30 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-danger hover:bg-danger/5 disabled:opacity-60">
          Delete
        </button>
      </div>
    </div>
  );
}
