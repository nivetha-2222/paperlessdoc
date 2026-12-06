import { getCustomersAction } from '@/app/actions/customers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function CustomersPage() {
  const customers = await getCustomersAction();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Customers</h1>
        <Link 
          href="/customers/new" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Add Customer
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm overflow-hidden">
        {customers.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No customers found. Add your first customer to get started.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900 border-b">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Organization</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Phone</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                  <td className="px-6 py-4 font-medium">{c.name}</td>
                  <td className="px-6 py-4 text-zinc-500">{c.organization || '-'}</td>
                  <td className="px-6 py-4 text-zinc-500">{c.email || '-'}</td>
                  <td className="px-6 py-4 text-zinc-500">{c.phone || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/customers/${c.id}`} className="text-blue-600 hover:underline">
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
