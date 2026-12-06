import { getCompanyAction } from '@/app/actions/company';
import { SettingsForm } from '@/components/company/SettingsForm';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const companyData = await getCompanyAction();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Company Settings</h1>
        <p className="text-zinc-500 mb-8 max-w-2xl">
          Configure your company details, tax information, and bank details. These details will be used as the default for all generated invoices.
        </p>
        
        <SettingsForm initialData={companyData} />
      </div>
    </div>
  );
}
