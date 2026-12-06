import { z } from "zod";

export const assetSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Asset name is required"),
  type: z.enum(["logo", "signature", "seal", "watermark", "footer"]),
  filePath: z.string(),
  mimeType: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type Asset = z.infer<typeof assetSchema>;
