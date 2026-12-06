import { z } from "zod";

export const customerSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  organization: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  gstin: z.string().optional(),
  notes: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
}).refine(data => (data.name && data.name.trim().length > 0) || (data.organization && data.organization.trim().length > 0), {
  message: "Either Customer Name or Organization is required",
  path: ["name"]
});

export type Customer = z.infer<typeof customerSchema>;
