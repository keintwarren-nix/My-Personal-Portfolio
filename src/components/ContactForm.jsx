import { useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../core/PortfolioContext';
import { useInView } from '../hooks/useInView';
import './ContactForm.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

// Trim spaces and check basic formatting without being overly strict
function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 8) {
    errors.message = 'Please enter a short message (at least 8 characters).';
  }
  return errors;
}

export function ContactForm() {
  const formRef = useRef(null);
  const {
    data: { profile },
    reducedMotion,
  } = usePortfolio();
  const [sectionRef, isVisible] = useInView();

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  // Give the form a quick shake if validation fails
  const triggerImpactShake = () => {
    if (reducedMotion || !formRef.current) return;
    gsap.fromTo(
      formRef.current,
      { x: 0 },
      {
        x: 7,
        duration: 0.06,
        repeat: 5,
        yoyo: true,
        ease: 'power2.inOut',
        clearProps: 'x',
      }
    );
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedName(null);
      triggerImpactShake();
      return;
    }

    const sender = values.name.trim();
    setErrors({});
    setSubmittedName(sender);
    setValues(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`contact section reveal-fade${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="contact-liquid-backdrop" aria-hidden="true" />
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s Connect
          </h2>
          <p className="section-subtitle">
            Interested in collaborating or discussing an internship opportunity? Send a quick
            message below or reach me directly by email, phone, or GitHub.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-card" aria-label="Direct contact details">
            <h3 className="contact-info-title">Direct Channels</h3>
            <p className="contact-info-copy">
              Based in {profile.location} and open to Web Development Intern opportunities.
            </p>

            <ul className="contact-channels">
              <li className="contact-channel-item">
                <a href={`mailto:${profile.email}`} className="contact-channel-link">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="channel-label">Email</span>
                    <span className="channel-value">{profile.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="contact-inline-copy"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </li>

              <li>
                <a href={profile.phoneHref} className="contact-channel-link">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="channel-label">Phone (Tap to Call)</span>
                    <span className="channel-value">{profile.phone}</span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={profile.links.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-link"
                >
                  <span className="contact-channel-icon" aria-hidden="true">
                    <Github size={18} />
                  </span>
                  <span className="contact-channel-grow">
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">@{profile.githubUsername}</span>
                  </span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </li>

              <li className="contact-channel-static">
                <span className="contact-channel-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="channel-label">Location</span>
                  <span className="channel-value">{profile.location}</span>
                </span>
              </li>
            </ul>
          </aside>

          <form
            ref={formRef}
            className="contact-form-card"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact message form"
          >
            {submittedName && (
              <div className="contact-success-banner" role="status" aria-live="polite">
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Message sent, {submittedName}!</strong>
                  <p>
                    Thank you for reaching out — your message has been submitted successfully.
                  </p>
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-err' : undefined}
                required
              />
              {errors.name && (
                <span id="contact-name-err" className="field-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-err' : undefined}
                required
              />
              {errors.email && (
                <span id="contact-email-err" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the role, project, or question..."
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-err' : undefined}
                required
              />
              {errors.message && (
                <span id="contact-message-err" className="field-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary light-sweep contact-submit">
              <Send size={16} aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
