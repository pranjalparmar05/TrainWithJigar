import { useState } from 'react';
import studioImg from '../assets/jigar-studio.jpg';
import { PROGRAMS, TRAINER_PROFILE } from '../data/portfolioData';
import { ArrowRightIcon, ClockIcon, MapPinIcon } from './Icons';

export default function BookingSection({ selectedProgram }) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    program: selectedProgram || PROGRAMS[0].title,
    slot: 'Morning (6 AM – 10 AM)',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Start Today</div>
          <h2 className="section-title">Book Your Free Assessment</h2>
          <p className="section-subtitle">
            Lock in a 20-minute movement &amp; goal consultation with Jigar—in-studio in Mumbai or via video call.
          </p>
        </div>

        <div className="contact-grid">
          <div className="studio-card">
            <img
              src={studioImg}
              alt="IronCore Performance Studio equipment"
              className="studio-card-img"
            />
            <div className="studio-card-body">
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', letterSpacing: '0.03em' }}>
                  Train With Jigar
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  Limited 1-on-1 studio slots available each month to ensure hands-on coaching quality.
                </p>
              </div>

              <div className="contact-detail">
                <MapPinIcon />
                <span>{TRAINER_PROFILE.location}</span>
              </div>

              <div className="contact-detail">
                <ClockIcon />
                <span>{TRAINER_PROFILE.hours}</span>
              </div>

              <div
                style={{
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  color: 'var(--accent)',
                }}
              >
                <a href={TRAINER_PROFILE.instagram} target="_blank" rel="noreferrer">
                  Instagram: {TRAINER_PROFILE.handle}
                </a>
                <a href={TRAINER_PROFILE.youtube} target="_blank" rel="noreferrer">
                  YouTube: @jp_Barot_fitness
                </a>
              </div>
            </div>
          </div>

          <div className="booking-form">
            {submitted ? (
              <div className="booking-success">
                <h3>Session Request Received</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Thanks, <strong>{formData.name}</strong>! Jigar will reach out via{' '}
                  <strong>{formData.contact}</strong> within 24 hours to confirm your{' '}
                  <strong>{formData.program}</strong> consultation ({formData.slot}).
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData((prev) => ({ ...prev, name: '', contact: '', notes: '' }));
                  }}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '18px' }}>
                <div className="booking-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-name">Full Name *</label>
                    <input
                      id="book-name"
                      type="text"
                      required
                      placeholder="e.g. Kabir Sharma"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-contact">Phone or Email *</label>
                    <input
                      id="book-contact"
                      type="text"
                      required
                      placeholder="+91 98xxx xxxxx"
                      className="form-input"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                </div>

                <div className="booking-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-program">Program Interest</label>
                    <select
                      id="book-program"
                      className="form-select"
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title} ({p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-slot">Preferred Time</label>
                    <select
                      id="book-slot"
                      className="form-select"
                      value={formData.slot}
                      onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                    >
                      <option>Morning (6 AM – 10 AM)</option>
                      <option>Midday (11 AM – 3 PM)</option>
                      <option>Evening (5 PM – 9 PM)</option>
                      <option>Online Video Consult</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="book-notes">Your Goal &amp; Experience</label>
                  <textarea
                    id="book-notes"
                    rows="3"
                    placeholder="Share your target weight, current training routine, or any past injuries..."
                    className="form-textarea"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Request Free Consultation <ArrowRightIcon />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
