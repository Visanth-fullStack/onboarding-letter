import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  FileCheck2,
  PenLine,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { DocumentPreview } from './components/DocumentPreview';
import { OfferForm } from './components/OfferForm';
import { generateOfferPdf } from './pdf/generateOfferPdf';
import {
  EMPTY_OFFER_DATA,
  OfferLetterData,
  SAMPLE_OFFER_DATA,
  buildPdfFilename,
} from './types/offer';

const REQUIRED_FIELDS: { key: keyof OfferLetterData; label: string }[] = [
  { key: 'agreementDate', label: 'Agreement Date' },
  { key: 'referenceNumber', label: 'Reference Number' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'dateOfBirth', label: 'Date of Birth' },
  { key: 'nationality', label: 'Nationality' },
  { key: 'passportNumber', label: 'Passport Number' },
  { key: 'telephoneNumber', label: 'Telephone Number' },
  { key: 'emailAddress', label: 'Email Address' },
  { key: 'address', label: 'Address' },
  { key: 'position', label: 'Position' },
  { key: 'reportingTo', label: 'Reporting To' },
  { key: 'joiningDate', label: 'Joining Date' },
  { key: 'workLocation', label: 'Work Location' },
];

export function App() {
  const [formData, setFormData] = useState<OfferLetterData>(SAMPLE_OFFER_DATA);
  const [errors, setErrors] = useState<Partial<Record<keyof OfferLetterData, string>>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');
  const [previewScale, setPreviewScale] = useState<number>(0.82);

  const handleFormChange = (updated: OfferLetterData) => {
    setFormData(updated);
    if (statusMessage?.type === 'error') {
      setStatusMessage(null);
    }
    // Clear field error as user edits
    if (Object.keys(errors).length > 0) {
      const nextErrors = { ...errors };
      for (const { key } of REQUIRED_FIELDS) {
        if (String(updated[key] ?? '').trim() !== '') {
          delete nextErrors[key];
        }
      }
      setErrors(nextErrors);
    }
  };

  const validate = (data: OfferLetterData): Partial<Record<keyof OfferLetterData, string>> => {
    const nextErrors: Partial<Record<keyof OfferLetterData, string>> = {};
    for (const { key, label } of REQUIRED_FIELDS) {
      const val = String(data[key] ?? '').trim();
      if (!val) {
        nextErrors[key] = `${label} is required`;
      }
    }
    if (data.emailAddress.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.emailAddress.trim())) {
      nextErrors.emailAddress = 'Enter a valid email address';
    }
    return nextErrors;
  };

  const handleDownloadPdf = async () => {
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMobileTab('form');
      setStatusMessage({
        type: 'error',
        text: `Please complete ${Object.keys(validationErrors).length} required field(s) highlighted below before downloading.`,
      });
      return;
    }

    setErrors({});
    setIsGenerating(true);
    setStatusMessage(null);
    try {
      await generateOfferPdf(formData);
      setStatusMessage({
        type: 'success',
        text: `Downloaded ${buildPdfFilename(formData)} (3 pages, A4).`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to generate PDF.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleLoadSample = () => {
    setFormData(SAMPLE_OFFER_DATA);
    setErrors({});
    setStatusMessage({ type: 'success', text: 'Loaded template sample data.' });
  };

  const handleReset = () => {
    setFormData(EMPTY_OFFER_DATA);
    setErrors({});
    setStatusMessage(null);
  };

  return (
    <div className="portal-shell">
      {/* Top Action Header */}
      <header className="portal-topbar">
        <div className="topbar-brand">
          <div className="brand-badge">
            <FileCheck2 size={20} />
          </div>
          <div>
            <h1>Just Group — Job Offer Letter Portal</h1>
            <p>Fill customizable fields, preview all 3 pages live, and export to PDF</p>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleLoadSample}
            title="Fill with sample template values"
          >
            <Sparkles size={16} />
            <span>Sample Data</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleReset}
            title="Clear form fields"
          >
            <RotateCcw size={16} />
            <span>Clear</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownloadPdf}
            disabled={isGenerating}
          >
            <Download size={16} />
            <span>{isGenerating ? 'Generating PDF...' : 'Download PDF'}</span>
          </button>
        </div>
      </header>

      {/* Status Banner */}
      {statusMessage && (
        <div className={`status-banner ${statusMessage.type}`} role="status">
          {statusMessage.type === 'error' ? (
            <AlertCircle size={16} />
          ) : (
            <CheckCircle2 size={16} />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Mobile View Switcher */}
      <div className="mobile-tabs">
        <button
          type="button"
          className={`mobile-tab ${mobileTab === 'form' ? 'active' : ''}`}
          onClick={() => setMobileTab('form')}
        >
          <PenLine size={15} />
          <span>Edit Form</span>
        </button>
        <button
          type="button"
          className={`mobile-tab ${mobileTab === 'preview' ? 'active' : ''}`}
          onClick={() => setMobileTab('preview')}
        >
          <Eye size={15} />
          <span>Live Preview (3 Pages)</span>
        </button>
      </div>

      {/* Main Split Workspace */}
      <main className="portal-workspace">
        <aside className={`form-pane ${mobileTab === 'form' ? 'mobile-visible' : 'mobile-hidden'}`}>
          <OfferForm data={formData} onChange={handleFormChange} errors={errors} />
        </aside>

        <section
          className={`preview-pane ${mobileTab === 'preview' ? 'mobile-visible' : 'mobile-hidden'}`}
        >
          <div className="preview-toolbar">
            <span className="preview-label">Live Document Preview · A4 (3 Pages)</span>
            <div className="zoom-controls">
              <button
                type="button"
                className="zoom-btn"
                onClick={() => setPreviewScale((s) => Math.max(0.5, Number((s - 0.1).toFixed(2))))}
                aria-label="Zoom out"
              >
                <ZoomOut size={15} />
              </button>
              <span className="zoom-value">{Math.round(previewScale * 100)}%</span>
              <button
                type="button"
                className="zoom-btn"
                onClick={() => setPreviewScale((s) => Math.min(1.15, Number((s + 0.1).toFixed(2))))}
                aria-label="Zoom in"
              >
                <ZoomIn size={15} />
              </button>
            </div>
          </div>

          <div className="preview-scroll-area">
            <div
              className="preview-scale-wrapper"
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top center',
                height: `${previewScale * 3 * 1123 + previewScale * 48}px`,
              }}
            >
              <DocumentPreview data={formData} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
