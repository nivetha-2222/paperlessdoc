'use client';

import { useState } from 'react';
import { Invoice } from '@/types/invoice';

export function DownloadInvoiceButton({ invoice }: { invoice: Invoice }) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoice }),
      });
      
      if (response.ok) {
        const arrayBuffer = await response.arrayBuffer();
        const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        const isSigned = !!invoice.signatureAssetId;
        a.download = `Invoice_${invoice.invoiceNumber}${isSigned ? '_signed' : ''}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        alert('Failed to generate PDF for download.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred during download.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button 
      onClick={handleDownload} 
      disabled={isDownloading}
      className="text-blue-600 hover:underline disabled:text-zinc-400 disabled:no-underline"
    >
      {isDownloading ? 'Downloading...' : 'Download'}
    </button>
  );
}
