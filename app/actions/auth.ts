"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { credentialsSchema } from "@/lib/validation";

export type AuthState =
  | {
      errors?: { email?: string[]; password?: string[] };
      message?: string;
      // echoed back so the form re-populates after a failed submit
      values?: { email?: string };
    }
  | undefined;

/** Sign in at /admin/login. Only ADMINs have access. */
export async function authenticateAdmin(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "");
  const values = { email };

  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors, values };
  }

  // Pre-check the role so non-admins get a clear message and never get a session.
  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: { role: true, passwordHash: true },
  });
  if (!user?.passwordHash) {
    return { message: "Invalid email or password.", values };
  }
  if (user.role !== "ADMIN") {
    return { message: "This account doesn't have admin access.", values };
  }

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/admin" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { message: "Invalid email or password.", values };
    }
    throw error;
  }
  return undefined;
}

/** Sign out and return to the home page. */
export async function logout() {
  await signOut({ redirectTo: "/" });
}
