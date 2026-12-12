import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check, CheckCircle2, Terminal, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';
import Magnetic from './Magnetic';

export default function Contact({ onOpenTerminal, onOpenResume }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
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

  const externalChannels = [
    {
      num: '02',
      label: 'GITHUB',
      value: 'github.com/sgkarthi1910-rgb',
      href: personalInfo.github,
    },
    {
      num: '03',
      label: 'LINKEDIN',
      value: 'Selva Guru Karthikeyan',
      href: personalInfo.linkedin,
    },
    {
      num: '04',
      label: 'DISCORD',
      value: 'Direct Message',
      href: personalInfo.discord,
    },
  ];

  return (
    <section
      id="contact"
      className="relative pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 bg-[#F3F3F0] text-[#111111] overflow-hidden"
    >
      {/* Oversized Cropped Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-[-3%] right-[-3%] font-display font-bold uppercase leading-[0.82] tracking-[-0.05em] text-[clamp(4.5rem,17vw,16rem)] text-[#111111]/[0.04] whitespace-nowrap select-none"
      >
        TRANSMISSION
      </div>

      {/* Subtle Architectural Hairline & Geometric Detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 bottom-0 left-[46%] w-px bg-[#111111]/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-8 w-24 h-24 border border-[#111111]/[0.08] hidden xl:block"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Technical Annotation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 sm:mb-14 border-b border-[#111111]/15 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-[#555555]">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-[#D2FF00] text-[#111111] font-bold">
              06
            </span>
            <span>THE OPEN CHANNEL</span>
          </div>
          <span>SIGNAL / DISPATCH // SGK</span>
        </div>

        {/* Asymmetric Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pb-12 lg:pb-16 border-b border-[#111111]/15 text-left"
        >
          <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.5rem,7.8vw,6.75rem)] text-[#111111] max-w-5xl">
            <span className="block">Have a project?</span>
            <span className="block sm:pl-[8%] mt-1 sm:mt-2">
              Make it{' '}
              <span className="inline-block px-2.5 bg-[#D2FF00] text-[#111111]">
                real.
              </span>
            </span>
          </h2>
        </motion.div>

        {/* Main Split: Left Communication Index + Right Message Interface */}
        <div className="pt-12 lg:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side — Communication Index */}
          <AnimatedSection delay={0.05} className="lg:col-span-5 text-left space-y-10">
            <p className="text-base sm:text-lg text-[#0C0C0D]/80 leading-relaxed font-normal max-w-md border-l-2 border-[#0C0C0D] pl-4">
              Good ideas deserve better execution. Let&apos;s make something worth building.
            </p>

            {/* Numbered Communication Index Rows */}
            <div className="border-t border-[#0C0C0D]/25 divide-y divide-[#0C0C0D]/15">
              {/* 01 / EMAIL */}
              <div className="py-5 flex items-center justify-between gap-4 group">
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0D]/30 group-hover:text-[#0C0C0D] transition-colors shrink-0">
                    01
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0C0C0D]/55 block mb-0.5">
                      01 / EMAIL
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm sm:text-base font-semibold text-[#0C0C0D] hover:underline truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0C0C0D] text-[#F5F1E8] hover:bg-[#D2FF00] hover:text-[#0C0C0D] text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* 02 / GITHUB, 03 / LINKEDIN, 04 / DISCORD */}
              {externalChannels.map((ch) => (
                <a
                  key={ch.num}
                  href={ch.href}
                  target="_blank"
                  rel="noreferrer"
                  className="py-5 flex items-center justify-between gap-4 group min-h-[64px]"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0D]/30 group-hover:text-[#0C0C0D] transition-colors shrink-0">
                      {ch.num}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0C0C0D]/55 block mb-0.5">
                        {ch.num} / {ch.label}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#0C0C0D] group-hover:underline truncate block">
                        {ch.value}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-[#0C0C0D]/30 opacity-60 group-hover:opacity-100 group-hover:text-[#0C0C0D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,opacity,color] duration-200 shrink-0" />
                </a>
              ))}
            </div>

            {/* Subtle Integrated Resume & Terminal Utilities */}
            {(onOpenResume || onOpenTerminal) && (
              <div className="pt-2 flex flex-wrap items-center gap-5 text-[11px] font-mono uppercase tracking-wider text-[#0C0C0D]/70">
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="min-h-[36px] inline-flex items-center gap-1.5 pb-0.5 border-b border-[#0C0C0D]/30 hover:border-[#0C0C0D] hover:bg-[#D2FF00] hover:text-[#0C0C0D] px-1 transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Resume / CV</span>
                  </button>
                )}

                {onOpenTerminal && (
                  <button
                    type="button"
                    onClick={onOpenTerminal}
                    className="min-h-[36px] inline-flex items-center gap-1.5 pb-0.5 border-b border-[#0C0C0D]/30 hover:border-[#0C0C0D] hover:bg-[#D2FF00] hover:text-[#0C0C0D] px-1 transition-colors cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Interactive Terminal</span>
                  </button>
                )}
              </div>
            )}
          </AnimatedSection>

          {/* Right Side — Refined Message Interface */}
          <AnimatedSection delay={0.1} className="lg:col-span-7 text-left">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-10 lg:p-12 bg-[#080808] text-[#FFFFFF] border border-[#080808] space-y-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.1] text-[10px] font-mono uppercase tracking-[0.22em] text-[#9A9DA6]">
                <span className="text-[#D2FF00]">MESSAGE INTERFACE</span>
                <span>DIRECT DISPATCH</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A9DA6] mb-2"
                  >
                    01 // Name *
                  </label>
                  <div className="relative">
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="peer w-full px-0 py-3 bg-transparent border-b border-white/[0.16] focus:outline-none text-base sm:text-sm text-[#EAE6DF] placeholder-[#62656E] transition-colors"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D2FF00] origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-300"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-2 text-xs font-mono text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A9DA6] mb-2"
                  >
                    02 // Email *
                  </label>
                  <div className="relative">
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      className="peer w-full px-0 py-3 bg-transparent border-b border-white/[0.16] focus:outline-none text-base sm:text-sm text-[#EAE6DF] placeholder-[#62656E] transition-colors"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D2FF00] origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-300"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-xs font-mono text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A9DA6] mb-2"
                >
                  03 // Subject
                </label>
                <div className="relative">
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project, collaboration, or inquiry"
                    className="peer w-full px-0 py-3 bg-transparent border-b border-white/[0.16] focus:outline-none text-base sm:text-sm text-[#EAE6DF] placeholder-[#62656E] transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D2FF00] origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-300"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A9DA6] mb-2"
                >
                  04 // Message *
                </label>
                <div className="relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe what you want to build..."
                    aria-invalid={Boolean(errors.message)}
                    className="peer w-full px-0 py-3 bg-transparent border-b border-white/[0.16] focus:outline-none text-base sm:text-sm text-[#EAE6DF] placeholder-[#62656E] resize-none transition-colors"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D2FF00] origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-300"
                  />
                </div>
                {errors.message && (
                  <p className="mt-2 text-xs font-mono text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                {status === 'success' ? (
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D2FF00]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Transmission received. Thank you for reaching out.</span>
                  </div>
                ) : (
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#62656E]">
                    CHANNEL // READY
                  </span>
                )}

                <Magnetic className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#D2FF00] hover:bg-[#E0FF4D] disabled:opacity-60 text-[#0C0C0D] text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
