'use server';

import { customerRepository } from '@/lib/repositories/customer.repository';
import { Customer, customerSchema } from '@/types/customer';
import { revalidatePath } from 'next/cache';

export async function getCustomersAction() {
  return await customerRepository.getAll();
}

export async function getCustomerAction(id: string) {
  return await customerRepository.getById(id);
}

export async function saveCustomerAction(data: unknown) {
  try {
    const validatedData = customerSchema.parse(data);
    
    if (!validatedData.createdAt) {
      validatedData.createdAt = new Date().toISOString();
    }
    validatedData.updatedAt = new Date().toISOString();

    if (!validatedData.id) {
      // Simple ID generation for MVP: 'cust-' + timestamp
      validatedData.id = `cust-${Date.now()}`;
    }

    await customerRepository.save(validatedData);
    revalidatePath('/customers');
    revalidatePath('/');
    revalidatePath('/invoices/new');
    return { success: true, data: validatedData };
  } catch (error) {
    console.error('Validation or Save Error:', error);
    return { success: false, error: 'Failed to save customer.' };
  }
}

export async function deleteCustomerAction(id: string) {
  try {
    await customerRepository.delete(id);
    revalidatePath('/customers');
    revalidatePath('/');
    revalidatePath('/invoices/new');
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete customer.' };
  }
}
