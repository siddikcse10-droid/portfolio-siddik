import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject line.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write your message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters.';
  }

  return errors;
}

export function Contact({ onNotify }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    setDraftReady(false);

    if (touched[name]) {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    // Do not pretend a message was delivered — no backend mail service is connected.
    setDraftReady(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Hi Siddik,\n\n${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PROFILE.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      onNotify?.({
        type: 'success',
        title: 'Message Copied',
        message: 'Your validated message draft has been copied to the clipboard.',
      });
      setTimeout(() => setCopied(false), 2600);
    } catch {
      onNotify?.({
        type: 'warning',
        title: 'Clipboard Unavailable',
        message: 'Please copy the message text manually or use the Open in Email App button.',
      });
    }
  };

  return (
    <section id="contact" className="section section-divider" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal className="section-header">
          <p className="section-kicker">06 / Contact</p>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s Build Something Great Together.
          </h2>
          <p className="section-subtitle">
            I&apos;m open to full-time software development opportunities, entry-level engineering roles, and meaningful technical conversations.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={60} className="surface-card contact-info-card">
            <p className="contact-lead">
              Whether you&apos;re hiring for a software engineering team or want to discuss a project, feel free to reach out directly through email or connect via LinkedIn and GitHub.
            </p>

            <div className="contact-channels">
              <a href={`mailto:${PROFILE.email}`} className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-channel-label">Email</span>
                  <span className="contact-channel-value">{PROFILE.email}</span>
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <span>
                  <span className="contact-channel-label">LinkedIn</span>
                  <span className="contact-channel-value">linkedin.com/in/siddik-m-6142092b2</span>
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span>
                  <span className="contact-channel-label">GitHub</span>
                  <span className="contact-channel-value">github.com/siddikcse10-droid</span>
                </span>
              </a>

              <div className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="contact-channel-label">Location</span>
                  <span className="contact-channel-value">{PROFILE.location}</span>
                </span>
              </div>
            </div>

            <div className="contact-quick-btns">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                <Mail size={14} aria-hidden="true" />
                Email Me
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={130} className="surface-card contact-form-card">
            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`form-input ${touched.name && errors.name ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? 'name-error' : undefined}
                  />
                  {touched.name && errors.name && (
                    <span id="name-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`form-input ${touched.email && errors.email ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                  />
                  {touched.email && errors.email && (
                    <span id="email-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Software Developer Opportunity"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`form-input ${touched.subject && errors.subject ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={touched.subject && errors.subject ? 'subject-error' : undefined}
                  />
                  {touched.subject && errors.subject && (
                    <span id="subject-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write a brief note about the role, team, or project..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`form-textarea ${touched.message && errors.message ? 'is-invalid' : ''}`}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                  />
                  {touched.message && errors.message && (
                    <span id="message-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-notice">
                Direct form submission is not connected to a backend email server yet. After validation, you can open this draft in your email app or copy it to send directly to{' '}
                <strong style={{ color: '#e2e8f0' }}>{PROFILE.email}</strong>.
              </div>

              {draftReady && (
                <div className="form-validated-box" role="status" aria-live="polite">
                  <p className="form-validated-title">
                    <Info size={16} aria-hidden="true" style={{ color: 'var(--accent-sky)' }} />
                    Message validated — ready to send via your email client
                  </p>
                  <p className="form-validated-text">
                    This site has no backend email service configured, so your message has <strong>not</strong> been sent automatically. Use either option below to deliver it directly to {PROFILE.email}.
                  </p>
                  <div className="form-validated-actions">
                    <a href={buildMailtoHref()} className="btn btn-primary btn-sm">
                      <Mail size={14} aria-hidden="true" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleCopyMessage}
                    >
                      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy Message'}
                    </button>
                  </div>
                </div>
              )}

              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary">
                  <Send size={15} aria-hidden="true" />
                  Prepare Message
                </button>
                {(values.name || values.email || values.subject || values.message) && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setValues(INITIAL_FORM);
                      setErrors({});
                      setTouched({});
                      setDraftReady(false);
                    }}
                  >
                    Clear Form
                  </button>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
