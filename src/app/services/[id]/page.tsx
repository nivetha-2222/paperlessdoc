import { ServiceForm } from '@/components/service/ServiceForm';
import { getServiceAction } from '@/app/actions/services';
import { notFound } from 'next/navigation';

export default async function EditServicePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const service = await getServiceAction(params.id);
  
  if (!service) {
    notFound();
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Edit Service</h1>
      <ServiceForm initialData={service} />
    </div>
  );
}
