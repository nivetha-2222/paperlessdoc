'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Service, serviceSchema } from '@/types/service';
import { saveServiceAction } from '@/app/actions/services';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export function ServiceForm({ initialData }: { initialData?: Service }) {
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'error'; text: string } | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Service>({
    resolver: zodResolver(serviceSchema),
    defaultValues: initialData || {
      id: '',
      name: '',
      description: '',
      defaultPrice: 0,
      unit: '',
      createdAt: '',
      updatedAt: '',
    },
  });

  const onSubmit = async (data: Service) => {
    setIsSaving(true);
    setMessage(null);
    try {
      // Zod/react-hook-form might pass strings for number inputs if not configured properly, ensure parsing
      const payload = {
        ...data,
        defaultPrice: Number(data.defaultPrice)
      };

      const result = await saveServiceAction(payload);
      if (result.success) {
        router.push('/services');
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
          <div className="space-y-2">
            <Label htmlFor="name">Service Name *</Label>
            <Input id="name" {...register('name')} placeholder="RAM Cleaning" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input id="description" {...register('description')} placeholder="Detailed description of the service" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="defaultPrice">Default Price (₹)</Label>
            <Input id="defaultPrice" type="number" step="0.01" min="0" {...register('defaultPrice', { valueAsNumber: true })} placeholder="175" />
            {errors.defaultPrice && <p className="text-red-500 text-sm">{errors.defaultPrice.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">Unit (Optional)</Label>
            <Input id="unit" {...register('unit')} placeholder="e.g. PC, Hour, Setup" />
          </div>
        </div>
        
        <div className="flex justify-end pt-4 space-x-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Service'}
          </Button>
        </div>
      </div>
    </form>
  );
}
