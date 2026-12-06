'use client';

import { useState } from 'react';
import { Asset } from '@/types/asset';
import { saveAssetAction, deleteAssetAction } from '@/app/actions/assets';
import { SmartSignatureUploader } from './SmartSignatureUploader';
import { RoundSealGenerator } from './RoundSealGenerator';
import { Button } from '@/components/ui/button';

interface AssetsManagerProps {
  initialAssets: Asset[];
  companyName: string;
}

export function AssetsManager({ initialAssets, companyName }: AssetsManagerProps) {
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [activeTab, setActiveTab] = useState<'list' | 'signature' | 'seal'>('list');

  const handleSaveAsset = async (dataUrl: string, name: string) => {
    const payload = {
      id: `ast-${Date.now()}`,
      name,
      type: name.toLowerCase().includes('seal') ? 'seal' : 'signature',
      filePath: dataUrl,
      mimeType: 'image/png'
    };

    const result = await saveAssetAction(payload);
    if (result.success && result.data) {
      setAssets(prev => [result.data as Asset, ...prev]);
      setActiveTab('list');
    } else {
      throw new Error(result.error || 'Failed to save asset');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this asset?')) {
      const result = await deleteAssetAction(id);
      if (result.success) {
        setAssets(prev => prev.filter(a => a.id !== id));
      } else {
        alert(result.error || 'Failed to delete asset');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-2 border-b">
        <button 
          onClick={() => setActiveTab('list')} 
          className={`px-4 py-2 font-medium ${activeTab === 'list' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          My Assets
        </button>
        <button 
          onClick={() => setActiveTab('signature')} 
          className={`px-4 py-2 font-medium ${activeTab === 'signature' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          Smart Signature Scanner
        </button>
        <button 
          onClick={() => setActiveTab('seal')} 
          className={`px-4 py-2 font-medium ${activeTab === 'seal' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-zinc-500 hover:text-zinc-700'}`}
        >
          Digital Round Seal
        </button>
      </div>

      {activeTab === 'list' && (
        <div className="bg-white dark:bg-zinc-950 rounded-xl border shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Saved Assets</h2>
          </div>

          {assets.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              You haven&apos;t saved any assets yet. Use the tools above to create signatures and seals!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {assets.map(asset => (
                <div key={asset.id} className="border rounded-lg p-4 flex flex-col items-center space-y-4">
                  <div className="w-full h-32 flex items-center justify-center checkerboard-bg rounded overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset.filePath} alt={asset.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="text-center w-full">
                    <p className="font-medium truncate">{asset.name}</p>
                    <p className="text-xs text-zinc-500">{asset.type}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => asset.id && handleDelete(asset.id)} className="w-full">
                    Delete
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'signature' && (
        <SmartSignatureUploader onSave={handleSaveAsset} />
      )}

      {activeTab === 'seal' && (
        <RoundSealGenerator initialCompanyName={companyName} onSave={handleSaveAsset} />
      )}
    </div>
  );
}
