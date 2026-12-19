import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80, "Please keep your name under 80 characters."),
  email: z.string().trim().max(254, "Email addresses can be up to 254 characters.").email("Enter a valid email address."),
  message: z.string().trim().min(10, "Please add at least 10 characters so I have enough context.").max(2000, "Please keep your message under 2,000 characters."),
});

export type ContactField = keyof typeof contactSchema.shape;
export type ContactErrors = Partial<Record<ContactField, string>>;