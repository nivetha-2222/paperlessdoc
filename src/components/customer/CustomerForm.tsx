'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Customer, customerSchema } from '@/types/customer';
import { saveCustomerAction } from '@/app/actions/customers';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export function CustomerForm({ initialData }: { initialData?: Customer }) {
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'error'; text: string } | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Customer>({
    resolver: zodResolver(customerSchema),
    defaultValues: initialData || {
      id: '',
      name: '',
      organization: '',
      address: '',
      phone: '',
      email: '',
      gstin: '',
      notes: '',
      createdAt: '',
      updatedAt: '',
    },
  });

  const onSubmit = async (data: Customer) => {
    setIsSaving(true);
    setMessage(null);
    try {
      const result = await saveCustomerAction(data);
      if (result.success) {
        router.push('/customers');
        router.refresh();
      } else {
        setMessage({ type: 'error', text: result.error || 'Failed to save.' });
      }
    } catch (e) {
      setMessage({ type: 'error', text: 'An unexpected error occurred.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
      {message && (
        <div className="p-4 rounded-md bg-red-50 text-red-800">
          {message.text}
        </div>
      )}

      <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <p className="text-sm text-zinc-500 mb-2">Please provide either a Customer Name or an Organization.</p>
          <div className="space-y-2">
            <Label htmlFor="name">Customer Name (Optional)</Label>
            <Input id="name" {...register('name')} placeholder="John Doe" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="organization">Organization / School / Company (Optional)</Label>
            <Input id="organization" {...register('organization')} placeholder="e.g. Kendriya Vidyalaya" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" {...register('email')} placeholder="customer@example.com" />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" {...register('phone')} placeholder="+91 9876543210" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" {...register('address')} placeholder="123 Main St, City, State, ZIP" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gstin">GSTIN</Label>
            <Input id="gstin" {...register('gstin')} placeholder="Optional" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Internal Notes</Label>
            <Input id="notes" {...register('notes')} placeholder="Any internal notes" />
          </div>
        </div>
        
        <div className="flex justify-end pt-4 space-x-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Customer'}
          </Button>
        </div>
      </div>
    </form>
  );
}
