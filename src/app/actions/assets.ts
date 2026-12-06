'use server';

import { assetRepository } from '@/lib/repositories/asset.repository';
import { assetSchema } from '@/types/asset';
import { revalidatePath } from 'next/cache';

export async function getAssetsAction() {
  return await assetRepository.getAll();
}

export async function getAssetAction(id: string) {
  return await assetRepository.getById(id);
}

export async function saveAssetAction(data: unknown) {
  try {
    const validatedData = assetSchema.parse(data);
    
    if (!validatedData.createdAt) {
      validatedData.createdAt = new Date().toISOString();
    }
    validatedData.updatedAt = new Date().toISOString();

    if (!validatedData.id) {
      validatedData.id = `ast-${Date.now()}`;
    }

    // Force id to be a string since the repository save expects T extends { id: string }
    const assetToSave = { ...validatedData, id: validatedData.id as string };

    await assetRepository.save(assetToSave);
    revalidatePath('/assets');
    revalidatePath('/invoices/new');
    return { success: true, data: assetToSave };
  } catch (error) {
    console.error('Validation or Save Error:', error);
    return { success: false, error: 'Failed to save asset.' };
  }
}

export async function deleteAssetAction(id: string) {
  try {
    await assetRepository.delete(id);
    revalidatePath('/assets');
    revalidatePath('/invoices/new');
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete asset.' };
  }
}
