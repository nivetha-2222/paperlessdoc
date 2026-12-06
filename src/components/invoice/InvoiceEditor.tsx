'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Invoice } from '@/types/invoice';
import { Customer } from '@/types/customer';
import { Service } from '@/types/service';
import { Asset } from '@/types/asset';
import { saveInvoiceAction } from '@/app/actions/invoices';
import { calculateInvoiceTotals } from '@/lib/calculations/invoice-calculator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export function InvoiceEditor({ customers, services, initialData, assets = [] }: { customers: Customer[], services: Service[], initialData?: Invoice, assets?: Asset[] }) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  
  const { register, control, handleSubmit, watch, setValue } = useForm<Invoice>({
    defaultValues: initialData || {
      id: '',
      invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`,
      customerId: customers.length > 0 ? customers[0].id : '',
      date: new Date().toISOString().split('T')[0],
      items: [],
      subtotal: 0,
      tax: 0,
      discount: 0,
      additionalCharges: 0,
      total: 0,
      status: 'Draft',
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const formValues = watch();

  // 1. Derive all calculations smoothly on every render instead of syncing back to form state via useEffect
  const items = formValues.items || [];
  const parsedItems = items.map(item => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unitPrice) || 0;
    return { ...item, quantity: qty, unitPrice: price, total: qty * price };
  });

  const { subtotal, tax, discount, additionalCharges, total } = calculateInvoiceTotals(
    parsedItems,
    Number(formValues.tax) || 0,
    Number(formValues.discount) || 0,
    Number(formValues.additionalCharges) || 0
  );

  // 2. We serialize the fully computed payload for the PDF preview effect to consume
  const computedInvoice = {
    ...formValues,
    items: parsedItems,
    subtotal, tax, discount, additionalCharges, total
  };
  const formValuesJson = JSON.stringify(computedInvoice);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'signature' | 'seal') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      const { saveAssetAction } = await import('@/app/actions/assets');
      
      const result = await saveAssetAction({
        name: `${type}-${Date.now()}`,
        type: type,
        filePath: base64, // Storing base64 directly as filePath for local storage
        mimeType: file.type,
      });

      if (result.success && result.data?.id) {
        setValue(type === 'signature' ? 'signatureAssetId' : 'sealAssetId', result.data.id);
      } else {
        alert('Failed to upload ' + type);
      }
    };
    reader.readAsDataURL(file);
  };

  // Generate PDF Preview
  useEffect(() => {
    const updatePreview = async () => {
      try {
        const response = await fetch('/api/pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ invoice: JSON.parse(formValuesJson) }),
        });
        
        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
          const url = URL.createObjectURL(blob);
          
          setPdfUrl((prevUrl) => {
            if (prevUrl) URL.revokeObjectURL(prevUrl);
            return url;
          });
        }
      } catch (error) {
        console.error('Failed to generate preview', error);
      }
    };

    // Debounce preview generation
    const timer = setTimeout(() => {
      updatePreview();
    }, 1000);

    return () => clearTimeout(timer);
  }, [formValuesJson]); // Depend on stringified values to avoid infinite loops

  const onSubmit = async (data: Invoice, finalStatus: Invoice['status'] = 'Draft') => {
    setIsSaving(true);
    
    // Filter out completely empty items so Zod validation doesn't block saving
    const validItems = data.items.filter(i => i.description?.trim() !== '').map(i => ({
      ...i, 
      quantity: Number(i.quantity) || 0, 
      unitPrice: Number(i.unitPrice) || 0, 
      total: (Number(i.quantity) || 0) * (Number(i.unitPrice) || 0)
    }));

    const taxNum = Number(data.tax) || 0;
    const discountNum = Number(data.discount) || 0;
    const additionalNum = Number(data.additionalCharges) || 0;

    const { subtotal, total } = calculateInvoiceTotals(validItems, taxNum, discountNum, additionalNum);

    // Ensure numbers are parsed correctly before save
    const payload = {
      ...data,
      items: validItems,
      tax: taxNum,
      discount: discountNum,
      additionalCharges: additionalNum,
      subtotal,
      total,
      status: finalStatus
    };
    
    const result = await saveInvoiceAction(payload);
    setIsSaving(false);
    
    if (result.success) {
      router.push('/invoices');
      router.refresh();
    } else {
      alert(result.error || 'Failed to save invoice');
    }
  };

  const handleServiceSelect = (serviceId: string) => {
    const srv = services.find(s => s.id === serviceId);
    if (srv) {
      append({
        id: `item-${Date.now()}`,
        description: srv.name + (srv.description ? ` - ${srv.description}` : ''),
        quantity: 1,
        unitPrice: srv.defaultPrice,
        total: srv.defaultPrice
      });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-6rem)] gap-6">
      {/* Editor Panel */}
      <div className="w-full lg:w-1/2 overflow-y-auto pr-2 pb-20">
        <form onSubmit={handleSubmit((data) => onSubmit(data, 'Draft'))} className="space-y-6">
          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Invoice Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Invoice Number</Label>
                <Input {...register('invoiceNumber')} />
              </div>
              <div>
                <Label>Date</Label>
                <Input type="date" {...register('date')} />
              </div>
              <div className="col-span-2">
                <Label>Customer</Label>
                <select 
                  className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" 
                  {...register('customerId')}
                >
                  <option value="">Select Customer...</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name || c.organization}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h2 className="text-lg font-semibold">Line Items</h2>
              <select 
                className="h-8 rounded-md border px-2 text-sm"
                onChange={(e) => {
                  if (e.target.value) {
                    handleServiceSelect(e.target.value);
                    e.target.value = "";
                  }
                }}
              >
                <option value="">+ Add from Catalog...</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.name} (₹{s.defaultPrice})</option>
                ))}
              </select>
            </div>
            
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs text-zinc-500">Description</Label>
                  <Input {...register(`items.${index}.description` as const)} />
                </div>
                <div className="w-20">
                  <Label className="text-xs text-zinc-500">Qty</Label>
                  <Input type="number" step="0.1" {...register(`items.${index}.quantity` as const, { valueAsNumber: true })} />
                </div>
                <div className="w-24">
                  <Label className="text-xs text-zinc-500">Price</Label>
                  <Input type="number" {...register(`items.${index}.unitPrice` as const, { valueAsNumber: true })} />
                </div>
                <div className="w-24">
                  <Label className="text-xs text-zinc-500">Total</Label>
                  <Input readOnly value={parsedItems[index]?.total?.toFixed(2) || "0.00"} className="bg-zinc-50" />
                </div>
                <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                  X
                </Button>
              </div>
            ))}
            
            <Button type="button" variant="outline" onClick={() => append({ id: `item-${Date.now()}`, description: '', quantity: 1, unitPrice: 0, total: 0 })}>
              + Add Custom Item
            </Button>
          </div>

          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Totals</h2>
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subtotal:</span>
                  <span>₹{subtotal.toFixed(2) || "0.00"}</span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-zinc-500">Discount:</span>
                  <Input type="number" className="h-8 w-24 text-right" {...register('discount', { valueAsNumber: true })} />
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-zinc-500">Tax (%):</span>
                  <Input type="number" className="h-8 w-24 text-right" {...register('tax', { valueAsNumber: true })} />
                </div>
                <div className="flex justify-between items-center font-bold pt-2 border-t">
                  <span>Total:</span>
                  <span>₹{total.toFixed(2) || "0.00"}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Signatures, Watermarks & Notes</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 border p-3 rounded-md border-zinc-200 dark:border-zinc-800">
                <Label className="text-xs text-zinc-500 font-semibold mb-1 block">Signature Image</Label>
                <div className="space-y-3">
                  <select 
                    className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    {...register('signatureAssetId')}
                  >
                    <option value="">Select an existing signature...</option>
                    {assets.filter(a => a.type === 'signature').map(asset => (
                      <option key={asset.id} value={asset.id}>{asset.name}</option>
                    ))}
                  </select>
                  <div className="text-xs text-zinc-400 text-center">- OR -</div>
                  <Input type="file" accept="image/png, image/jpeg" onChange={(e) => handleFileUpload(e, 'signature')} className="h-9 text-xs" />
                </div>
                {formValues.signatureAssetId && <span className="text-xs text-green-600 block mt-2">✓ Signature applied</span>}
              </div>
              <div className="space-y-2 border p-3 rounded-md border-zinc-200 dark:border-zinc-800">
                <Label className="text-xs text-zinc-500 font-semibold mb-1 block">Stamp/Seal Image</Label>
                <div className="space-y-3">
                  <select 
                    className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm dark:border-zinc-800 dark:bg-zinc-950"
                    {...register('sealAssetId')}
                  >
                    <option value="">Select an existing stamp...</option>
                    {assets.filter(a => a.type === 'seal').map(asset => (
                      <option key={asset.id} value={asset.id}>{asset.name}</option>
                    ))}
                  </select>
                  <div className="text-xs text-zinc-400 text-center">- OR -</div>
                  <Input type="file" accept="image/png, image/jpeg" onChange={(e) => handleFileUpload(e, 'seal')} className="h-9 text-xs" />
                </div>
                {formValues.sealAssetId && <span className="text-xs text-green-600 block mt-2">✓ Stamp applied</span>}
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-zinc-500">Watermark Text (Optional)</Label>
                <Input {...register('watermark')} placeholder="e.g. YourDream Computers" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-zinc-500">Footer Note (Optional)</Label>
                <Input {...register('footerNote')} placeholder="e.g. This is a Computer Generated Invoice" />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
             <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
             {pdfUrl && (
               <a href={pdfUrl} download={`Invoice_${formValues.invoiceNumber}${formValues.signatureAssetId ? '_signed' : ''}.pdf`} tabIndex={-1}>
                 <Button type="button" variant="outline" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
                   Download PDF
                 </Button>
               </a>
             )}
             <Button type="button" variant="secondary" onClick={() => handleSubmit((data) => onSubmit(data, 'Draft'))()} disabled={isSaving}>
               Save Draft
             </Button>
             <Button type="button" onClick={() => handleSubmit((data) => onSubmit(data, 'Final'))()} disabled={isSaving}>
               Save & Finalize
             </Button>
          </div>
        </form>
      </div>

      {/* Preview Panel */}
      <div className="hidden lg:block lg:w-1/2 h-full bg-zinc-200 dark:bg-zinc-800 rounded-xl overflow-hidden border shadow-inner">
        {pdfUrl ? (
          <iframe src={`${pdfUrl}#view=FitH`} className="w-full h-full border-0" title="PDF Preview" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-500">
            Generating Preview...
          </div>
        )}
      </div>
    </div>
  );
}
