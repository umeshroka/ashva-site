import { z } from "zod";

export const TEAM_SIZE_OPTIONS = ["1–10", "11–50", "51–150", "150+"] as const;

export const NEEDS_OPTIONS = [
  "Odoo implementation",
  "Customisation & integration",
  "Training & support",
  "Website development",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP",
  "1–3 months",
  "3–6 months",
  "Just exploring",
] as const;

// Coerces a missing/non-string value to "" before the real check runs, so a
// field that's entirely absent from the request body gets the same friendly
// "required" message as one sent as an empty string — not Zod's generic
// type-mismatch error.
function requiredText(message: string) {
  return z.preprocess(
    (val) => (typeof val === "string" ? val : ""),
    z.string().trim().min(1, message),
  );
}

export const quoteSchema = z.object({
  name: requiredText("Your name is required"),
  company: requiredText("Company is required"),
  email: z.preprocess(
    (val) => (typeof val === "string" ? val : ""),
    z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
  ),
  country: z.string().trim().optional().default(""),
  teamSize: z.string().trim().optional().default(""),
  needs: z.array(z.string()).optional().default([]),
  currentSystem: z.string().trim().optional().default(""),
  timeline: z.string().trim().optional().default(""),
  message: z.string().trim().optional().default(""),
  // Honeypot. Real users never see this field (it's off-screen and
  // unreachable by keyboard); a filled value means a bot submitted the form.
  website: z.string().optional().default(""),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;

export const emptyQuoteFormValues: QuoteFormValues = {
  name: "",
  company: "",
  email: "",
  country: "",
  teamSize: "",
  needs: [],
  currentSystem: "",
  timeline: "",
  message: "",
  website: "",
};
