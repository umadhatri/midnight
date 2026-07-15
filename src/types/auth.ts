export type UserRole = 'fintech_officer' | 'regulator_auditor' | 'guest';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: UserRole;
  avatarUrl?: string;
  badgeText: string;
}

export const PRESET_ACCOUNTS: Record<'fintech' | 'regulator', AuthUser> = {
  fintech: {
    id: 'usr-fintech-101',
    name: 'Alice Vance',
    email: 'alice.vance@paycorp.com',
    organization: 'PayCorp Global Inc.',
    role: 'fintech_officer',
    badgeText: '🏢 Fintech Compliance Lead',
  },
  regulator: {
    id: 'usr-regulator-202',
    name: 'Chief Inspector David Miller',
    email: 'd.miller@fincen.gov',
    organization: 'FinCEN Regulatory Bureau',
    role: 'regulator_auditor',
    badgeText: '🏛️ Senior Financial Auditor',
  },
};
