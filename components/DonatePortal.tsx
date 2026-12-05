'use client';

import { useState } from 'react';

const PRESET_AMOUNTS = [500, 1500, 3000, 5000, 10000];

const PROGRAMMES = [
  'General Welfare (Where needed most)',
  'Hearts and Hunger (Daily Meals)',
  'Pulse of Life (Medical Equipment)',
  'Little Lives (Child Healthcare)',
  'Aashritha Ashrayalayam (Future Shelter)',
  'Physiotherapy & Rehabilitation Centre (Planned)',
];

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function DonatePortal() {
  const [frequency, setFrequency] = useState<'One-time' | 'Monthly'>('One-time');
  const [selectedAmount, setSelectedAmount] = useState<number>(1500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [programme, setProgramme] = useState<string>(PROGRAMMES[0]);
  const [donor, setDonor] = useState({
    name: '',
    email: '',
    phone: '',
    pan: '',
  });
  const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const activeAmount = customAmount ? Number(customAmount) : selectedAmount;

  const loadRazorpayScript = () =>
    new Promise<boolean>((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAmount || Number.isNaN(activeAmount) || activeAmount < 100) {
      setStatus({ type: 'error', text: 'Please select or enter an amount of at least ₹100.' });
      return;
    }
    if (!donor.name.trim() || !donor.email.trim() || !donor.phone.trim()) {
      setStatus({ type: 'error', text: 'Please enter your name, email, and phone number for your 80G receipt.' });
      return;
    }

    setLoading(true);
    setStatus({ type: 'info', text: 'Connecting to secure payment gateway...' });

    try {
      const res = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: activeAmount,
          frequency,
          programme,
          ...donor,
        }),
      });
      const data = await res.json();

      if (res.ok && data.configured && data.orderId) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setStatus({
            type: 'error',
            text: 'Could not load the Razorpay checkout script. Please check your internet connection.',
          });
          setLoading(false);
          return;
        }

        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amount,
          currency: data.currency,
          name: 'Aashritha Charitable Trust',
          description: `${frequency} support · ${programme}`,
          image: '/assets/aashritha-logo.png',
          order_id: data.orderId,
          prefill: {
            name: donor.name,
            email: donor.email,
            contact: donor.phone,
          },
          notes: {
            programme,
            pan: donor.pan,
          },
          theme: {
            color: '#09285f',
          },
          handler: () => {
            setStatus({
              type: 'success',
              text: 'Thank you! Your contribution has been received. Your 80G receipt will be sent to your email.',
            });
          },
        });
        rzp.open();
      } else {
        // Gateway keys not yet configured in environment — offer clean direct WhatsApp/Email pledge
        setStatus({
          type: 'info',
          text: 'Online gateway keys are awaiting activation. Use WhatsApp or Email below to complete your contribution directly with the Trust.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to reach the payment server right now. You can use WhatsApp or Email below.',
      });
    } finally {
      setLoading(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Aashritha Charitable Trust,\nI would like to make a ${frequency} contribution of ₹${activeAmount || 0} towards "${programme}".\nName: ${donor.name || '-'}\nPhone: ${donor.phone || '-'}\nEmail: ${donor.email || '-'}${donor.pan ? `\nPAN (80G): ${donor.pan}` : ''}`
  );

  const mailtoHref = `mailto:aashrithahealth@gmail.com?subject=${encodeURIComponent(
    `[Donation Pledge] ₹${activeAmount || 0} - ${programme}`
  )}&body=${whatsappText}`;

  return (
    <div className="donate-panel reveal">
      <div className="donate-freq-tabs" role="tablist" aria-label="Donation frequency">
        {(['One-time', 'Monthly'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            role="tab"
            aria-selected={frequency === mode}
            className={`donate-freq-btn ${frequency === mode ? 'is-active' : ''}`}
            onClick={() => setFrequency(mode)}
          >
            {mode} Gift
          </button>
        ))}
      </div>

      <form onSubmit={handleDonate}>
        <div className="donate-section-label">Choose an amount (INR)</div>
        <div className="donate-amounts">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              className={`donate-amt-btn ${!customAmount && selectedAmount === amt ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedAmount(amt);
                setCustomAmount('');
              }}
            >
              ₹{amt.toLocaleString('en-IN')}
            </button>
          ))}
          <div className="donate-custom-wrap">
            <span>₹</span>
            <input
              type="number"
              min={100}
              placeholder="Other"
              aria-label="Custom donation amount in INR"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
            />
          </div>
        </div>

        <label htmlFor="donate-programme">Direct your support to</label>
        <select
          id="donate-programme"
          value={programme}
          onChange={(e) => setProgramme(e.target.value)}
        >
          {PROGRAMMES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="form-row">
          <div>
            <label htmlFor="donate-name">Full name *</label>
            <input
              id="donate-name"
              type="text"
              placeholder="Your name"
              required
              value={donor.name}
              onChange={(e) => setDonor((p) => ({ ...p, name: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="donate-phone">Phone / WhatsApp *</label>
            <input
              id="donate-phone"
              type="tel"
              placeholder="+91 ..."
              required
              value={donor.phone}
              onChange={(e) => setDonor((p) => ({ ...p, phone: e.target.value }))}
            />
          </div>
        </div>

        <div className="form-row">
          <div>
            <label htmlFor="donate-email">Email address (for receipt) *</label>
            <input
              id="donate-email"
              type="email"
              placeholder="you@example.com"
              required
              value={donor.email}
              onChange={(e) => setDonor((p) => ({ ...p, email: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="donate-pan">PAN (optional · for 80G exemption)</label>
            <input
              id="donate-pan"
              type="text"
              placeholder="ABCDE1234F"
              maxLength={10}
              style={{ textTransform: 'uppercase' }}
              value={donor.pan}
              onChange={(e) => setDonor((p) => ({ ...p, pan: e.target.value.toUpperCase() }))}
            />
          </div>
        </div>

        <div className="donate-submit-row">
          <button className="button button-blue" type="submit" disabled={loading}>
            {loading ? 'Processing…' : `Proceed to Pay ₹${(activeAmount || 0).toLocaleString('en-IN')}`}{' '}
            <span aria-hidden="true">↗</span>
          </button>
          <span className="donate-secure-badge">🔒 256-bit SSL · 80G &amp; 12A Registered</span>
        </div>

        {status && (
          <p className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
            {status.text}
          </p>
        )}

        <div className="donate-alt-actions">
          <span>Prefer direct bank / UPI transfer confirmation?</span>
          <div>
            <a
              href={`https://wa.me/919496151579?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="donate-alt-link donate-alt-wa"
            >
              Confirm via WhatsApp ↗
            </a>
            <a href={mailtoHref} className="donate-alt-link">
              Send Pledge Email ↗
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}
