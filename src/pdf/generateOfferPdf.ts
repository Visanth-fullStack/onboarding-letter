import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import type { Content, ContentText, TDocumentDefinitions } from 'pdfmake/interfaces';
import { FOOTER_SVG, HEADER_SVG, svgToPngDataUrl } from '../assets/brandGraphics';
import {
  OfferLetterData,
  buildPdfFilename,
  calculateTotalSalary,
  composeFullName,
  formatAedAmount,
  toTitleCase,
} from '../types/offer';

// Initialize pdfmake virtual file system across module export shapes
const fontsAny = pdfFonts as unknown as {
  pdfMake?: { vfs: Record<string, string> };
  vfs?: Record<string, string>;
};
const resolvedVfs = fontsAny.pdfMake?.vfs ?? fontsAny.vfs ?? (pdfFonts as unknown as Record<string, string>);
if (typeof (pdfMake as unknown as { addVirtualFileSystem?: (v: unknown) => void }).addVirtualFileSystem === 'function') {
  (pdfMake as unknown as { addVirtualFileSystem: (v: unknown) => void }).addVirtualFileSystem(resolvedVfs);
} else {
  (pdfMake as unknown as { vfs: unknown }).vfs = resolvedVfs;
}

let cachedGraphics: { headerPng: string; footerPng: string } | null = null;

async function getBrandImages(): Promise<{ headerPng: string; footerPng: string }> {
  if (cachedGraphics) {
    return cachedGraphics;
  }
  const [headerPng, footerPng] = await Promise.all([
    svgToPngDataUrl(HEADER_SVG, 900, 132, 3),
    svgToPngDataUrl(FOOTER_SVG, 900, 54, 3),
  ]);
  cachedGraphics = { headerPng, footerPng };
  return cachedGraphics;
}

function clauseBlock(
  num: string,
  title: string,
  body: string | ContentText,
  extraMarginTop = 7
): Content {
  const bodyContent: ContentText =
    typeof body === 'string'
      ? {
          text: body,
          margin: [36, 0, 0, 0],
          fontSize: 9.5,
          lineHeight: 1.24,
          alignment: 'justify',
        }
      : {
          ...body,
          margin: [36, 0, 0, 0],
          fontSize: 9.5,
          lineHeight: 1.24,
          alignment: 'justify',
        };

  return {
    stack: [
      {
        columns: [
          { text: `${num}.`, width: 22, fontSize: 10, bold: false },
          {
            text: title,
            fontSize: 10,
            bold: true,
            decoration: 'underline',
            width: '*',
          },
        ],
        margin: [14, extraMarginTop, 0, 2],
      },
      bodyContent,
    ],
  };
}

export async function generateOfferPdf(data: OfferLetterData): Promise<void> {
  const { headerPng, footerPng } = await getBrandImages();

  const fullName = composeFullName(data) || '[EMPLOYEE FULL NAME]';
  const positionUpper = data.position.trim().toUpperCase() || '[POSITION]';
  const positionTitle = toTitleCase(data.position) || '[Position]';
  const reportingToUpper = data.reportingTo.trim().toUpperCase() || '[REPORTING TO]';
  const workLocationUpper = data.workLocation.trim().toUpperCase() || '[LOCATION]';
  const agreementDate = data.agreementDate.trim() || '[Date]';
  const referenceNumber = data.referenceNumber.trim() || '[Reference Number]';
  const joiningDate = data.joiningDate.trim() || '[Joining Date]';
  const totalSalary = calculateTotalSalary(data);

  const docDefinition: TDocumentDefinitions = {
    pageSize: 'A4',
    pageMargins: [48, 108, 48, 60],
    defaultStyle: {
      font: 'Roboto',
      fontSize: 9.5,
      color: '#111111',
      lineHeight: 1.22,
    },
    header: () => ({
      image: headerPng,
      width: 499,
      margin: [48, 18, 48, 0],
    }),
    footer: () => ({
      image: footerPng,
      width: 499,
      margin: [48, 10, 48, 10],
    }),
    content: [
      // ==================== PAGE 1 ====================
      {
        columns: [
          { text: `Date: ${agreementDate},`, bold: true, fontSize: 9.5, width: '*' },
          {
            text: `Ref: ${referenceNumber}`,
            bold: true,
            fontSize: 9.5,
            alignment: 'right',
            width: 'auto',
          },
        ],
        margin: [0, 0, 0, 14],
      },
      {
        text: 'EMPLOYMENT AGREEMENT',
        bold: true,
        decoration: 'underline',
        fontSize: 12,
        alignment: 'center',
        margin: [0, 0, 0, 14],
      },
      {
        text: [
          'This Employment Agreement and is made and entered into this ',
          { text: agreementDate, bold: true },
          ', by and between ',
          { text: data.employerName, bold: true },
          ' (hereinafter referred to as the “Employer” or the “Firm” or the “Office”) And ',
          { text: fullName, bold: true },
          ' (hereinafter referred to as the “Employee”)',
        ],
        alignment: 'justify',
        margin: [0, 0, 0, 10],
      },
      {
        text: 'WHEREAS, the Employer has offered to employ the Employee based on the terms and conditions set out in this Employment Agreement and the Employee has accepted to join the employment of the Firm based on these terms.',
        alignment: 'justify',
        margin: [0, 0, 0, 10],
      },
      {
        text: 'IT IS HEREBY AGREE AS FOLLOWS:',
        margin: [0, 0, 0, 6],
      },

      // Clause 1: Employee Information
      {
        stack: [
          {
            columns: [
              { text: '1.', width: 22, fontSize: 10 },
              {
                text: 'Employee Information',
                fontSize: 10,
                bold: true,
                decoration: 'underline',
                width: '*',
              },
            ],
            margin: [14, 4, 0, 4],
          },
          {
            margin: [62, 0, 0, 4],
            table: {
              widths: [115, '*'],
              body: [
                ['Employee Name:', { text: fullName, bold: true }],
                ['DOB:', { text: data.dateOfBirth.trim().toUpperCase() || '[DOB]', bold: true }],
                ['Address:', { text: data.address.trim().toUpperCase() || '[ADDRESS]', bold: true }],
                [
                  'Telephone Number:',
                  { text: data.telephoneNumber.trim() || '[TELEPHONE]', bold: true },
                ],
                ['Email Address:', { text: data.emailAddress.trim() || '[EMAIL]', bold: true }],
                [
                  'Nationality:',
                  { text: data.nationality.trim().toUpperCase() || '[NATIONALITY]', bold: true },
                ],
                [
                  'Passport Number:',
                  { text: data.passportNumber.trim().toUpperCase() || '[PASSPORT NO]', bold: true },
                ],
              ],
            },
            layout: {
              hLineWidth: () => 0,
              vLineWidth: () => 0,
              paddingTop: () => 1.5,
              paddingBottom: () => 1.5,
              paddingLeft: () => 0,
              paddingRight: () => 4,
            },
          },
        ],
      },

      // Clause 2
      clauseBlock(
        '2',
        'Position and Period of Employment',
        {
          text: [
            'The Employer hereby appoints the Employee as ',
            { text: `“${positionUpper}”`, bold: true },
            ' reporting to the ',
            { text: `“${reportingToUpper}”`, bold: true },
            `. You will be working ${data.workingDaysPerWeek} days a week and your duty timings will be defined by your direct manager and may alter from time to time depending on the needs of the firm. This Employment Agreement is valid for ${data.offerValidityDays} days for accepting, and will be followed by the execution of a labor contract provided by the Ministry of UAE Ministry of Human Resources & Emiratization if accepted and approved.`,
          ],
        },
        8
      ),

      // Clause 3: Salary & Allowances
      {
        stack: [
          {
            columns: [
              { text: '3.', width: 22, fontSize: 10 },
              {
                text: 'Salary and Allowances',
                fontSize: 10,
                bold: true,
                decoration: 'underline',
                width: '*',
              },
            ],
            margin: [14, 9, 0, 2],
          },
          {
            text: 'The Employee shall receive the following salary and allowances to be in arrears at the end of each calendar month. From the commencement date',
            margin: [36, 0, 0, 6],
            alignment: 'justify',
          },
          {
            margin: [38, 0, 0, 4],
            table: {
              widths: [165, 32, 65],
              body: [
                [
                  { text: '', border: [false, false, false, false] },
                  {
                    text: 'Amount (AED)',
                    bold: true,
                    colSpan: 2,
                    alignment: 'left',
                    border: [false, false, false, false],
                    margin: [0, 0, 0, 6],
                  },
                  {},
                ],
                [
                  { text: 'Basic Salary', border: [false, false, false, false] },
                  { text: 'AED', border: [false, false, false, false] },
                  { text: formatAedAmount(data.basicSalary), border: [false, false, false, false] },
                ],
                [
                  { text: 'HRA Allowance', border: [false, false, false, false] },
                  { text: 'AED', border: [false, false, false, false] },
                  { text: formatAedAmount(data.hraAllowance), border: [false, false, false, false] },
                ],
                [
                  { text: 'Transportation Allowance', border: [false, false, false, false] },
                  { text: 'AED', border: [false, false, false, false] },
                  {
                    text: formatAedAmount(data.transportationAllowance),
                    border: [false, false, false, false],
                  },
                ],
                [
                  { text: 'Other Allowance', border: [false, false, false, false] },
                  { text: 'AED', border: [false, false, false, false] },
                  {
                    text: formatAedAmount(data.otherAllowance),
                    border: [false, false, false, false],
                  },
                ],
                [
                  { text: '', border: [false, false, false, false] },
                  {
                    text: 'AED',
                    bold: true,
                    border: [false, true, false, true],
                    margin: [0, 2, 0, 2],
                  },
                  {
                    text: formatAedAmount(totalSalary),
                    bold: true,
                    border: [false, true, false, true],
                    margin: [0, 2, 0, 2],
                  },
                ],
              ],
            },
            layout: {
              hLineWidth: (i) => (i === 5 || i === 6 ? 0.8 : 0),
              vLineWidth: () => 0,
              hLineColor: () => '#333333',
              paddingTop: () => 2,
              paddingBottom: () => 2,
              paddingLeft: () => 2,
              paddingRight: () => 4,
            },
          },
        ],
      },

      // Clause 4
      clauseBlock(
        '4',
        'Joining Date and Work Place',
        {
          text: [
            `The Employee must join by ${joiningDate}, with employment starting on the actual joining date. The base location is `,
            { text: `“${workLocationUpper}”`, bold: true },
            ", UAE, but the Employee may be transferred to any of the Employer's branches as needed and must comply with such requests.",
          ],
        },
        8
      ),

      // Clause 5
      clauseBlock(
        '5',
        'Probation Period',
        `The employee will undergo a ${data.probationMonths}-month probationary period beginning from the start date of employment. During this time, the employee will receive regular feedback on their performance and will undergo a formal performance review at the end of ${data.probationReviewDays} days of employment before the conformation, and based on the performance employee conformation will be decided.`,
        8
      ),

      // ==================== PAGE 2 ====================
      { text: '', pageBreak: 'before' },

      clauseBlock(
        '6',
        'Visa',
        'The company will cover all visa costs required for the employee to legally work in the UAE and for any business-related travel to other countries, depending upon the government authority’s approval.',
        0
      ),
      clauseBlock(
        '7',
        'Travel',
        'The employee may be required to travel occasionally, as determined by the employer’s needs and requirements. The employee is expected to remain flexible and accommodate any changes to the schedule based on the employer’s needs.',
        9
      ),
      clauseBlock(
        '8',
        'Annual Leaves',
        'The employee will accrue two (2) days of paid annual leave per month for service between six months to one year. After one year of service, the employee is entitled to 30 calendar days of paid annual leave annually. Annual leave scheduling requires company approval and must align with company policy. Leave may be taken post-probation on a pro-rata basis, with management approval. Unused leave can be carried forward with management consent.',
        9
      ),
      clauseBlock(
        '9',
        'Sick Leave',
        'Sick leave is provided in accordance with UAE Labor Law. All sick leave must be supported by a doctor’s certificate. Unused sick leave days will not be carried forward or paid. The company should be notified as soon as possible before the start of the workday.',
        9
      ),
      clauseBlock(
        '10',
        'Public Holidays',
        'The employee is entitled to UAE public holidays, which will be taken according to company policy. Leave on public holidays is at the company’s discretion due to the nature of the business. The employee will be compensated as per labor law or given an alternate day off.',
        9
      ),
      clauseBlock(
        '11',
        'Air Ticket',
        'The Employee will be provided with air ticket allowance after completing two years of continuous service, in accordance with the company policy.',
        9
      ),
      clauseBlock(
        '12',
        'Training Fees Payment:',
        `In consideration of the company's investment in the employee's training and development, if the employee voluntarily terminates their employment within two years of the start date, the employee agrees to repay the company AED ${data.trainingFeeRepayment} to cover the training costs.`,
        9
      ),
      clauseBlock(
        '13',
        'Termination',
        "To terminate the agreement, the employee must provide 30 days' written notice and payment if required. During the probationary period, the company can terminate with 14 days' notice. The company can also terminate with 30 days' notice or payment after probation. Unused leave cannot replace the notice period without company approval. Termination follows labor law and the signed Ministry of Labor contract. The company may terminate the agreement without notice or severance if the employee is guilty of gross misconduct or acts inappropriately.",
        9
      ),
      clauseBlock(
        '14',
        'Medical Insurance',
        'The employee will be covered by medical insurance in accordance with UAE law (if applicable).',
        9
      ),
      clauseBlock(
        '15',
        'End of Service Indemnity',
        'The employee will be entitled to end-of-service indemnity in accordance with UAE law.',
        9
      ),

      // ==================== PAGE 3 ====================
      { text: '', pageBreak: 'before' },

      clauseBlock(
        '16',
        'Non-Compete',
        'The employee agrees not to compete with the company during employment and for two (2) years after termination within the UAE. The employee will also not solicit or induce company employees or contractors to leave during employment and for two (2) years thereafter. For two (2) years after termination, the employee will not disclose or solicit any company customers or clients. This is in accordance with UAE law.',
        0
      ),
      clauseBlock(
        '17',
        'Non-Disclosure of Confidential Information',
        'The employee acknowledges that, due to their employment, they will have access to confidential or proprietary information of the company, including technical, sales, marketing, client, billing, training, financial, and personnel information, as well as any information marked as “Confidential.” The employee agrees not to use or disclose this information, directly or indirectly, during employment and for two (2) years after termination, except on behalf of the company and in strict compliance with this agreement, in accordance with UAE law.',
        9
      ),
      clauseBlock(
        '18',
        'Social Media',
        "The employee agrees not to post, share, or disclose any confidential or proprietary information related to the company on social media platforms during their employment and after termination. The employee will not engage in any activity on social media that could damage the company's reputation, disclose any company information, or conflict with the company's interests. Any content related to the company shared on social media must be in line with the company's guidelines and approved by the company.",
        9
      ),
      clauseBlock(
        '19',
        'Data Protection',
        "The employee agrees to comply with data protection laws and the company's policies, ensuring the secure handling of personal and confidential data. The employee will not disclose or misuse any data during or after employment, in line with UAE data protection regulations.",
        9
      ),
      clauseBlock(
        '20',
        'Intellectual property',
        'This agreement states that any intellectual property created by the Employee during employment belongs to the Employer. The Employee agrees to disclose, assign, and protect the IP, keeping it confidential. Upon termination, the Employee must return all related materials. The agreement remains effective after employment and is governed by applicable law.',
        9
      ),
      clauseBlock(
        '21',
        'Training Responsibilities',
        `Employee agrees to train new staff at ${data.employerName}, including mentoring, guiding them through job duties, and assisting with training materials and ongoing support.`,
        9
      ),
      clauseBlock(
        '22',
        'Access Control',
        'As part of our security measures, your access to company premises, digital systems, and confidential information will be granted based on your role and responsibilities. You are required to ensuring the protection of company assets and compliance with security protocols. Unauthorized access, sharing of credentials, or policy violations may result in disciplinary action.',
        9
      ),
      clauseBlock(
        '23',
        'Acknowledgement and Signature',
        'The undersigned parties have executed this Agreement as of the date first written above, and each party has received, read, understood, acknowledged, and signed a copy of the Agreement for further implementation.',
        9
      ),

      // Dual Signature Block
      {
        columns: [
          {
            width: '48%',
            stack: [
              {
                text: 'EMPLOYER SIGNATURE',
                bold: true,
                decoration: 'underline',
                alignment: 'center',
                fontSize: 10,
                margin: [0, 0, 0, 5],
              },
              { text: `Employer Name: ${data.employerNameTitleCase}`, fontSize: 9.5, margin: [0, 0, 0, 2] },
              { text: `Represented BY: ${data.representedBy}`, fontSize: 9.5, margin: [0, 0, 0, 2] },
              { text: `Position: ${data.representativePosition}`, fontSize: 9.5 },
            ],
          },
          {
            width: '4%',
            text: '',
          },
          {
            width: '48%',
            stack: [
              {
                text: 'EMPLOYEE SIGNATURE',
                bold: true,
                decoration: 'underline',
                alignment: 'center',
                fontSize: 10,
                margin: [0, 0, 0, 5],
              },
              {
                text: [
                  'Employee Name: ',
                  { text: fullName, bold: true },
                ],
                fontSize: 9.5,
                margin: [0, 0, 0, 2],
              },
              {
                columns: [
                  { text: 'Position:', width: 80, fontSize: 9.5, margin: [28, 0, 0, 0] },
                  { text: positionTitle, bold: true, width: '*', fontSize: 9.5 },
                ],
                margin: [0, 0, 0, 2],
              },
              {
                text: [
                  'Passport Number: ',
                  { text: data.passportNumber.trim().toUpperCase() || '[PASSPORT NO]', bold: true },
                ],
                fontSize: 9.5,
              },
            ],
          },
        ],
        margin: [0, 22, 0, 0],
      },
    ],
  };

  const filename = buildPdfFilename(data);
  pdfMake.createPdf(docDefinition).download(filename);
}
