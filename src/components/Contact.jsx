import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, CheckCircle2, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import Magnetic from './Magnetic';
import ContactEnvironment from './environments/ContactEnvironment';

export default function Contact({ onOpenTerminal }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 lg:py-32 overflow-hidden">
      <ContactEnvironment />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Oversized Editorial Invitation */}
        <AnimatedSection className="pb-10 lg:pb-16 border-b border-white/[0.08] text-left">
          <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-4">
            05 / Contact
          </p>
          <h2 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-[clamp(2rem,6vw,5.25rem)] text-[#F2F4F8] uppercase max-w-4xl">
            Let&apos;s build something{' '}
            <span className="text-[#637CFF]">thoughtful.</span>
          </h2>
        </AnimatedSection>

        <div className="pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Direct Channels & Links */}
          <AnimatedSection delay={0.05} className="lg:col-span-5 text-left space-y-8">
            <p className="text-base text-[#9DA5B4] leading-relaxed font-light">
              Available for internships, AI/ML engineering collaborations, Discord bot automation, and mobile &amp; web builds.
            </p>

            <div className="border-t border-white/[0.08]">
              {/* Direct Email */}
              <div className="py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270] block mb-1">
                    Email
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm sm:text-base font-medium text-[#F2F4F8] hover:text-[#637CFF] transition-colors truncate block"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101216] border border-white/[0.08] hover:border-white/[0.2] text-[11px] font-mono text-[#D1D5DB] transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="py-4 border-b border-white/[0.08] flex items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270] block mb-1">
                    GitHub
                  </span>
                  <span className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors">
                    github.com/sgkarthi1910-rgb
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] transition-colors" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="py-4 border-b border-white/[0.08] flex items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270] block mb-1">
                    LinkedIn
                  </span>
                  <span className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors">
                    Selva Guru Karthikeyan
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] transition-colors" />
              </a>

              <a
                href={personalInfo.discord}
                target="_blank"
                rel="noreferrer"
                className="py-4 border-b border-white/[0.08] flex items-center justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5A6270] block mb-1">
                    Discord
                  </span>
                  <span className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors">
                    Direct Message
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] transition-colors" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9DA5B4] hover:text-[#637CFF] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 text-[#637CFF]" />
              <span>Prefer the CLI? Open Interactive Terminal</span>
            </button>
          </AnimatedSection>

          {/* Right: Architectural Contact Form */}
          <AnimatedSection delay={0.1} className="lg:col-span-7 text-left">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-5 sm:p-8 lg:p-10 bg-[#101216] border border-white/[0.08] max-lg:rounded-lg space-y-5 lg:space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-wider text-[#9DA5B4] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-3 bg-[#08090B] border border-white/[0.1] max-lg:rounded-md focus:border-[#637CFF] focus:outline-none text-base sm:text-sm text-[#F2F4F8] placeholder-[#5A6270] transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-mono text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-wider text-[#9DA5B4] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-3 bg-[#08090B] border border-white/[0.1] max-lg:rounded-md focus:border-[#637CFF] focus:outline-none text-base sm:text-sm text-[#F2F4F8] placeholder-[#5A6270] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-mono text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-wider text-[#9DA5B4] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, internship, or collaboration"
                  className="w-full px-3.5 py-3 bg-[#08090B] border border-white/[0.1] max-lg:rounded-md focus:border-[#637CFF] focus:outline-none text-base sm:text-sm text-[#F2F4F8] placeholder-[#5A6270] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-wider text-[#9DA5B4] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about what you are building..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-3 bg-[#08090B] border border-white/[0.1] max-lg:rounded-md focus:border-[#637CFF] focus:outline-none text-base sm:text-sm text-[#F2F4F8] placeholder-[#5A6270] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-mono text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div className="p-4 bg-emerald-950/30 border border-emerald-500/30 flex items-center gap-3 text-sm text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Message ready! For direct correspondence, email{' '}
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="underline font-medium"
                    >
                      {personalInfo.email}
                    </a>
                    .
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 pt-2">
                <Magnetic className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto min-h-[44px] justify-center inline-flex items-center gap-2.5 px-6 py-3 max-lg:rounded-md bg-[#637CFF] hover:bg-[#7D93FF] disabled:opacity-60 text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </Magnetic>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-xs font-mono text-[#5A6270] hover:text-[#F2F4F8] transition-colors"
                >
                  Or email directly ↗
                </a>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
