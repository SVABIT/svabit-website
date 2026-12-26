import { z } from "zod";

export const earlyAccessSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  workEmail: z.string().trim().email("Please enter a valid work email address.").max(150),
  companyName: z.string().trim().min(2, "Please enter your agency or company name.").max(120),
  role: z.string().trim().min(2, "Please select or enter your role.").max(100),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you agree to receive relevant communications from SVABIT.",
    }),
  }),
  agencySize: z.string().trim().max(60).optional(),
  clientCount: z.string().trim().max(60).optional(),
  platforms: z.array(z.string().trim().max(60)).max(12).optional(),
  biggestChallenge: z.string().trim().max(1500).optional(),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type EarlyAccessInput = z.infer<typeof earlyAccessSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  companyName: z.string().trim().max(120).optional(),
  subject: z.string().trim().min(3, "Please enter a brief subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please share a bit more detail (at least 10 characters).")
    .max(2500),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
