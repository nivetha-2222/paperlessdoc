import { getServicesAction } from '@/app/actions/services';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const services = await getServicesAction();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Services Catalog</h1>
        <Link 
          href="/services/new" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Add Service
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm overflow-hidden">
        {services.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No services found. Add your first service to get started.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-900 border-b">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Description</th>
                <th className="px-6 py-3 font-medium">Default Price</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50">
                  <td className="px-6 py-4 font-medium">{s.name}</td>
                  <td className="px-6 py-4 text-zinc-500">{s.description || '-'}</td>
                  <td className="px-6 py-4 text-zinc-500">₹{s.defaultPrice.toFixed(2)} {s.unit ? `/ ${s.unit}` : ''}</td>
                  <td className="px-6 py-4 text-right">
                    <Link href={`/services/${s.id}`} className="text-blue-600 hover:underline">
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
