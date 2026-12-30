import { z } from "zod";

/** Login credentials. */
export const credentialsSchema = z.object({
  email: z.string().email({ message: "Enter a valid email." }).trim(),
  password: z.string().min(1, { message: "Enter your password." }),
});

/** Create-booking input (from the booking step). Guests book with contact details only. */
export const bookingSchema = z.object({
  slug: z.string().min(1),
  name: z.string().trim().min(2, { message: "Enter your full name." }).max(120),
  email: z.string().trim().email({ message: "Enter a valid email address." }),
  phone: z.string().trim().min(6, { message: "Enter a phone or WhatsApp number." }).max(40),
  country: z.string().trim().min(2, { message: "Enter your country." }).max(80),
  travellers: z.coerce.number().int().min(1).max(10),
  departureDate: z.string().min(1, { message: "Pick a departure date." }),
  note: z.string().max(500, { message: "Please keep the note under 500 characters." }).optional(),
});

/** Profile update. */
export const profileSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }).trim(),
  image: z.string().url({ message: "Enter a valid image URL." }).optional().or(z.literal("")),
});

/** Change password. */
export const passwordSchema = z
  .object({
    current: z.string().min(1, { message: "Enter your current password." }),
    next: z
      .string()
      .min(8, { message: "Password must be at least 8 characters." })
      .regex(/[a-zA-Z]/, { message: "Include at least one letter." })
      .regex(/[0-9]/, { message: "Include at least one number." }),
  });

/** Submit / edit a review. */
export const reviewSchema = z.object({
  expeditionId: z.string().min(1),
  rating: z.coerce.number().int().min(1, { message: "Pick a rating." }).max(5),
  title: z.string().max(120).optional().or(z.literal("")),
  body: z.string().min(10, { message: "Tell us a little more (10+ characters)." }).max(2000),
});

/** Private / custom trek request (tailor-made enquiry). */
export const privateRequestSchema = z.object({
  slug: z.string().optional().or(z.literal("")),
  name: z.string().min(2, { message: "Enter your name." }).trim(),
  email: z.string().email({ message: "Enter a valid email." }).trim(),
  phone: z.string().max(40).optional().or(z.literal("")),
  preferredDate: z.string().max(40).optional().or(z.literal("")),
  groupSize: z.coerce.number().int().min(1).max(50).default(1),
  budgetUSD: z.coerce.number().int().min(0).max(1_000_000).optional(),
  message: z.string().min(10, { message: "Tell us a little about your trip (10+ characters)." }).max(3000),
  agree: z.literal("on", { message: "Please accept the terms to continue." }),
});
