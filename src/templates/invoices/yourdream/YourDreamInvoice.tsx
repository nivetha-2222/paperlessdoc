import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Image } from '@react-pdf/renderer';
import { Invoice } from '@/types/invoice';
import { Company } from '@/types/company';
import { Customer } from '@/types/customer';
import { amountToWords } from '@/lib/amount-to-words';

// Define styles
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#333',
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  companyInfo: {
    width: '60%',
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  invoiceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'right',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  billTo: {
    width: '50%',
  },
  meta: {
    width: '40%',
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#555',
  },
  table: {
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#eee',
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginTop: 10,
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row',
  },
  tableColHeader: {
    width: '15%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    padding: 5,
  },
  tableColHeaderDesc: {
    width: '45%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    padding: 5,
  },
  tableColHeaderSmall: {
    width: '10%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    padding: 5,
  },
  tableColHeaderTotal: {
    width: '20%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
    padding: 5,
  },
  tableCol: {
    width: '15%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    padding: 5,
  },
  tableColDesc: {
    width: '45%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    padding: 5,
  },
  tableColSmall: {
    width: '10%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    padding: 5,
  },
  tableColTotal: {
    width: '20%',
    borderStyle: 'solid',
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: '#eee',
    padding: 5,
  },
  tableCellHeader: {
    margin: 2,
    fontSize: 10,
    fontWeight: 'bold',
  },
  tableCell: {
    margin: 2,
    fontSize: 10,
  },
  totalsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  totalsArea: {
    width: '40%',
  },
  totalsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  totalsRowFinal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    fontWeight: 'bold',
    fontSize: 12,
  },
  amountInWords: {
    marginTop: 10,
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: 'center',
    fontSize: 8,
    color: '#888',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  bankDetails: {
    marginTop: 30,
    width: '50%',
  },
  signatures: {
    marginTop: 50,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  signatureBox: {
    width: 150,
    textAlign: 'center',
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom: 5,
  },
  watermarkContainer: {
    position: 'absolute',
    top: 250,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
    opacity: 0.05,
  },
  watermarkText: {
    fontSize: 50,
    color: '#000',
    transform: 'rotate(-45deg)',
    fontWeight: 'bold',
  },
  computerGenerated: {
    marginTop: 30,
    textAlign: 'center',
    color: '#555',
    fontSize: 9,
  }
});

interface InvoiceTemplateProps {
  invoice: Invoice;
  company?: Company;
  customer?: Customer;
  signatureAsset?: string;
  sealAsset?: string;
}

export function YourDreamInvoice({ invoice, company, customer, signatureAsset, sealAsset }: InvoiceTemplateProps) {
  // Use invoice specific watermark/footer if provided, otherwise fallback to company defaults, else generic default
  const watermarkValue = invoice.watermark || company?.watermark || company?.name || 'YourDream Computer\'s';
  const footerNoteValue = invoice.footerNote || company?.footerNote || 'This is a Computer Generated Invoice';
  const declarationValue = invoice.declaration || company?.declaration || 'Certified that the particulars given above are true and correct.';

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {watermarkValue && (
          <View style={styles.watermarkContainer} fixed>
            <Text style={styles.watermarkText}>{watermarkValue}</Text>
          </View>
        )}

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.companyInfo}>
            <Text style={styles.companyName}>{company?.name || 'Company Name'}</Text>
            {company?.address && <Text>{company.address}</Text>}
            {company?.phone && <Text>Phone: {company.phone}</Text>}
            {company?.email && <Text>Email: {company.email}</Text>}
            {company?.pan && <Text>PAN: {company.pan}</Text>}
            {company?.gstin && <Text>GSTIN: {company.gstin}</Text>}
          </View>
          <View>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
          </View>
        </View>

        {/* Details */}
        <View style={styles.detailsContainer}>
          <View style={styles.billTo}>
            <Text style={styles.sectionTitle}>BILL TO</Text>
            <Text style={{ fontWeight: 'bold' }}>{customer?.name || customer?.organization || 'Customer Name'}</Text>
            {customer?.name && customer?.organization && <Text>{customer.organization}</Text>}
            {customer?.address && <Text>{customer.address}</Text>}
            {customer?.phone && <Text>Phone: {customer.phone}</Text>}
            {customer?.gstin && <Text>GSTIN: {customer.gstin}</Text>}
          </View>
          <View style={styles.meta}>
            <Text>Invoice No: <Text style={{ fontWeight: 'bold' }}>{invoice.invoiceNumber}</Text></Text>
            <Text>Date: {new Date(invoice.date).toLocaleDateString()}</Text>
            {invoice.dueDate && <Text>Due Date: {new Date(invoice.dueDate).toLocaleDateString()}</Text>}
          </View>
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeaderSmall}><Text style={styles.tableCellHeader}>S.No</Text></View>
            <View style={styles.tableColHeaderDesc}><Text style={styles.tableCellHeader}>Description</Text></View>
            <View style={styles.tableColHeaderSmall}><Text style={styles.tableCellHeader}>Qty</Text></View>
            <View style={styles.tableColHeader}><Text style={styles.tableCellHeader}>Price</Text></View>
            <View style={styles.tableColHeaderTotal}><Text style={styles.tableCellHeader}>Total</Text></View>
          </View>
          
          {invoice.items.map((item, index) => (
            <View style={styles.tableRow} key={item.id || index}>
              <View style={styles.tableColSmall}><Text style={styles.tableCell}>{index + 1}</Text></View>
              <View style={styles.tableColDesc}><Text style={styles.tableCell}>{item.description}</Text></View>
              <View style={styles.tableColSmall}><Text style={styles.tableCell}>{item.quantity}</Text></View>
              <View style={styles.tableCol}><Text style={styles.tableCell}>{item.unitPrice.toFixed(2)}</Text></View>
              <View style={styles.tableColTotal}><Text style={styles.tableCell}>{item.total.toFixed(2)}</Text></View>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalsArea}>
            <View style={styles.totalsRow}>
              <Text>Subtotal:</Text>
              <Text>{invoice.subtotal.toFixed(2)}</Text>
            </View>
            {invoice.discount > 0 && (
              <View style={styles.totalsRow}>
                <Text>Discount:</Text>
                <Text>-{invoice.discount.toFixed(2)}</Text>
              </View>
            )}
            {invoice.tax > 0 && (
              <View style={styles.totalsRow}>
                <Text>Tax:</Text>
                <Text>{invoice.tax.toFixed(2)}</Text>
              </View>
            )}
            {invoice.additionalCharges > 0 && (
              <View style={styles.totalsRow}>
                <Text>Additional Charges:</Text>
                <Text>{invoice.additionalCharges.toFixed(2)}</Text>
              </View>
            )}
            <View style={styles.totalsRowFinal}>
              <Text>TOTAL:</Text>
              <Text>{invoice.total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.amountInWords}>Amount in words: {invoice.amountInWords || amountToWords(invoice.total)}</Text>

        {/* Bank Details */}
        {company?.bankDetails?.bankName && (
          <View style={styles.bankDetails}>
            <Text style={styles.sectionTitle}>BANK DETAILS</Text>
            <Text>Bank: {company.bankDetails.bankName}</Text>
            {company.bankDetails.accountHolder && <Text>Account Name: {company.bankDetails.accountHolder}</Text>}
            {company.bankDetails.accountNumber && <Text>Account No: {company.bankDetails.accountNumber}</Text>}
            {company.bankDetails.ifsc && <Text>IFSC: {company.bankDetails.ifsc}</Text>}
            {company.bankDetails.branch && <Text>Branch: {company.bankDetails.branch}</Text>}
          </View>
        )}

        {/* Signatures */}
        <View style={styles.signatures}>
          <View style={styles.signatureBox}>
            <View style={{ position: 'relative', height: 60, width: 120, marginHorizontal: 'auto', marginBottom: 5 }}>
              {signatureAsset && <Image src={{ uri: signatureAsset }} style={{ width: 120, height: 60, objectFit: 'contain' }} />}
              {sealAsset && <Image src={{ uri: sealAsset }} style={{ position: 'absolute', left: 35, top: -25, width: 75, height: 75, objectFit: 'contain', opacity: 0.9 }} />}
            </View>
            <View style={styles.signatureLine} />
            <Text>Authorized Signatory</Text>
          </View>
        </View>

        <Text style={styles.computerGenerated} fixed>
          {declarationValue}
        </Text>

        {/* Footer */}
        {footerNoteValue && (
          <Text style={styles.footer} fixed>
            {footerNoteValue}
          </Text>
        )}
      </Page>
    </Document>
  );
}
