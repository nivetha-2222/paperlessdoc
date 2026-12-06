import { NextRequest, NextResponse } from 'next/server';
import { renderToStream, type DocumentProps } from '@react-pdf/renderer';
import { YourDreamInvoice } from '@/templates/invoices/yourdream/YourDreamInvoice';
import { Invoice } from '@/types/invoice';
import { Company } from '@/types/company';
import { Customer } from '@/types/customer';
import { companyRepository } from '@/lib/repositories/company.repository';
import { customerRepository } from '@/lib/repositories/customer.repository';
import { assetRepository } from '@/lib/repositories/asset.repository';
import React from 'react';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const invoice = data.invoice as Invoice;
    
    // Fetch related data
    const company = (await companyRepository.getCompany()) as Company | undefined;
    const customer = (await customerRepository.getById(invoice.customerId)) as Customer | undefined;
    
    const signatureAsset = invoice.signatureAssetId ? await assetRepository.getById(invoice.signatureAssetId) : undefined;
    const sealAsset = invoice.sealAssetId ? await assetRepository.getById(invoice.sealAssetId) : undefined;
    console.log("PDF GEN: sig asset found? ", !!signatureAsset?.filePath, "seal asset found? ", !!sealAsset?.filePath);

    // Render PDF
    const stream = await renderToStream(
      React.createElement(YourDreamInvoice, { 
        invoice, 
        company, 
        customer,
        signatureAsset: signatureAsset?.filePath,
        sealAsset: sealAsset?.filePath
      }) as React.ReactElement<DocumentProps>
    );

    // Convert stream to response
    const chunks: Uint8Array[] = [];
    for await (const chunk of stream) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const pdfBuffer = Buffer.concat(chunks);

    const isSigned = !!invoice.signatureAssetId;
    const fileName = `Invoice_${invoice.invoiceNumber}${isSigned ? '_signed' : ''}.pdf`;

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
