import { FileSystemStorage } from '../storage/filesystem';
import { Service } from '../../types/service';

class ServiceRepository extends FileSystemStorage<Service> {
  constructor() {
    super('services');
  }
}

export const serviceRepository = new ServiceRepository();
