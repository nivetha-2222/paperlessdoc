import Link from 'next/link';
import { getInvoicesAction } from '@/app/actions/invoices';
import { getCustomersAction } from '@/app/actions/customers';
import { DownloadInvoiceButton } from '@/components/invoice/DownloadInvoiceButton';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [invoices, customers] = await Promise.all([
    getInvoicesAction(),
    getCustomersAction()
  ]);

  const totalInvoices = invoices.length;
  const draftInvoices = invoices.filter(inv => inv.status === 'Draft').length;
  const totalCustomers = customers.length;
  
  // Sort by date (descending) and take top 5
  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.updatedAt || b.createdAt || b.date).getTime() - new Date(a.updatedAt || a.createdAt || a.date).getTime())
    .slice(0, 5);

  const getCustomerName = (id: string) => {
    const c = customers.find(c => c.id === id);
    return c ? (c.name || c.organization || 'Unknown') : 'Unknown';
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm">
            <h3 className="text-zinc-500 text-sm font-medium">Total Invoices</h3>
            <p className="text-3xl font-bold mt-2">{totalInvoices}</p>
          </div>
          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm">
            <h3 className="text-zinc-500 text-sm font-medium">Draft Invoices</h3>
            <p className="text-3xl font-bold mt-2">{draftInvoices}</p>
          </div>
          <div className="bg-white dark:bg-zinc-950 p-6 rounded-xl border shadow-sm">
            <h3 className="text-zinc-500 text-sm font-medium">Total Customers</h3>
            <p className="text-3xl font-bold mt-2">{totalCustomers}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <Link 
            href="/invoices/new" 
            className="inline-flex justify-center items-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Create New Invoice
          </Link>
          <Link 
            href="/customers" 
            className="inline-flex justify-center items-center px-4 py-2 bg-white dark:bg-zinc-900 border text-zinc-900 dark:text-white rounded-lg font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            Manage Customers
          </Link>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-4">Recent Invoices</h2>
          <div className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm overflow-hidden">
            {recentInvoices.length === 0 ? (
              <div className="p-8 text-center text-zinc-500">
                No invoices yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50 dark:bg-zinc-900 border-b">
                  <tr>
                    <th className="px-6 py-3 font-medium">Invoice No</th>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-6 py-3 font-medium">Date</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                      <td className="px-6 py-4 font-medium">{inv.invoiceNumber}</td>
                      <td className="px-6 py-4 text-zinc-500">{getCustomerName(inv.customerId)}</td>
                      <td className="px-6 py-4 text-zinc-500">{new Date(inv.date).toLocaleDateString()}</td>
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
      </div>
    </div>
  );
}
