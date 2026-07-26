import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createJourneyPackage } from "@/app/actions/admin";
import JourneyForm from "@/components/admin/JourneyForm";

export default async function NewJourneyPage() {
  await requireAdmin();

  return (
    <div className="max-w-5xl">
      <Link href="/admin/journeys" className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
        ← All packages
      </Link>
      <h1 className="display mt-3 text-3xl text-ink sm:text-4xl">New package</h1>
      <p className="mt-2 text-ink-soft">Will publish immediately once you check the Published box.</p>
      <div className="mt-8">
        <JourneyForm
          action={createJourneyPackage}
          submitLabel="Create package"
          initial={{ published: true, country: "Bhutan" }}
        />
      </div>
    </div>
  );
}
