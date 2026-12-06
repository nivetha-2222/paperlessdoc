import { z } from "zod";

export const invoiceItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Description is required"),
  quantity: z.number().min(0.01, "Quantity must be greater than 0"),
  unitPrice: z.number().min(0),
  total: z.number(),
});

export const invoiceSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string().min(1, "Invoice number is required"),
  customerId: z.string().min(1, "Customer is required"),
  date: z.string(),
  dueDate: z.string().optional(),
  referenceNumber: z.string().optional(),
  items: z.array(invoiceItemSchema),
  subtotal: z.number(),
  discount: z.number().optional().default(0),
  tax: z.number().optional().default(0),
  additionalCharges: z.number().optional().default(0),
  total: z.number(),
  amountInWords: z.string().optional(),
  declaration: z.string().optional(),
  watermark: z.string().optional(),
  footerNote: z.string().optional(),
  templateId: z.string().optional(),
  signatureAssetId: z.string().optional().nullable(),
  sealAssetId: z.string().optional().nullable(),
  status: z.enum(["Draft", "Final", "Downloaded", "Cancelled"]),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type InvoiceItem = z.infer<typeof invoiceItemSchema>;
export type Invoice = z.infer<typeof invoiceSchema>;
