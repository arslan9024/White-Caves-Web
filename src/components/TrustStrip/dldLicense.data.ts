import { COMPANY_CONFIG } from '../../../shared/contracts/company.config';

export interface LicenseRecord {
  label: string;
  value: string;
  highlight?: boolean;
}

export const DLD_LICENSE_RECORDS: LicenseRecord[] = [
  { label: 'Legal Corporate Entity', value: COMPANY_CONFIG.NAME },
  { label: 'RERA Office Registration No. (ORN)', value: COMPANY_CONFIG.RERA_ORN, highlight: true },
  { label: 'DET Commercial License', value: COMPANY_CONFIG.DET_LICENSE },
  { label: 'Official Ejari Portal Registration', value: '0120250814005322' },
  { label: 'Federal Tax Authority (FTA VAT)', value: '100582914300003' },
];

export const DLD_VERIFY_URL = 'https://dubailand.gov.ae';
