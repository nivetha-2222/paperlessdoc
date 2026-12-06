import { InvoiceItem } from '@/types/invoice';

export function calculateInvoiceTotals(items: InvoiceItem[], taxRate: number = 0, discount: number = 0, additionalCharges: number = 0) {
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax + additionalCharges - discount;

  return {
    subtotal,
    tax,
    discount,
    additionalCharges,
    total,
  };
}
