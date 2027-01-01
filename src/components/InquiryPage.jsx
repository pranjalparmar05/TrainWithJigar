import { useState } from 'react';
import { PROGRAMS } from '../data/portfolioData';
import { ArrowRightIcon, CheckIcon, ChevronLeftIcon } from './Icons';

const WHATSAPP_NUMBER = '918401859710';

export default function InquiryPage({ initialPlan, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    plan: initialPlan || PROGRAMS[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedProgramObj = PROGRAMS.find((p) => p.title === formData.plan);

  const buildWhatsAppUrl = () => {
    const planText = selectedProgramObj
      ? `${selectedProgramObj.title} (${selectedProgramObj.price} ${selectedProgramObj.unit})`
      : formData.plan;

    const lines = [
      'Hello Coach Jigar, I would like to inquire about coaching:',
      '',
      `*Name:* ${formData.name.trim()}`,
      `*Email:* ${formData.email.trim()}`,
      `*Plan:* ${planText}`,
    ];

    if (formData.message.trim()) {
      lines.push(`*Message:* ${formData.message.trim()}`);
    }

    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    const whatsappUrl = buildWhatsAppUrl();
    setSubmitted(true);
    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!win) {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <div className="inquiry-page" role="dialog" aria-modal="true" aria-label="Program Inquiry">
      <div className="container inquiry-container">
        <button type="button" className="inquiry-back-btn" onClick={onClose}>
          <ChevronLeftIcon size={18} />
          <span>Back to Portfolio</span>
        </button>

        <div className="inquiry-card">
          <div className="inquiry-header">
            <div className="section-eyebrow">Program Inquiry</div>
            <h1 className="inquiry-title">Start Your Transformation</h1>
            {selectedProgramObj && (
              <div className="inquiry-plan-pill">
                <span>Selected: {selectedProgramObj.title}</span>
                <strong>
                  {selectedProgramObj.price} {selectedProgramObj.unit}
                </strong>
              </div>
            )}
          </div>

          {submitted ? (
            <div className="booking-success">
              <div className="inquiry-check-circle">
                <CheckIcon size={24} />
              </div>
              <h3>Inquiry Confirmed!</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>
                Thank you, <strong>{formData.name}</strong>! Your inquiry for{' '}
                <strong>{formData.plan}</strong> is ready in WhatsApp.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Open WhatsApp <ArrowRightIcon size={18} />
                </a>
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Back to Home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="inquiry-form">
              <div className="booking-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="inq-name">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="inq-email">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="inq-plan">
                  Selected Plan *
                </label>
                <select
                  id="inq-plan"
                  className="form-select"
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title} — {p.price} {p.unit}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="inq-message">
                  Message
                </label>
                <textarea
                  id="inq-message"
                  rows="4"
                  placeholder="Tell Jigar about your fitness goals, experience, or preferred training time..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="inquiry-actions">
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirm &amp; Send <ArrowRightIcon size={18} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
