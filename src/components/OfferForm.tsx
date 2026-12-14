import React, { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  FileText,
  Settings2,
  User,
  Wallet,
} from 'lucide-react';
import {
  OfferLetterData,
  Salutation,
  calculateTotalSalary,
  composeFullName,
} from '../types/offer';

interface OfferFormProps {
  data: OfferLetterData;
  onChange: (updated: OfferLetterData) => void;
  errors: Partial<Record<keyof OfferLetterData, string>>;
}

const SALUTATIONS: { label: string; value: Salutation }[] = [
  { label: 'MR', value: 'MR' },
  { label: 'MS', value: 'MS' },
  { label: 'MRS', value: 'MRS' },
  { label: 'DR', value: 'DR' },
  { label: 'None', value: '' },
];

export const OfferForm: React.FC<OfferFormProps> = ({ data, onChange, errors }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateField = <K extends keyof OfferLetterData>(key: K, value: OfferLetterData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateNumberField = (
    key: keyof OfferLetterData,
    raw: string
  ) => {
    const parsed = raw === '' ? 0 : Math.max(0, Number(raw));
    onChange({ ...data, [key]: Number.isFinite(parsed) ? parsed : 0 });
  };

  const fullNamePreview = composeFullName(data);
  const totalSalary = calculateTotalSalary(data);

  return (
    <div className="offer-form">
      {/* 1. Document Details */}
      <section className="form-section">
        <div className="section-header">
          <FileText className="section-icon" size={18} />
          <h2>Document Details</h2>
        </div>
        <div className="form-grid two-col">
          <div className="field-group">
            <label htmlFor="agreementDate">
              Agreement Date <span className="required">*</span>
            </label>
            <input
              id="agreementDate"
              type="text"
              placeholder="e.g. 05 January 2026"
              value={data.agreementDate}
              onChange={(e) => updateField('agreementDate', e.target.value)}
              className={errors.agreementDate ? 'has-error' : ''}
            />
            {errors.agreementDate && <span className="field-error">{errors.agreementDate}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="referenceNumber">
              Reference Number <span className="required">*</span>
            </label>
            <input
              id="referenceNumber"
              type="text"
              placeholder="e.g. JG/HR/EG/0501/2026"
              value={data.referenceNumber}
              onChange={(e) => updateField('referenceNumber', e.target.value)}
              className={errors.referenceNumber ? 'has-error' : ''}
            />
            {errors.referenceNumber && (
              <span className="field-error">{errors.referenceNumber}</span>
            )}
          </div>
        </div>
      </section>

      {/* 2. Employee Information */}
      <section className="form-section">
        <div className="section-header">
          <User className="section-icon" size={18} />
          <h2>Employee Information</h2>
        </div>

        <div className="name-composer-banner">
          <span className="composer-label">Full Name in Letter:</span>
          <span className="composer-value">{fullNamePreview || '—'}</span>
        </div>

        <div className="form-grid name-grid">
          <div className="field-group">
            <label htmlFor="salutation">Title</label>
            <select
              id="salutation"
              value={data.salutation}
              onChange={(e) => updateField('salutation', e.target.value as Salutation)}
            >
              {SALUTATIONS.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="firstName">
              First Name <span className="required">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="e.g. RAHUL"
              value={data.firstName}
              onChange={(e) => updateField('firstName', e.target.value)}
              className={errors.firstName ? 'has-error' : ''}
            />
            {errors.firstName && <span className="field-error">{errors.firstName}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="secondName">Second / Middle Name</label>
            <input
              id="secondName"
              type="text"
              placeholder="e.g. KUMAR"
              value={data.secondName}
              onChange={(e) => updateField('secondName', e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="lastName">
              Last Name <span className="required">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="e.g. VERMA"
              value={data.lastName}
              onChange={(e) => updateField('lastName', e.target.value)}
              className={errors.lastName ? 'has-error' : ''}
            />
            {errors.lastName && <span className="field-error">{errors.lastName}</span>}
          </div>
        </div>

        <div className="form-grid two-col">
          <div className="field-group">
            <label htmlFor="dateOfBirth">
              Date of Birth (DOB) <span className="required">*</span>
            </label>
            <input
              id="dateOfBirth"
              type="text"
              placeholder="e.g. 15 MARCH 1995"
              value={data.dateOfBirth}
              onChange={(e) => updateField('dateOfBirth', e.target.value)}
              className={errors.dateOfBirth ? 'has-error' : ''}
            />
            {errors.dateOfBirth && <span className="field-error">{errors.dateOfBirth}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="nationality">
              Nationality <span className="required">*</span>
            </label>
            <input
              id="nationality"
              type="text"
              placeholder="e.g. INDIAN"
              value={data.nationality}
              onChange={(e) => updateField('nationality', e.target.value)}
              className={errors.nationality ? 'has-error' : ''}
            />
            {errors.nationality && <span className="field-error">{errors.nationality}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="passportNumber">
              Passport Number <span className="required">*</span>
            </label>
            <input
              id="passportNumber"
              type="text"
              placeholder="e.g. N8492014K"
              value={data.passportNumber}
              onChange={(e) => updateField('passportNumber', e.target.value)}
              className={errors.passportNumber ? 'has-error' : ''}
            />
            {errors.passportNumber && <span className="field-error">{errors.passportNumber}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="telephoneNumber">
              Telephone Number <span className="required">*</span>
            </label>
            <input
              id="telephoneNumber"
              type="tel"
              placeholder="e.g. +971 50 123 4567"
              value={data.telephoneNumber}
              onChange={(e) => updateField('telephoneNumber', e.target.value)}
              className={errors.telephoneNumber ? 'has-error' : ''}
            />
            {errors.telephoneNumber && (
              <span className="field-error">{errors.telephoneNumber}</span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="emailAddress">
              Email Address <span className="required">*</span>
            </label>
            <input
              id="emailAddress"
              type="email"
              placeholder="e.g. rahul.verma@example.com"
              value={data.emailAddress}
              onChange={(e) => updateField('emailAddress', e.target.value)}
              className={errors.emailAddress ? 'has-error' : ''}
            />
            {errors.emailAddress && <span className="field-error">{errors.emailAddress}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="address">
              Address <span className="required">*</span>
            </label>
            <input
              id="address"
              type="text"
              placeholder="e.g. UAE"
              value={data.address}
              onChange={(e) => updateField('address', e.target.value)}
              className={errors.address ? 'has-error' : ''}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>
        </div>
      </section>

      {/* 3. Position & Work Details */}
      <section className="form-section">
        <div className="section-header">
          <Briefcase className="section-icon" size={18} />
          <h2>Position & Joining Details</h2>
        </div>

        <div className="form-grid two-col">
          <div className="field-group">
            <label htmlFor="position">
              Position / Job Title <span className="required">*</span>
            </label>
            <input
              id="position"
              type="text"
              placeholder="e.g. OPERATIONS ASSOCIATE"
              value={data.position}
              onChange={(e) => updateField('position', e.target.value)}
              className={errors.position ? 'has-error' : ''}
            />
            {errors.position && <span className="field-error">{errors.position}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="reportingTo">
              Reporting To <span className="required">*</span>
            </label>
            <input
              id="reportingTo"
              type="text"
              placeholder="e.g. SUPERVISOR"
              value={data.reportingTo}
              onChange={(e) => updateField('reportingTo', e.target.value)}
              className={errors.reportingTo ? 'has-error' : ''}
            />
            {errors.reportingTo && <span className="field-error">{errors.reportingTo}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="joiningDate">
              Joining Date <span className="required">*</span>
            </label>
            <input
              id="joiningDate"
              type="text"
              placeholder="e.g. 15 January, 2026"
              value={data.joiningDate}
              onChange={(e) => updateField('joiningDate', e.target.value)}
              className={errors.joiningDate ? 'has-error' : ''}
            />
            {errors.joiningDate && <span className="field-error">{errors.joiningDate}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="workLocation">
              Base Work Location <span className="required">*</span>
            </label>
            <input
              id="workLocation"
              type="text"
              placeholder="e.g. ABU DHABI"
              value={data.workLocation}
              onChange={(e) => updateField('workLocation', e.target.value)}
              className={errors.workLocation ? 'has-error' : ''}
            />
            {errors.workLocation && <span className="field-error">{errors.workLocation}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="workingDaysPerWeek">Working Days / Week</label>
            <input
              id="workingDaysPerWeek"
              type="number"
              min={1}
              max={7}
              value={data.workingDaysPerWeek}
              onChange={(e) => updateNumberField('workingDaysPerWeek', e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="offerValidityDays">Offer Validity (Days)</label>
            <input
              id="offerValidityDays"
              type="number"
              min={1}
              max={90}
              value={data.offerValidityDays}
              onChange={(e) => updateNumberField('offerValidityDays', e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 4. Salary & Allowances */}
      <section className="form-section">
        <div className="section-header">
          <Wallet className="section-icon" size={18} />
          <h2>Salary & Allowances (AED)</h2>
        </div>

        <div className="form-grid two-col">
          <div className="field-group">
            <label htmlFor="basicSalary">Basic Salary (AED)</label>
            <input
              id="basicSalary"
              type="number"
              min={0}
              step={50}
              value={data.basicSalary}
              onChange={(e) => updateNumberField('basicSalary', e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="hraAllowance">HRA Allowance (AED)</label>
            <input
              id="hraAllowance"
              type="number"
              min={0}
              step={50}
              value={data.hraAllowance}
              onChange={(e) => updateNumberField('hraAllowance', e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="transportationAllowance">Transportation Allowance (AED)</label>
            <input
              id="transportationAllowance"
              type="number"
              min={0}
              step={50}
              value={data.transportationAllowance}
              onChange={(e) => updateNumberField('transportationAllowance', e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="otherAllowance">Other Allowance (AED)</label>
            <input
              id="otherAllowance"
              type="number"
              min={0}
              step={50}
              value={data.otherAllowance}
              onChange={(e) => updateNumberField('otherAllowance', e.target.value)}
            />
          </div>
        </div>

        <div className="salary-total-bar">
          <span>Total Monthly Compensation</span>
          <strong>AED {totalSalary}/-</strong>
        </div>
      </section>

      {/* 5. Employer & Policy Overrides */}
      <section className="form-section collapsible">
        <button
          type="button"
          className="collapse-toggle"
          onClick={() => setShowAdvanced((prev) => !prev)}
          aria-expanded={showAdvanced}
        >
          <span className="collapse-title">
            <Settings2 className="section-icon" size={18} />
            <span>Employer Signatory & Policy Terms (Optional)</span>
          </span>
          {showAdvanced ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </button>

        {showAdvanced && (
          <div className="form-grid two-col advanced-grid">
            <div className="field-group">
              <label htmlFor="representedBy">Represented By</label>
              <input
                id="representedBy"
                type="text"
                value={data.representedBy}
                onChange={(e) => updateField('representedBy', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="representativePosition">Representative Position</label>
              <input
                id="representativePosition"
                type="text"
                value={data.representativePosition}
                onChange={(e) => updateField('representativePosition', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="probationMonths">Probation Period (Months)</label>
              <input
                id="probationMonths"
                type="number"
                min={1}
                max={12}
                value={data.probationMonths}
                onChange={(e) => updateNumberField('probationMonths', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="probationReviewDays">Review Timing (Days)</label>
              <input
                id="probationReviewDays"
                type="number"
                min={1}
                max={365}
                value={data.probationReviewDays}
                onChange={(e) => updateNumberField('probationReviewDays', e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="trainingFeeRepayment">Training Fee Repayment (AED)</label>
              <input
                id="trainingFeeRepayment"
                type="number"
                min={0}
                step={100}
                value={data.trainingFeeRepayment}
                onChange={(e) => updateNumberField('trainingFeeRepayment', e.target.value)}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
