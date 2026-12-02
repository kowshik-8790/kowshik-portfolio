import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Contact() {
  const { personal, contact } = portfolioConfig;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const next = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unsupported
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'submitting', message: '' });
    const subjectLine = `Portfolio Inquiry from ${formData.name.trim()}`;

    try {
      // 1. Formspree Integration
      if (contact.provider === 'formspree' && contact.formspreeEndpoint) {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: subjectLine,
            message: formData.message,
          }),
        });
        if (!res.ok) throw new Error('Failed to submit form via Formspree.');
        setStatus({
          type: 'success',
          message: 'Message sent successfully! Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', message: '' });
        return;
      }

      // 2. EmailJS REST API Integration
      if (
        contact.provider === 'emailjs' &&
        contact.emailjs.serviceId &&
        contact.emailjs.templateId &&
        contact.emailjs.publicKey
      ) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: contact.emailjs.serviceId,
            template_id: contact.emailjs.templateId,
            user_id: contact.emailjs.publicKey,
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              subject: subjectLine,
              message: formData.message,
              to_email: personal.email,
            },
          }),
        });
        if (!res.ok) throw new Error('Failed to send message via EmailJS.');
        setStatus({
          type: 'success',
          message: 'Message delivered via EmailJS! I will respond shortly.',
        });
        setFormData({ name: '', email: '', message: '' });
        return;
      }

      // 3. Fallback: Open default mail client with pre-populated message
      const mailto = `mailto:${encodeURIComponent(personal.email)}?subject=${encodeURIComponent(
        `[Portfolio] ${subjectLine}`
      )}&body=${encodeURIComponent(
        `From: ${formData.name} (${formData.email})\n\n${formData.message}`
      )}`;
      window.location.href = mailto;
      setStatus({
        type: 'success',
        message:
          'Opened your email client with the message pre-filled. Tip: Add your Formspree endpoint or EmailJS keys in src/config/portfolioConfig.js for one-click in-page submission.',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to send message right now. Please email directly.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Get In{' '}
            <span className="text-sky-500 dark:text-[#38BDF8]">Touch</span>
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Column: Let's Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                Let&apos;s Connect
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-md">
                I&apos;m currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {/* Email */}
              <div className="flex items-center gap-3 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8]">
                <Mail className="w-5 h-5 shrink-0 text-slate-600 dark:text-[#F8FAFC]/80" />
                <a
                  href={`mailto:${personal.email}`}
                  className="hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors truncate"
                >
                  {personal.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-1 rounded-md text-slate-400 hover:text-[#38BDF8] transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#4ADE80]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8] hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors"
              >
                <Linkedin className="w-5 h-5 shrink-0 text-slate-600 dark:text-[#F8FAFC]/80" />
                <span>LinkedIn Profile</span>
              </a>

              {/* GitHub */}
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8] hover:text-sky-600 dark:hover:text-[#38BDF8] transition-colors"
              >
                <Github className="w-5 h-5 shrink-0 text-slate-600 dark:text-[#F8FAFC]/80" />
                <span>GitHub Profile</span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 text-sm sm:text-base text-slate-700 dark:text-[#94A3B8]">
                <MapPin className="w-5 h-5 shrink-0 text-slate-600 dark:text-[#F8FAFC]/80" />
                <span>{personal.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Minimal Stacked Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-slate-700 dark:text-[#94A3B8] mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#14171F] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]"
              />
              {errors.name && <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-slate-700 dark:text-[#94A3B8] mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#14171F] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]"
              />
              {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-700 dark:text-[#94A3B8] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Your message..."
                className="w-full px-4 py-3 rounded-lg bg-white dark:bg-[#14171F] border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]"
              />
              {errors.message && <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>}
            </div>

            {status.type === 'success' && (
              <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-[#4ADE80]/35 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-700 dark:text-[#4ADE80]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === 'error' && (
              <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/35 flex items-start gap-2.5 text-xs sm:text-sm text-rose-600 dark:text-rose-400">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="w-full py-3.5 px-6 rounded-lg bg-[#00B4FF] hover:bg-[#38BDF8] text-[#080C16] font-bold text-sm transition-colors disabled:opacity-60"
            >
              {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
