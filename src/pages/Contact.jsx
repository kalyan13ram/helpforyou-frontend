import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // In production, wire this to your backend or a service like Formspree
    await new Promise(r => setTimeout(r, 800));
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - HelpForYou</title>
        <meta name="description" content="Contact the HelpForYou team. Get support, report a bug, or suggest a new feature for our free PDF and AI tools." />
        <link rel="canonical" href="https://yourdomain.com/contact" />
      </Helmet>
      <div className="legal-page">
        <h1>Contact Us</h1>
        <p style={{ color: '#64748b', marginBottom: 32 }}>
          Have a question, found a bug, or want to suggest a new tool? Send us a message and we'll get back to you within 24 hours.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#374151' }}>Name *</label>
              <input
                required
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }}
                placeholder="Jane Smith"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#374151' }}>Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }}
                placeholder="jane@example.com"
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#374151' }}>Subject *</label>
            <select
              required
              value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14 }}
            >
              <option value="">Select a topic</option>
              <option value="support">Tool not working</option>
              <option value="feature">Feature request</option>
              <option value="bug">Bug report</option>
              <option value="partnership">Partnership</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: '#374151' }}>Message *</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8, fontSize: 14, resize: 'vertical' }}
              placeholder="Describe your issue or question in detail..."
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            style={{
              background: '#2563eb', color: '#fff', border: 'none', padding: '12px 28px',
              borderRadius: 8, fontWeight: 600, fontSize: 15, cursor: sending ? 'not-allowed' : 'pointer',
              opacity: sending ? 0.7 : 1, alignSelf: 'flex-start',
            }}
          >
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <div style={{ marginTop: 40, padding: 20, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, maxWidth: 560 }}>
          <h3 style={{ marginBottom: 8 }}>Other ways to reach us</h3>
          <p style={{ fontSize: 14, margin: 0 }}>
            Email: <a href="mailto:support@yourdomain.com" style={{ color: '#2563eb' }}>support@yourdomain.com</a>
            <br />Response time: usually within 24 hours on business days.
          </p>
        </div>
      </div>
    </>
  );
}
