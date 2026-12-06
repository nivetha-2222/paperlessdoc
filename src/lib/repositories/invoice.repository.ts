import { FileSystemStorage } from '../storage/filesystem';
import { Invoice } from '../../types/invoice';

class InvoiceRepository extends FileSystemStorage<Invoice> {
  constructor() {
    super('invoices');
  }
}

export const invoiceRepository = new InvoiceRepository();
