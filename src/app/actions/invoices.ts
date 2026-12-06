'use server';

import { invoiceRepository } from '@/lib/repositories/invoice.repository';
import { Invoice, invoiceSchema } from '@/types/invoice';
import { revalidatePath } from 'next/cache';

export async function getInvoicesAction() {
  return await invoiceRepository.getAll();
}

export async function getInvoiceAction(id: string) {
  return await invoiceRepository.getById(id);
}

export async function saveInvoiceAction(data: unknown) {
  try {
    const validatedData = invoiceSchema.parse(data);
    
    if (!validatedData.createdAt) {
      validatedData.createdAt = new Date().toISOString();
    }
    validatedData.updatedAt = new Date().toISOString();

    if (!validatedData.id) {
      validatedData.id = `inv-${Date.now()}`;
    }

    await invoiceRepository.save(validatedData);
    revalidatePath('/invoices');
    revalidatePath('/');
    return { success: true, data: validatedData };
  } catch (error) {
    console.error('Validation or Save Error:', error);
    return { success: false, error: 'Failed to save invoice.' };
  }
}

export async function deleteInvoiceAction(id: string) {
  try {
    await invoiceRepository.delete(id);
    revalidatePath('/invoices');
    revalidatePath('/');
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete invoice.' };
  }
}
