import { Company } from '../../types/company';
import { FileSystemStorage } from '../storage/filesystem';

const companyStorage = new FileSystemStorage<Company>('company');
const COMPANY_RECORD_ID = 'company';

export const companyRepository = {
  async getCompany(): Promise<Company | null> {
    return await companyStorage.getById(COMPANY_RECORD_ID);
  },

  async saveCompany(company: Company): Promise<Company> {
    return await companyStorage.save({
      ...company,
      id: COMPANY_RECORD_ID,
    });
  },
};
