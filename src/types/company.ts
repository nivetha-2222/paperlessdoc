import { z } from "zod";

export const companySchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Company name is required"),
  address: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  pan: z.string().optional(),
  gstin: z.string().optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  logoAssetId: z.string().optional().nullable(),
  defaultSignatureAssetId: z.string().optional().nullable(),
  defaultSealAssetId: z.string().optional().nullable(),
  bankDetails: z.object({
    bankName: z.string().optional(),
    branch: z.string().optional(),
    accountNumber: z.string().optional(),
    ifsc: z.string().optional(),
    accountHolder: z.string().optional(),
    upiId: z.string().optional(),
  }).optional(),
  declaration: z.string().optional(),
  watermark: z.string().optional(),
  footerNote: z.string().optional(),
  branding: z.object({
    primaryColor: z.string().optional(),
    secondaryColor: z.string().optional(),
    font: z.string().optional(),
  }).optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Company = z.infer<typeof companySchema>;
