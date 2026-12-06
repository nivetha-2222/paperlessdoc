import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Service name is required"),
  description: z.string().optional(),
  defaultPrice: z.number().min(0),
  unit: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Service = z.infer<typeof serviceSchema>;
