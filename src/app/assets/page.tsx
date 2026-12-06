import { getAssetsAction } from '@/app/actions/assets';
import { getCompanyAction } from '@/app/actions/company';
import { AssetsManager } from '@/components/assets/AssetsManager';

export const dynamic = 'force-dynamic';

export default async function AssetsPage() {
  const [assets, company] = await Promise.all([
    getAssetsAction(),
    getCompanyAction()
  ]);

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Asset Management</h1>
        <p className="text-zinc-500 mb-8">
          Manage your digital signatures, company seals, and other assets used in your invoices.
        </p>

        <AssetsManager initialAssets={assets} companyName={company?.name || 'Your Company'} />
      </div>
    </div>
  );
}
