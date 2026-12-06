'use server';

import { companyRepository } from '@/lib/repositories/company.repository';
import { Company, companySchema } from '@/types/company';
import { revalidatePath } from 'next/cache';

export async function getCompanyAction() {
  return await companyRepository.getCompany();
}

export async function saveCompanyAction(data: unknown) {
  try {
    const validatedData = companySchema.parse(data);
    
    // Auto-generate dates if new
    if (!validatedData.createdAt) {
      validatedData.createdAt = new Date().toISOString();
    }
    validatedData.updatedAt = new Date().toISOString();
    
    // Set default ID if missing
    if (!validatedData.id) {
      validatedData.id = 'company';
    }

    await companyRepository.saveCompany(validatedData);
    revalidatePath('/settings');
    revalidatePath('/');
    return { success: true, data: validatedData };
  } catch (error) {
    console.error('Validation or Save Error:', error);
    return { success: false, error: 'Failed to save company information.' };
  }
}
