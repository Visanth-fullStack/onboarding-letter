export type Salutation = 'MR' | 'MS' | 'MRS' | 'DR' | '';

export interface OfferLetterData {
  // Document Metadata
  agreementDate: string;
  referenceNumber: string;

  // Employee Information (structured name + details)
  salutation: Salutation;
  firstName: string;
  secondName: string;
  lastName: string;
  dateOfBirth: string;
  address: string;
  telephoneNumber: string;
  emailAddress: string;
  nationality: string;
  passportNumber: string;

  // Position & Employment Details
  position: string;
  reportingTo: string;
  joiningDate: string;
  workLocation: string;
  workingDaysPerWeek: number;
  offerValidityDays: number;

  // Salary & Allowances (AED)
  basicSalary: number;
  hraAllowance: number;
  transportationAllowance: number;
  otherAllowance: number;

  // Employer & Policy Defaults
  employerName: string;
  employerNameTitleCase: string;
  representedBy: string;
  representativePosition: string;
  probationMonths: number;
  probationReviewDays: number;
  trainingFeeRepayment: number;
}

export const SAMPLE_OFFER_DATA: OfferLetterData = {
  agreementDate: '05 January 2026',
  referenceNumber: 'JG/HR/EG/0501/2026',

  salutation: 'MR',
  firstName: 'RAHUL',
  secondName: 'KUMAR',
  lastName: 'VERMA',
  dateOfBirth: '15 MARCH 1995',
  address: 'UAE',
  telephoneNumber: '+971 50 123 4567',
  emailAddress: 'rahul.verma@example.com',
  nationality: 'INDIAN',
  passportNumber: 'N8492014K',

  position: 'OPERATIONS ASSOCIATE',
  reportingTo: 'SUPERVISOR',
  joiningDate: '15 January, 2026',
  workLocation: 'ABU DHABI',
  workingDaysPerWeek: 6,
  offerValidityDays: 7,

  basicSalary: 1500,
  hraAllowance: 800,
  transportationAllowance: 400,
  otherAllowance: 300,

  employerName: 'JUST GROUP',
  employerNameTitleCase: 'Just Group',
  representedBy: 'Sami Ahmad',
  representativePosition: 'Group Manager – Human Capital',
  probationMonths: 6,
  probationReviewDays: 160,
  trainingFeeRepayment: 7500,
};

export const EMPTY_OFFER_DATA: OfferLetterData = {
  agreementDate: '',
  referenceNumber: 'JG/HR/EG/',

  salutation: 'MR',
  firstName: '',
  secondName: '',
  lastName: '',
  dateOfBirth: '',
  address: 'UAE',
  telephoneNumber: '+971 ',
  emailAddress: '',
  nationality: '',
  passportNumber: '',

  position: '',
  reportingTo: 'SUPERVISOR',
  joiningDate: '',
  workLocation: 'RAK',
  workingDaysPerWeek: 6,
  offerValidityDays: 7,

  basicSalary: 0,
  hraAllowance: 0,
  transportationAllowance: 0,
  otherAllowance: 0,

  employerName: 'JUST GROUP',
  employerNameTitleCase: 'Just Group',
  representedBy: 'Sami Ahmad',
  representativePosition: 'Group Manager – Human Capital',
  probationMonths: 6,
  probationReviewDays: 160,
  trainingFeeRepayment: 7500,
};

export function composeFullName(data: Pick<OfferLetterData, 'salutation' | 'firstName' | 'secondName' | 'lastName'>): string {
  const parts = [
    data.salutation.trim(),
    data.firstName.trim(),
    data.secondName.trim(),
    data.lastName.trim(),
  ].filter(Boolean);
  return parts.join(' ').toUpperCase();
}

export function calculateTotalSalary(
  data: Pick<OfferLetterData, 'basicSalary' | 'hraAllowance' | 'transportationAllowance' | 'otherAllowance'>
): number {
  return (
    (Number(data.basicSalary) || 0) +
    (Number(data.hraAllowance) || 0) +
    (Number(data.transportationAllowance) || 0) +
    (Number(data.otherAllowance) || 0)
  );
}

export function toTitleCase(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatAedAmount(amount: number): string {
  const val = Number.isFinite(amount) ? amount : 0;
  return `${val}/-`;
}

export function buildPdfFilename(data: OfferLetterData): string {
  const nameSlug = [data.firstName, data.lastName]
    .map((s) => s.trim().replace(/[^a-zA-Z0-9]+/g, '_'))
    .filter(Boolean)
    .join('_')
    .toUpperCase();
  return nameSlug ? `Employment_Agreement_${nameSlug}.pdf` : 'Employment_Agreement_JustGroup.pdf';
}
