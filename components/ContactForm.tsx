'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, topic, message } = formData;
    if (!name || !email || !topic || !message) {
      setStatus('Please fill in all required fields.');
      return;
    }

    const subject = encodeURIComponent(`[Aashritha Enquiry] ${topic || 'General enquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nTopic: ${topic}\n\nMessage:\n${message}`
    );

    setStatus('Opening your email client to send the enquiry...');
    window.location.href = `mailto:aashrithahealth@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-form-panel reveal">
      <div className="form-heading">
        <p className="eyebrow">
          <span className="eyebrow-dot"></span> Send an enquiry
        </p>
        <h3>How can we help?</h3>
        <p>This form opens an email draft addressed to the Trust.</p>
      </div>

      <form id="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <div className="form-row">
          <div>
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={formData.email}
              onChange={handleChange}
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
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </div>

        <label htmlFor="contact-topic">What would you like to discuss?</label>
        <select
          id="contact-topic"
          name="topic"
          required
          value={formData.topic}
          onChange={handleChange}
        >
          <option value="" disabled>
            Select a topic
          </option>
          <option value="Food distribution">Food distribution</option>
          <option value="Medical equipment support">Medical equipment support</option>
          <option value="Little Lives child healthcare">Little Lives child healthcare</option>
          <option value="Community welfare or health camps">Community welfare or health camps</option>
          <option value="Volunteering">Volunteering</option>
          <option value="Donation or partnership">Donation or partnership</option>
          <option value="Other enquiry">Other enquiry</option>
        </select>

        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Write a short message"
          required
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button className="button button-blue" type="submit">
          Prepare email <span aria-hidden="true">↗</span>
        </button>
        <p className="form-note">
          Your email app will open with the details you entered. Nothing is sent until you choose to send it.
        </p>
        {status && (
          <p className="form-status" id="form-status" role="status" aria-live="polite">
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
