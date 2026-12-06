import { InvoiceEditor } from '@/components/invoice/InvoiceEditor';
import { getCustomersAction } from '@/app/actions/customers';
import { getServicesAction } from '@/app/actions/services';
import { getInvoiceAction } from '@/app/actions/invoices';
import { getAssetsAction } from '@/app/actions/assets';
import { notFound } from 'next/navigation';

export default async function EditInvoicePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const [customers, services, invoice, assets] = await Promise.all([
    getCustomersAction(),
    getServicesAction(),
    getInvoiceAction(params.id),
    getAssetsAction()
  ]);

  if (!invoice) {
    notFound();
  }

  return (
    <div className="p-8 h-full flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Edit Invoice</h1>
      <InvoiceEditor customers={customers} services={services} initialData={invoice} assets={assets} />
    </div>
  );
}
