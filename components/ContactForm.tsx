'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

type TabKey = 'enquiry' | 'volunteer' | 'csr';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabKey>('enquiry');
  const [status, setStatus] = useState('');

  const [enquiry, setEnquiry] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  });

  const [volunteer, setVolunteer] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Kozhikode',
    area: 'Hearts and Hunger (Daily Meal Service)',
    availability: 'Weekends',
    notes: '',
  });

  const [csr, setCsr] = useState({
    company: '',
    contactName: '',
    designation: '',
    email: '',
    phone: '',
    focus: 'Hearts and Hunger (Food Security)',
    budget: '₹1L – ₹5L',
    message: '',
  });

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'volunteer' || tabParam === 'csr' || tabParam === 'enquiry') {
      setActiveTab(tabParam);
    }
    const topicParam = searchParams.get('topic');
    if (topicParam) {
      setEnquiry((prev) => ({ ...prev, topic: topicParam }));
    }
  }, [searchParams]);

  const openMailAndStatus = (subjectText: string, bodyText: string) => {
    setStatus('Opening your email client with the filled details...');
    window.location.href = `mailto:aashrithahealth@gmail.com?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.name || !enquiry.email || !enquiry.topic || !enquiry.message) {
      setStatus('Please fill in all required fields.');
      return;
    }
    openMailAndStatus(
      `[Aashritha Enquiry] ${enquiry.topic}`,
      `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || 'Not provided'}\nTopic: ${enquiry.topic}\n\nMessage:\n${enquiry.message}`
    );
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteer.name || !volunteer.email || !volunteer.phone) {
      setStatus('Please fill in your name, email, and phone number.');
      return;
    }
    openMailAndStatus(
      `[Volunteer Registration] ${volunteer.name} - ${volunteer.area}`,
      `VOLUNTEER REGISTRATION\n\nFull Name: ${volunteer.name}\nEmail: ${volunteer.email}\nPhone: ${volunteer.phone}\nCity / Area: ${volunteer.city}\nPreferred Programme: ${volunteer.area}\nAvailability: ${volunteer.availability}\n\nSkills / Notes:\n${volunteer.notes || 'None specified'}`
    );
  };

  const handleCsrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csr.company || !csr.contactName || !csr.email || !csr.phone) {
      setStatus('Please fill in your company name, contact person, email, and phone.');
      return;
    }
    openMailAndStatus(
      `[CSR Partnership Enquiry] ${csr.company} - ${csr.focus}`,
      `CSR PARTNERSHIP ENQUIRY\n\nCompany / Organisation: ${csr.company}\nContact Person: ${csr.contactName}${csr.designation ? ` (${csr.designation})` : ''}\nCorporate Email: ${csr.email}\nPhone: ${csr.phone}\nFocus Programme: ${csr.focus}\nEstimated Contribution: ${csr.budget}\n\nProposal / Message:\n${csr.message || 'Looking to discuss a CSR collaboration.'}`
    );
  };

  const whatsappSummary =
    activeTab === 'volunteer'
      ? `Hello Aashritha Charitable Trust, I would like to register as a volunteer (${volunteer.area}, ${volunteer.availability}). Name: ${volunteer.name || '-'}`
      : activeTab === 'csr'
      ? `Hello Aashritha Charitable Trust, we would like to discuss a CSR partnership for ${csr.company || 'our organisation'} (${csr.focus}). Contact: ${csr.contactName || '-'}`
      : `Hello Aashritha Charitable Trust, I have an enquiry regarding ${enquiry.topic || 'your programmes'}. Name: ${enquiry.name || '-'}`;

  return (
    <div className="contact-form-panel reveal">
      <div className="form-tabs" role="tablist" aria-label="Enquiry types">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'enquiry'}
          className={`form-tab-btn ${activeTab === 'enquiry' ? 'is-active' : ''}`}
          onClick={() => {
            setActiveTab('enquiry');
            setStatus('');
          }}
        >
          Donor &amp; General
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'volunteer'}
          className={`form-tab-btn ${activeTab === 'volunteer' ? 'is-active' : ''}`}
          onClick={() => {
            setActiveTab('volunteer');
            setStatus('');
          }}
        >
          Volunteer Registration
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'csr'}
          className={`form-tab-btn ${activeTab === 'csr' ? 'is-active' : ''}`}
          onClick={() => {
            setActiveTab('csr');
            setStatus('');
          }}
        >
          CSR Partnership
        </button>
      </div>

      {activeTab === 'enquiry' && (
        <>
          <div className="form-heading">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Donor &amp; General Enquiry
            </p>
            <h3>How can we help?</h3>
            <p>Ask about donations, 80G receipts, medical equipment, or trust programmes.</p>
          </div>

          <form id="contact-form" onSubmit={handleEnquirySubmit}>
            <label htmlFor="contact-name">Your name *</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Name"
              required
              value={enquiry.name}
              onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
            />

            <div className="form-row">
              <div>
                <label htmlFor="contact-email">Email address *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={enquiry.email}
                  onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="contact-phone">Phone (optional)</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your number"
                  value={enquiry.phone}
                  onChange={(e) => setEnquiry((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
            </div>

            <label htmlFor="contact-topic">What would you like to discuss? *</label>
            <select
              id="contact-topic"
              name="topic"
              required
              value={enquiry.topic}
              onChange={(e) => setEnquiry((p) => ({ ...p, topic: e.target.value }))}
            >
              <option value="" disabled>
                Select a topic
              </option>
              <option value="Donor enquiry & 80G tax receipt">Donor enquiry &amp; 80G tax receipt</option>
              <option value="Food distribution">Food distribution</option>
              <option value="Medical equipment support">Medical equipment support</option>
              <option value="Little Lives child healthcare">Little Lives child healthcare</option>
              <option value="Community welfare or health camps">Community welfare or health camps</option>
              <option value="Other enquiry">Other enquiry</option>
            </select>

            <label htmlFor="contact-message">Your message *</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Write a short message"
              required
              value={enquiry.message}
              onChange={(e) => setEnquiry((p) => ({ ...p, message: e.target.value }))}
            ></textarea>

            <div className="form-submit-actions">
              <button className="button button-blue" type="submit">
                Send via Email <span aria-hidden="true">↗</span>
              </button>
              <a
                className="form-wa-btn"
                href={`https://wa.me/919496151579?text=${encodeURIComponent(whatsappSummary)}`}
                target="_blank"
                rel="noreferrer"
              >
                Send via WhatsApp ↗
              </a>
            </div>
          </form>
        </>
      )}

      {activeTab === 'volunteer' && (
        <>
          <div className="form-heading">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Join as a Volunteer
            </p>
            <h3>Volunteer Registration</h3>
            <p>Stand with Rani and our community volunteers across Kozhikode and Kerala.</p>
          </div>

          <form id="volunteer-form" onSubmit={handleVolunteerSubmit}>
            <label htmlFor="vol-name">Full name *</label>
            <input
              id="vol-name"
              type="text"
              placeholder="Your full name"
              required
              value={volunteer.name}
              onChange={(e) => setVolunteer((p) => ({ ...p, name: e.target.value }))}
            />

            <div className="form-row">
              <div>
                <label htmlFor="vol-email">Email address *</label>
                <input
                  id="vol-email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={volunteer.email}
                  onChange={(e) => setVolunteer((p) => ({ ...p, email: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="vol-phone">Phone / WhatsApp *</label>
                <input
                  id="vol-phone"
                  type="tel"
                  placeholder="+91 ..."
                  required
                  value={volunteer.phone}
                  onChange={(e) => setVolunteer((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="vol-city">City / Locality</label>
                <input
                  id="vol-city"
                  type="text"
                  placeholder="Kozhikode"
                  value={volunteer.city}
                  onChange={(e) => setVolunteer((p) => ({ ...p, city: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="vol-avail">Availability</label>
                <select
                  id="vol-avail"
                  value={volunteer.availability}
                  onChange={(e) => setVolunteer((p) => ({ ...p, availability: e.target.value }))}
                >
                  <option value="Weekdays (Mon–Sat)">Weekdays (Mon–Sat)</option>
                  <option value="Weekends">Weekends</option>
                  <option value="Event / Camp Basis">Event / Camp Basis</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>

            <label htmlFor="vol-area">Preferred area of service</label>
            <select
              id="vol-area"
              value={volunteer.area}
              onChange={(e) => setVolunteer((p) => ({ ...p, area: e.target.value }))}
            >
              <option value="Hearts and Hunger (Daily Meal Service)">Hearts and Hunger (Daily Meal Service)</option>
              <option value="Pulse of Life (Medical Equipment Support)">Pulse of Life (Medical Equipment Support)</option>
              <option value="Little Lives (Child Healthcare)">Little Lives (Child Healthcare)</option>
              <option value="Community Health & Eye Camps">Community Health &amp; Eye Camps</option>
              <option value="Coordination, Media & Administration">Coordination, Media &amp; Administration</option>
            </select>

            <label htmlFor="vol-notes">Skills, experience, or message</label>
            <textarea
              id="vol-notes"
              rows={3}
              placeholder="Tell us a little about how you would like to help"
              value={volunteer.notes}
              onChange={(e) => setVolunteer((p) => ({ ...p, notes: e.target.value }))}
            ></textarea>

            <div className="form-submit-actions">
              <button className="button button-blue" type="submit">
                Submit Registration <span aria-hidden="true">↗</span>
              </button>
              <a
                className="form-wa-btn"
                href={`https://wa.me/919496151579?text=${encodeURIComponent(whatsappSummary)}`}
                target="_blank"
                rel="noreferrer"
              >
                Register via WhatsApp ↗
              </a>
            </div>
          </form>
        </>
      )}

      {activeTab === 'csr' && (
        <>
          <div className="form-heading">
            <p className="eyebrow">
              <span className="eyebrow-dot"></span> Corporate Social Responsibility
            </p>
            <h3>CSR Partnership Enquiry</h3>
            <p>
              CSR-ready compliance: <strong>Reg. 189/2017 · 80G · 12A · FCRA · NITI Aayog · MSME · LEI · PAN · TAN</strong>
            </p>
          </div>

          <form id="csr-form" onSubmit={handleCsrSubmit}>
            <label htmlFor="csr-company">Company / Organisation name *</label>
            <input
              id="csr-company"
              type="text"
              placeholder="Organisation name"
              required
              value={csr.company}
              onChange={(e) => setCsr((p) => ({ ...p, company: e.target.value }))}
            />

            <div className="form-row">
              <div>
                <label htmlFor="csr-contact">Contact person *</label>
                <input
                  id="csr-contact"
                  type="text"
                  placeholder="Full name"
                  required
                  value={csr.contactName}
                  onChange={(e) => setCsr((p) => ({ ...p, contactName: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="csr-role">Designation</label>
                <input
                  id="csr-role"
                  type="text"
                  placeholder="CSR Lead / HR / Director"
                  value={csr.designation}
                  onChange={(e) => setCsr((p) => ({ ...p, designation: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="csr-email">Corporate email *</label>
                <input
                  id="csr-email"
                  type="email"
                  placeholder="name@company.com"
                  required
                  value={csr.email}
                  onChange={(e) => setCsr((p) => ({ ...p, email: e.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="csr-phone">Phone / WhatsApp *</label>
                <input
                  id="csr-phone"
                  type="tel"
                  placeholder="+91 ..."
                  required
                  value={csr.phone}
                  onChange={(e) => setCsr((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="csr-focus">CSR focus area</label>
                <select
                  id="csr-focus"
                  value={csr.focus}
                  onChange={(e) => setCsr((p) => ({ ...p, focus: e.target.value }))}
                >
                  <option value="Hearts and Hunger (Food Security)">Hearts and Hunger (Food Security)</option>
                  <option value="Pulse of Life (Medical Equipment)">Pulse of Life (Medical Equipment)</option>
                  <option value="Little Lives (Child Healthcare)">Little Lives (Child Healthcare)</option>
                  <option value="Aashritha Ashrayalayam (Elderly Home Project)">Aashritha Ashrayalayam (Elderly Home Project)</option>
                  <option value="Physiotherapy & Rehabilitation Centre Project">Physiotherapy &amp; Rehab Centre Project</option>
                  <option value="Dedicated Food Shelter Project">Dedicated Food Shelter Project</option>
                </select>
              </div>
              <div>
                <label htmlFor="csr-budget">Estimated CSR support</label>
                <select
                  id="csr-budget"
                  value={csr.budget}
                  onChange={(e) => setCsr((p) => ({ ...p, budget: e.target.value }))}
                >
                  <option value="Under ₹1L">Under ₹1L</option>
                  <option value="₹1L – ₹5L">₹1L – ₹5L</option>
                  <option value="₹5L – ₹15L">₹5L – ₹15L</option>
                  <option value="₹15L+">₹15L+</option>
                  <option value="In-kind / Equipment Sponsorship">In-kind / Equipment Sponsorship</option>
                </select>
              </div>
            </div>

            <label htmlFor="csr-message">Partnership goals or requirements</label>
            <textarea
              id="csr-message"
              rows={3}
              placeholder="Share your CSR timeline, focus, or documentation needs"
              value={csr.message}
              onChange={(e) => setCsr((p) => ({ ...p, message: e.target.value }))}
            ></textarea>

            <div className="form-submit-actions">
              <button className="button button-blue" type="submit">
                Send CSR Enquiry <span aria-hidden="true">↗</span>
              </button>
              <a
                className="form-wa-btn"
                href={`https://wa.me/919496151579?text=${encodeURIComponent(whatsappSummary)}`}
                target="_blank"
                rel="noreferrer"
              >
                Connect on WhatsApp ↗
              </a>
            </div>
          </form>
        </>
      )}

      <p className="form-note">
        You can submit via your email app or send directly over WhatsApp (+91 94961 51579).
      </p>
      {status && (
        <p className="form-status" id="form-status" role="status" aria-live="polite">
          {status}
        </p>
      )}
    </div>
  );
}
