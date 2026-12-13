import { z } from "zod";

export const leadTypes = ["contact", "proposal", "audit", "apply", "speaking"] as const;
export type LeadType = (typeof leadTypes)[number];

const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal("").transform(() => undefined));

export const leadSchema = z.object({
  type: z.enum(leadTypes),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email.").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone number.")
    .max(30)
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number."),
  company: opt(160),
  team_size: opt(20),
  interest: opt(120),
  message: opt(3000),
  page_url: opt(500),
  utm_source: opt(120),
  utm_campaign: opt(120),
  website: z.string().optional(), // honeypot
});

export type Lead = z.infer<typeof leadSchema>;
