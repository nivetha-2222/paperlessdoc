import { CustomerForm } from '@/components/customer/CustomerForm';
import { getCustomerAction } from '@/app/actions/customers';
import { notFound } from 'next/navigation';

export default async function EditCustomerPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const customer = await getCustomerAction(params.id);
  
  if (!customer) {
    notFound();
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Edit Customer</h1>
      <CustomerForm initialData={customer} />
    </div>
  );
}
