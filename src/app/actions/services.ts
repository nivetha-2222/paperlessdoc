'use server';

import { serviceRepository } from '@/lib/repositories/service.repository';
import { Service, serviceSchema } from '@/types/service';
import { revalidatePath } from 'next/cache';

export async function getServicesAction() {
  return await serviceRepository.getAll();
}

export async function getServiceAction(id: string) {
  return await serviceRepository.getById(id);
}

export async function saveServiceAction(data: unknown) {
  try {
    const validatedData = serviceSchema.parse(data);
    
    if (!validatedData.createdAt) {
      validatedData.createdAt = new Date().toISOString();
    }
    validatedData.updatedAt = new Date().toISOString();

    if (!validatedData.id) {
      validatedData.id = `srv-${Date.now()}`;
    }

    await serviceRepository.save(validatedData);
    revalidatePath('/services');
    revalidatePath('/invoices/new');
    return { success: true, data: validatedData };
  } catch (error) {
    console.error('Validation or Save Error:', error);
    return { success: false, error: 'Failed to save service.' };
  }
}

export async function deleteServiceAction(id: string) {
  try {
    await serviceRepository.delete(id);
    revalidatePath('/services');
    revalidatePath('/invoices/new');
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete service.' };
  }
}
