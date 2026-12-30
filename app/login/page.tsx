import { redirect } from "next/navigation";

/** Customers no longer need an account; old links land somewhere useful. */
export default function Page() {
  redirect("/admin/login");
}
