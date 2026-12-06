import { CustomerForm } from '@/components/customer/CustomerForm';

export default function NewCustomerPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Add New Customer</h1>
      <CustomerForm />
    </div>
  );
}
