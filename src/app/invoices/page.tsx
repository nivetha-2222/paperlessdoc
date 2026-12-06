import { getInvoicesAction } from '@/app/actions/invoices';
import { getCustomersAction } from '@/app/actions/customers';
import Link from 'next/link';
import { DownloadInvoiceButton } from '@/components/invoice/DownloadInvoiceButton';

export const dynamic = 'force-dynamic';

export default async function InvoicesPage() {
  const [invoices, customers] = await Promise.all([
    getInvoicesAction(),
    getCustomersAction()
  ]);

  const getCustomerName = (id: string) => {
    const c = customers.find(c => c.id === id);
    return c ? (c.name || c.organization || 'Unknown Customer') : 'Unknown Customer';
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <Link 
          href="/invoices/new" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Create Invoice
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm overflow-hidden">
        {invoices.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No invoices found. Create your first invoice to get started.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900 border-b">
              <tr>
                <th className="px-6 py-3 font-medium">Invoice No</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                  <td className="px-6 py-4 font-medium">{inv.invoiceNumber}</td>
                  <td className="px-6 py-4 text-zinc-500">{getCustomerName(inv.customerId)}</td>
                  <td className="px-6 py-4 text-zinc-500">{new Date(inv.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-medium">₹{inv.total.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      inv.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                      inv.status === 'Final' ? 'bg-green-100 text-green-800' :
                      'bg-zinc-100 text-zinc-800'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <DownloadInvoiceButton invoice={inv} />
                    <Link href={`/invoices/${inv.id}`} className="text-blue-600 hover:underline">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
