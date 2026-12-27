import { z } from "zod";

/** The password rule shared by sign-up and password reset. */
export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Keep the password under 72 characters.");
