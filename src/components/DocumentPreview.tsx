import React from 'react';
import { FOOTER_SVG, HEADER_SVG } from '../assets/brandGraphics';
import {
  OfferLetterData,
  calculateTotalSalary,
  composeFullName,
  formatAedAmount,
  toTitleCase,
} from '../types/offer';

interface DocumentPreviewProps {
  data: OfferLetterData;
}

const PageChrome: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="a4-page">
    <div
      className="a4-header"
      dangerouslySetInnerHTML={{ __html: HEADER_SVG }}
    />
    <div className="a4-body">{children}</div>
    <div
      className="a4-footer"
      dangerouslySetInnerHTML={{ __html: FOOTER_SVG }}
    />
  </div>
);

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ data }) => {
  const fullName = composeFullName(data) || '[EMPLOYEE FULL NAME]';
  const positionUpper = data.position.trim().toUpperCase() || '[POSITION]';
  const positionTitle = toTitleCase(data.position) || '[Position]';
  const reportingToUpper = data.reportingTo.trim().toUpperCase() || '[REPORTING TO]';
  const workLocationUpper = data.workLocation.trim().toUpperCase() || '[LOCATION]';
  const agreementDate = data.agreementDate.trim() || '[Date]';
  const referenceNumber = data.referenceNumber.trim() || '[Reference Number]';
  const joiningDate = data.joiningDate.trim() || '[Joining Date]';
  const totalSalary = calculateTotalSalary(data);

  return (
    <div className="document-preview-stack">
      {/* ==================== PAGE 1 ==================== */}
      <PageChrome>
        <div className="doc-meta-row">
          <span>
            <strong>Date:</strong> <strong>{agreementDate},</strong>
          </span>
          <span>
            <strong>Ref: {referenceNumber}</strong>
          </span>
        </div>

        <h1 className="doc-title">EMPLOYMENT AGREEMENT</h1>

        <p className="doc-paragraph">
          This Employment Agreement and is made and entered into this{' '}
          <strong>{agreementDate}</strong>, by and between{' '}
          <strong>{data.employerName}</strong> (hereinafter referred to as the
          &ldquo;Employer&rdquo; or the &ldquo;Firm&rdquo; or the &ldquo;Office&rdquo;) And{' '}
          <strong>{fullName}</strong> (hereinafter referred to as the &ldquo;Employee&rdquo;)
        </p>

        <p className="doc-paragraph">
          WHEREAS, the Employer has offered to employ the Employee based on the terms and
          conditions set out in this Employment Agreement and the Employee has accepted to join
          the employment of the Firm based on these terms.
        </p>

        <p className="doc-paragraph">IT IS HEREBY AGREE AS FOLLOWS:</p>

        {/* Clause 1 */}
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">1.</span>
            <span className="clause-title-underline">Employee Information</span>
          </div>
          <div className="clause-content">
            <table className="info-table">
              <tbody>
                <tr>
                  <td className="info-label">Employee Name:</td>
                  <td className="info-val">
                    <strong>{fullName}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">DOB:</td>
                  <td className="info-val">
                    <strong>{data.dateOfBirth.trim().toUpperCase() || '[DOB]'}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Address:</td>
                  <td className="info-val">
                    <strong>{data.address.trim().toUpperCase() || '[ADDRESS]'}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Telephone Number:</td>
                  <td className="info-val">
                    <strong>{data.telephoneNumber.trim() || '[TELEPHONE]'}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Email Address:</td>
                  <td className="info-val">
                    <strong>{data.emailAddress.trim() || '[EMAIL]'}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Nationality:</td>
                  <td className="info-val">
                    <strong>{data.nationality.trim().toUpperCase() || '[NATIONALITY]'}</strong>
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Passport Number:</td>
                  <td className="info-val">
                    <strong>{data.passportNumber.trim().toUpperCase() || '[PASSPORT NO]'}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Clause 2 */}
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">2.</span>
            <span className="clause-title-underline">Position and Period of Employment</span>
          </div>
          <div className="clause-content">
            <p>
              The Employer hereby appoints the Employee as{' '}
              <strong>&ldquo;{positionUpper}&rdquo;</strong> reporting to the{' '}
              <strong>&ldquo;{reportingToUpper}&rdquo;</strong>. You will be working{' '}
              {data.workingDaysPerWeek} days a week and your duty timings will be defined by
              your direct manager and may alter from time to time depending on the needs of the
              firm. This Employment Agreement is valid for {data.offerValidityDays} days for
              accepting, and will be followed by the execution of a labor contract provided by
              the Ministry of UAE Ministry of Human Resources &amp; Emiratization if accepted
              and approved.
            </p>
          </div>
        </div>

        {/* Clause 3 */}
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">3.</span>
            <span className="clause-title-underline">Salary and Allowances</span>
          </div>
          <div className="clause-content">
            <p>
              The Employee shall receive the following salary and allowances to be in arrears at
              the end of each calendar month. From the commencement date
            </p>
            <table className="salary-table">
              <thead>
                <tr>
                  <th className="sal-label-col"></th>
                  <th colSpan={2} className="sal-header">
                    Amount (AED)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Basic Salary</td>
                  <td className="sal-curr">AED</td>
                  <td className="sal-amt">{formatAedAmount(data.basicSalary)}</td>
                </tr>
                <tr>
                  <td>HRA Allowance</td>
                  <td className="sal-curr">AED</td>
                  <td className="sal-amt">{formatAedAmount(data.hraAllowance)}</td>
                </tr>
                <tr>
                  <td>Transportation Allowance</td>
                  <td className="sal-curr">AED</td>
                  <td className="sal-amt">{formatAedAmount(data.transportationAllowance)}</td>
                </tr>
                <tr>
                  <td>Other Allowance</td>
                  <td className="sal-curr">AED</td>
                  <td className="sal-amt">{formatAedAmount(data.otherAllowance)}</td>
                </tr>
                <tr className="sal-total-row">
                  <td></td>
                  <td className="sal-curr">
                    <strong>AED</strong>
                  </td>
                  <td className="sal-amt">
                    <strong>{formatAedAmount(totalSalary)}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Clause 4 */}
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">4.</span>
            <span className="clause-title-underline">Joining Date and Work Place</span>
          </div>
          <div className="clause-content">
            <p>
              The Employee must join by {joiningDate}, with employment starting on the actual
              joining date. The base location is <strong>&ldquo;{workLocationUpper}&rdquo;</strong>,
              UAE, but the Employee may be transferred to any of the Employer&apos;s branches as
              needed and must comply with such requests.
            </p>
          </div>
        </div>

        {/* Clause 5 */}
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">5.</span>
            <span className="clause-title-underline">Probation Period</span>
          </div>
          <div className="clause-content">
            <p>
              The employee will undergo a {data.probationMonths}-month probationary period
              beginning from the start date of employment. During this time, the employee will
              receive regular feedback on their performance and will undergo a formal performance
              review at the end of {data.probationReviewDays} days of employment before the
              conformation, and based on the performance employee conformation will be decided.
            </p>
          </div>
        </div>
      </PageChrome>

      {/* ==================== PAGE 2 ==================== */}
      <PageChrome>
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">6.</span>
            <span className="clause-title-underline">Visa</span>
          </div>
          <div className="clause-content">
            <p>
              The company will cover all visa costs required for the employee to legally work in
              the UAE and for any business-related travel to other countries, depending upon the
              government authority&rsquo;s approval.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">7.</span>
            <span className="clause-title-underline">Travel</span>
          </div>
          <div className="clause-content">
            <p>
              The employee may be required to travel occasionally, as determined by the
              employer&rsquo;s needs and requirements. The employee is expected to remain
              flexible and accommodate any changes to the schedule based on the employer&rsquo;s
              needs.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">8.</span>
            <span className="clause-title-underline">Annual Leaves</span>
          </div>
          <div className="clause-content">
            <p>
              The employee will accrue two (2) days of paid annual leave per month for service
              between six months to one year. After one year of service, the employee is
              entitled to 30 calendar days of paid annual leave annually. Annual leave scheduling
              requires company approval and must align with company policy. Leave may be taken
              post-probation on a pro-rata basis, with management approval. Unused leave can be
              carried forward with management consent.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">9.</span>
            <span className="clause-title-underline">Sick Leave</span>
          </div>
          <div className="clause-content">
            <p>
              Sick leave is provided in accordance with UAE Labor Law. All sick leave must be
              supported by a doctor&rsquo;s certificate. Unused sick leave days will not be
              carried forward or paid. The company should be notified as soon as possible before
              the start of the workday.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">10.</span>
            <span className="clause-title-underline">Public Holidays</span>
          </div>
          <div className="clause-content">
            <p>
              The employee is entitled to UAE public holidays, which will be taken according to
              company policy. Leave on public holidays is at the company&rsquo;s discretion due
              to the nature of the business. The employee will be compensated as per labor law or
              given an alternate day off.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">11.</span>
            <span className="clause-title-underline">Air Ticket</span>
          </div>
          <div className="clause-content">
            <p>
              The Employee will be provided with air ticket allowance after completing two years
              of continuous service, in accordance with the company policy.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">12.</span>
            <span className="clause-title-underline">Training Fees Payment:</span>
          </div>
          <div className="clause-content">
            <p>
              In consideration of the company&apos;s investment in the employee&apos;s training
              and development, if the employee voluntarily terminates their employment within two
              years of the start date, the employee agrees to repay the company AED{' '}
              {data.trainingFeeRepayment} to cover the training costs.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">13.</span>
            <span className="clause-title-underline">Termination</span>
          </div>
          <div className="clause-content">
            <p>
              To terminate the agreement, the employee must provide 30 days&apos; written notice
              and payment if required. During the probationary period, the company can terminate
              with 14 days&apos; notice. The company can also terminate with 30 days&apos; notice
              or payment after probation. Unused leave cannot replace the notice period without
              company approval. Termination follows labor law and the signed Ministry of Labor
              contract. The company may terminate the agreement without notice or severance if
              the employee is guilty of gross misconduct or acts inappropriately.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">14.</span>
            <span className="clause-title-underline">Medical Insurance</span>
          </div>
          <div className="clause-content">
            <p>
              The employee will be covered by medical insurance in accordance with UAE law (if
              applicable).
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">15.</span>
            <span className="clause-title-underline">End of Service Indemnity</span>
          </div>
          <div className="clause-content">
            <p>
              The employee will be entitled to end-of-service indemnity in accordance with UAE
              law.
            </p>
          </div>
        </div>
      </PageChrome>

      {/* ==================== PAGE 3 ==================== */}
      <PageChrome>
        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">16.</span>
            <span className="clause-title-underline">Non-Compete</span>
          </div>
          <div className="clause-content">
            <p>
              The employee agrees not to compete with the company during employment and for two
              (2) years after termination within the UAE. The employee will also not solicit or
              induce company employees or contractors to leave during employment and for two (2)
              years thereafter. For two (2) years after termination, the employee will not
              disclose or solicit any company customers or clients. This is in accordance with UAE
              law.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">17.</span>
            <span className="clause-title-underline">
              Non-Disclosure of Confidential Information
            </span>
          </div>
          <div className="clause-content">
            <p>
              The employee acknowledges that, due to their employment, they will have access to
              confidential or proprietary information of the company, including technical, sales,
              marketing, client, billing, training, financial, and personnel information, as well
              as any information marked as &ldquo;Confidential.&rdquo; The employee agrees not to
              use or disclose this information, directly or indirectly, during employment and for
              two (2) years after termination, except on behalf of the company and in strict
              compliance with this agreement, in accordance with UAE law.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">18.</span>
            <span className="clause-title-underline">Social Media</span>
          </div>
          <div className="clause-content">
            <p>
              The employee agrees not to post, share, or disclose any confidential or proprietary
              information related to the company on social media platforms during their
              employment and after termination. The employee will not engage in any activity on
              social media that could damage the company&apos;s reputation, disclose any company
              information, or conflict with the company&apos;s interests. Any content related to
              the company shared on social media must be in line with the company&apos;s
              guidelines and approved by the company.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">19.</span>
            <span className="clause-title-underline">Data Protection</span>
          </div>
          <div className="clause-content">
            <p>
              The employee agrees to comply with data protection laws and the company&apos;s
              policies, ensuring the secure handling of personal and confidential data. The
              employee will not disclose or misuse any data during or after employment, in line
              with UAE data protection regulations.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">20.</span>
            <span className="clause-title-underline">Intellectual property</span>
          </div>
          <div className="clause-content">
            <p>
              This agreement states that any intellectual property created by the Employee during
              employment belongs to the Employer. The Employee agrees to disclose, assign, and
              protect the IP, keeping it confidential. Upon termination, the Employee must return
              all related materials. The agreement remains effective after employment and is
              governed by applicable law.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">21.</span>
            <span className="clause-title-underline">Training Responsibilities</span>
          </div>
          <div className="clause-content">
            <p>
              Employee agrees to train new staff at {data.employerName}, including mentoring,
              guiding them through job duties, and assisting with training materials and ongoing
              support.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">22.</span>
            <span className="clause-title-underline">Access Control</span>
          </div>
          <div className="clause-content">
            <p>
              As part of our security measures, your access to company premises, digital systems,
              and confidential information will be granted based on your role and
              responsibilities. You are required to ensuring the protection of company assets and
              compliance with security protocols. Unauthorized access, sharing of credentials, or
              policy violations may result in disciplinary action.
            </p>
          </div>
        </div>

        <div className="clause-block">
          <div className="clause-heading">
            <span className="clause-num">23.</span>
            <span className="clause-title-underline">Acknowledgement and Signature</span>
          </div>
          <div className="clause-content">
            <p>
              The undersigned parties have executed this Agreement as of the date first written
              above, and each party has received, read, understood, acknowledged, and signed a
              copy of the Agreement for further implementation.
            </p>
          </div>
        </div>

        {/* Dual Signature Section */}
        <div className="signature-grid">
          <div className="signature-col">
            <div className="signature-heading">EMPLOYER SIGNATURE</div>
            <div className="signature-line">
              Employer Name: {data.employerNameTitleCase}
            </div>
            <div className="signature-line">Represented BY: {data.representedBy}</div>
            <div className="signature-line">Position: {data.representativePosition}</div>
          </div>

          <div className="signature-col">
            <div className="signature-heading">EMPLOYEE SIGNATURE</div>
            <div className="signature-line">
              Employee Name: <strong>{fullName}</strong>
            </div>
            <div className="signature-line signature-indented">
              <span>Position:</span>
              <strong>{positionTitle}</strong>
            </div>
            <div className="signature-line">
              Passport Number:{' '}
              <strong>{data.passportNumber.trim().toUpperCase() || '[PASSPORT NO]'}</strong>
            </div>
          </div>
        </div>
      </PageChrome>
    </div>
  );
};
