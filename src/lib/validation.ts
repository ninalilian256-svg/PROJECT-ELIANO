import { z } from "zod";

export const PROJECT_TYPES = [
  "Website",
  "Web application",
  "Mobile application",
  "Custom software",
  "Enterprise system",
  "UI/UX design",
  "API & integrations",
  "Automation",
  "Maintenance & support",
  "Not sure yet",
] as const;

export const BUDGETS = ["Under €10k", "€10k – €25k", "€25k – €50k", "€50k – €100k", "€100k+", "Not sure yet"] as const;
export const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "6+ months", "Flexible"] as const;

// Keep uploads comfortably under serverless request-body limits (Netlify Functions cap requests at 4.5 MB).
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const MAX_FILE_LABEL = "4 MB";
export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
  "text/plain",
];
export const FILE_ACCEPT = ".pdf,.doc,.docx,.png,.jpg,.jpeg,.txt";

const email = z.string().trim().toLowerCase().email("Please enter a valid email address.").max(200);

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email,
  company: z.string().trim().max(160).optional().default(""),
  projectType: z.enum(PROJECT_TYPES, { message: "Please choose a project type." }),
  budget: z.enum(BUDGETS, { message: "Please choose an estimated budget." }),
  timeline: z.enum(TIMELINES, { message: "Please choose a timeline." }),
  description: z.string().trim().min(30, "Please describe your project in at least 30 characters.").max(5000),
  consent: z.literal(true, { message: "Please accept the privacy notice to continue." }),
});
export type ContactInput = z.input<typeof contactSchema>;

export const newsletterSchema = z.object({
  email,
  consent: z.literal(true, { message: "Consent is required." }),
});

export const careerSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email,
  role: z.string().trim().min(2, "Please tell us which role or area interests you.").max(120),
  portfolioUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("")
    .refine((v) => !v || /^https?:\/\/\S+\.\S+/.test(v), "Please enter a valid URL starting with http(s)://"),
  message: z.string().trim().min(30, "Please write at least 30 characters.").max(4000),
  consent: z.literal(true, { message: "Please accept the privacy notice to continue." }),
});

export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const k = String(issue.path[0] ?? "form");
    if (!out[k]) out[k] = issue.message;
  }
  return out;
}
