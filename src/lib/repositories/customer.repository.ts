import { FileSystemStorage } from '../storage/filesystem';
import { Customer } from '../../types/customer';

class CustomerRepository extends FileSystemStorage<Customer> {
  constructor() {
    super('customers');
  }
}

export const customerRepository = new CustomerRepository();
