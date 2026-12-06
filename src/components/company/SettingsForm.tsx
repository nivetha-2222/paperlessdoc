'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Company, companySchema } from '@/types/company';
import { saveCompanyAction } from '@/app/actions/company';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function SettingsForm({ initialData }: { initialData: Company | null }) {
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Company>({
    resolver: zodResolver(companySchema),
    defaultValues: initialData || {
      id: 'company',
      name: '',
      address: '',
      phone: '',
      email: '',
      pan: '',
      gstin: '',
      website: '',
      bankDetails: {
        bankName: '',
        branch: '',
        accountNumber: '',
        ifsc: '',
        accountHolder: '',
        upiId: '',
      },
      declaration: 'Certified that the particulars given above are true and correct.',
      branding: {
        primaryColor: '#000000',
        secondaryColor: '#ffffff',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  });

  const onSubmit = async (data: Company) => {
    setIsSaving(true);
    setMessage(null);
    try {
      const result = await saveCompanyAction(data);
      if (result.success) {
        setMessage({ type: 'success', text: 'Settings saved successfully.' });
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
      {message && (
        <div className={`p-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-4">Company Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Company Name *</Label>
              <Input id="name" {...register('name')} placeholder="YourDream Computers" />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" {...register('email')} placeholder="contact@example.com" />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" {...register('phone')} placeholder="+91 9876543210" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input id="website" {...register('website')} placeholder="https://example.com" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" {...register('address')} placeholder="123 Main St, City, State, ZIP" />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-4 mt-8">Tax & Legal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pan">PAN</Label>
              <Input id="pan" {...register('pan')} placeholder="ABCDE1234F" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gstin">GSTIN</Label>
              <Input id="gstin" {...register('gstin')} placeholder="29ABCDE1234F1Z5" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="declaration">Default Invoice Declaration</Label>
              <Input id="declaration" {...register('declaration')} />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-4 mt-8">Invoice Appearance (Defaults)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="watermark">Watermark Text</Label>
              <Input id="watermark" {...register('watermark')} placeholder="YourDream Computers" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="footerNote">Footer Note</Label>
              <Input id="footerNote" {...register('footerNote')} placeholder="This is a Computer Generated Invoice" />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold border-b pb-2 mb-4 mt-8">Bank Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name</Label>
              <Input id="bankName" {...register('bankDetails.bankName')} placeholder="State Bank of India" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Input id="branch" {...register('bankDetails.branch')} placeholder="Main Branch" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input id="accountNumber" {...register('bankDetails.accountNumber')} placeholder="0000000000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ifsc">IFSC Code</Label>
              <Input id="ifsc" {...register('bankDetails.ifsc')} placeholder="SBIN0000001" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="accountHolder">Account Holder Name</Label>
              <Input id="accountHolder" {...register('bankDetails.accountHolder')} placeholder="Company Name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="upiId">UPI ID</Label>
              <Input id="upiId" {...register('bankDetails.upiId')} placeholder="company@upi" />
            </div>
          </div>
        </div>
        
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
    </form>
  );
}
