import { InvoiceEditor } from '@/components/invoice/InvoiceEditor';
import { getCustomersAction } from '@/app/actions/customers';
import { getServicesAction } from '@/app/actions/services';
import { getAssetsAction } from '@/app/actions/assets';

export const dynamic = 'force-dynamic';

export default async function NewInvoicePage() {
  const [customers, services, assets] = await Promise.all([
    getCustomersAction(),
    getServicesAction(),
    getAssetsAction()
  ]);

  return (
    <div className="p-8 h-full flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Create Invoice</h1>
      <InvoiceEditor customers={customers} services={services} assets={assets} />
    </div>
  );
}
