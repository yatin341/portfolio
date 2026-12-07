import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const EMAIL = 'yatinjangra97@gmail.com';
const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'b90ea6f4-6ff0-4d68-a781-5fb3a027a44d';
const NTFY_TOPIC =
  import.meta.env.VITE_NTFY_TOPIC || 'yatin-portfolio-b90ea6f4';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/yatin341' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yatin-jangra-43412341a/' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/yatinjangra97' },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const subjectText = `Portfolio Inquiry from ${form.name || 'Visitor'}`;
  const bodyText = `Name: ${form.name || '-'}\nEmail: ${form.email || '-'}\n\n${form.message || ''}`;

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    EMAIL
  )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  const mailtoFallback = `mailto:${EMAIL}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(bodyText)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSending(true);
    setError('');
    setStatusNote('');

    try {
      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: subjectText,
            replyto: form.email,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms delivery failed.');
        }
        setStatusNote(`Delivered directly to ${EMAIL}.`);
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
            _subject: subjectText,
            _replyto: form.email,
            _captcha: 'false',
          }),
        });

        const data = await res.json().catch(() => ({}));
        const rawMsg = String(data.message || '');
        if (!res.ok || data.success === false || data.success === 'false') {
          if (rawMsg.toLowerCase().includes('activat')) {
            throw new Error(
              `FormSubmit sent an activation email to ${EMAIL} (check Inbox/Spam and click Activate once), or use "Send via Gmail" right now.`
            );
          }
          throw new Error(rawMsg || 'Direct form delivery failed.');
        }

        setStatusNote(
          `Sent to ${EMAIL}. (If this is your first submission from a live domain, check Gmail Inbox/Spam for the 1-time FormSubmit activation email.)`
        );
      }

      // Send instant mobile push notification via ntfy.sh (non-blocking CORS-simple POST)
      if (NTFY_TOPIC) {
        fetch(`https://ntfy.sh/${encodeURIComponent(NTFY_TOPIC)}`, {
          method: 'POST',
          body: `New Portfolio Message from ${form.name} (${form.email}):\n${form.message}`,
        }).catch(() => {});
      }

      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      const msg = String(err?.message || '');
      const isNetworkOrCors =
        err instanceof TypeError || msg.toLowerCase().includes('failed to fetch');

      if (isNetworkOrCors) {
        // Fallback smoothly to Gmail compose so the visitor's message is never lost on localhost/ad-blockers
        window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
        setError(
          `Background form API was blocked on this connection (localhost / ad-blocker / file://). Gmail has been opened with your message pre-filled for ${EMAIL} — or add a free Web3Forms key in .env (VITE_WEB3FORMS_KEY) for silent delivery.`
        );
      } else {
        setError(
          msg ||
            `Direct delivery is unavailable here — click "Send via Gmail" below to send straight to ${EMAIL}.`
        );
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        zIndex: 5,
        backgroundColor: '#0a0a0c',
        color: '#f5f5f7',
        padding: '96px clamp(20px, 4vw, 48px) 56px',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <ScrollReveal yOffset={32}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '48px',
              alignItems: 'start',
            }}
          >
          {/* Left editorial block */}
          <div>
            <p
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'rgba(245, 245, 247, 0.55)',
                marginBottom: '14px',
              }}
            >
              Contact · Yatin Jangra
            </p>
            <h2
              style={{
                fontSize: 'clamp(36px, 4.8vw, 58px)',
                fontWeight: 400,
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                marginBottom: '20px',
              }}
            >
              Let’s build{' '}
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                together.
              </span>
            </h2>
            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.65,
                color: 'rgba(245, 245, 247, 0.68)',
                maxWidth: '470px',
                marginBottom: '28px',
              }}
            >
              Open to AI/ML Engineer roles, Generative AI &amp; FastAPI development,
              computer vision projects, and collaborative software engineering.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '22px' }}>
              <a
                href={`mailto:${EMAIL}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#ffffff',
                  color: '#0b0b0d',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 550,
                }}
              >
                <Mail size={16} />
                <span>{EMAIL}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  padding: '12px 18px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13.5px',
                    color: 'rgba(245, 245, 247, 0.82)',
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Right interactive message card */}
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {submitted ? (
              <div style={{ padding: '20px 0', textAlign: 'center' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    backgroundColor: '#ffffff',
                    color: '#0a0a0c',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '14px',
                  }}
                >
                  <Check size={20} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '8px' }}>
                  Message submitted
                </h3>
                <p
                  style={{
                    fontSize: '13.5px',
                    lineHeight: 1.55,
                    color: 'rgba(245,245,247,0.72)',
                    marginBottom: '18px',
                    maxWidth: '420px',
                    marginInline: 'auto',
                  }}
                >
                  {statusNote}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{
                    fontSize: '13px',
                    color: '#ffffff',
                    textDecoration: 'underline',
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      color: '#ffffff',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      color: '#ffffff',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                </div>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your AI/ML project or role..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    color: '#ffffff',
                    fontSize: '14px',
                    resize: 'vertical',
                    outline: 'none',
                    fontFamily: 'inherit',
                  }}
                />
                {error && (
                  <div
                    style={{
                      fontSize: '13px',
                      lineHeight: 1.5,
                      color: '#fca5a5',
                      backgroundColor: 'rgba(239, 68, 68, 0.08)',
                      border: '1px solid rgba(239, 68, 68, 0.25)',
                      borderRadius: '10px',
                      padding: '10px 12px',
                    }}
                  >
                    {error}
                  </div>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                  <button
                    type="submit"
                    disabled={sending}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#ffffff',
                      color: '#0b0b0d',
                      padding: '12px 22px',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: 550,
                      opacity: sending ? 0.7 : 1,
                      cursor: sending ? 'wait' : 'pointer',
                    }}
                  >
                    <span>{sending ? 'Sending...' : 'Send Message'}</span>
                    <Send size={15} />
                  </button>

                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      color: '#f5f5f7',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      padding: '12px 18px',
                      borderRadius: '10px',
                      fontSize: '13.5px',
                      fontWeight: 500,
                    }}
                  >
                    <span>Send via Gmail</span>
                    <ArrowUpRight size={14} />
                  </a>

                  <a
                    href={mailtoFallback}
                    style={{
                      fontSize: '12.5px',
                      color: 'rgba(245, 245, 247, 0.55)',
                      marginLeft: '4px',
                      textDecoration: 'underline',
                    }}
                  >
                    Mail App
                  </a>
                </div>
              </>
            )}
          </form>
        </div>
        </ScrollReveal>

        {/* Footer */}
        <footer
          style={{
            marginTop: '76px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '13px',
            color: 'rgba(245, 245, 247, 0.48)',
          }}
        >
          <span>© {new Date().getFullYear()} Yatin Jangra · AI/ML Engineer</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
