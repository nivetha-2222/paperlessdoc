import fs from 'fs/promises';
import path from 'path';
import { Company } from '../../types/company';

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');
const COMPANY_FILE_PATH = path.join(DATA_DIR, 'company', 'company.json');

export const companyRepository = {
  async getCompany(): Promise<Company | null> {
    try {
      const data = await fs.readFile(COMPANY_FILE_PATH, 'utf-8');
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  async saveCompany(company: Company): Promise<Company> {
    await fs.mkdir(path.dirname(COMPANY_FILE_PATH), { recursive: true });
    await fs.writeFile(COMPANY_FILE_PATH, JSON.stringify(company, null, 2), 'utf-8');
    return company;
  }
};
