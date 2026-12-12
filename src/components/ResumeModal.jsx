import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  FileText,
  FileSpreadsheet,
  ExternalLink,
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('visual'); // 'visual' | 'ats' | 'text'

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    if (viewMode !== 'text') {
      setViewMode('text');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  const handleCopyText = () => {
    const text = [
      resumeData.header.name,
      resumeData.header.title,
      `${resumeData.header.email} | ${resumeData.header.location}`,
      `GitHub: ${resumeData.header.github} | LinkedIn: ${resumeData.header.linkedin}`,
      '',
      'PROFESSIONAL SUMMARY',
      resumeData.summary,
      '',
      'TECHNICAL SKILLS',
      ...resumeData.skills.map((s) => `${s.label}: ${s.items.join(', ')}`),
      '',
      'EXPERIENCE & ACTIVITIES',
      ...resumeData.experience.map(
        (e) =>
          `${e.role} - ${e.organization} (${e.period})\n${e.bullets
            .map((b) => `• ${b}`)
            .join('\n')}`
      ),
      '',
      'PROJECTS',
      ...resumeData.projects.map(
        (p) =>
          `${p.title}\nTechnologies: ${p.stack}\n${p.bullets
            .map((b) => `• ${b}`)
            .join('\n')}`
      ),
      '',
      'EDUCATIONAL QUALIFICATION',
      ...resumeData.education.map(
        (ed) => `${ed.sno}. ${ed.degree} | ${ed.institution} | ${ed.period} | ${ed.score}`
      ),
      '',
      'CERTIFICATIONS',
      ...resumeData.certifications.map(
        (c) =>
          `• ${c.title} — ${c.issuer} (${c.date}${
            c.credentialId ? `, ID: ${c.credentialId}` : ''
          })`
      ),
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activePdfUrl =
    viewMode === 'ats' ? resumeData.files.atsPdf : resumeData.files.visualPdf;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="resume-modal-backdrop fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="resume-modal-shell relative w-full max-w-5xl max-h-[92vh] bg-[#080808] border border-white/[0.14] flex flex-col overflow-hidden text-left"
          >
            {/* Top Header & Actions */}
            <div className="resume-modal-toolbar flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#080808] border-b border-white/[0.1]">
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#D2FF00]" />
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#FFFFFF] block">
                    Resume · {resumeData.header.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#A0A0A0]">
                    Updated {resumeData.lastUpdated}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] hover:bg-[#1A1A1A] border border-white/[0.12] hover:border-[#D2FF00] text-[11px] font-mono text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#D2FF00]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>

                <a
                  href={resumeData.files.atsPdf}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] hover:bg-[#1A1A1A] border border-white/[0.12] hover:border-[#D2FF00] text-[11px] font-mono text-[#FFFFFF] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#D2FF00]" />
                  <span>ATS PDF</span>
                </a>

                <a
                  href={resumeData.files.atsDocx}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] hover:bg-[#1A1A1A] border border-white/[0.12] hover:border-[#D2FF00] text-[11px] font-mono text-[#FFFFFF] transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-[#D2FF00]" />
                  <span>ATS DOCX</span>
                </a>

                <a
                  href={resumeData.files.visualPdf}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D2FF00] hover:bg-[#E0FF4D] text-[#080808] text-[11px] font-mono font-bold uppercase tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Visual PDF</span>
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] hover:bg-[#1A1A1A] border border-white/[0.12] hover:border-[#D2FF00] text-[11px] font-mono text-[#FFFFFF] transition-colors cursor-pointer"
                  title="Print resume"
                >
                  <Printer className="w-3.5 h-3.5 text-[#A0A0A0]" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-1.5 bg-[#111111] border border-white/[0.12] hover:border-[#D2FF00] text-[#A0A0A0] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Format Switcher Sub-bar */}
            <div className="resume-modal-toolbar px-5 py-2.5 bg-[#111111] border-b border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'visual', label: 'Visual PDF' },
                  { id: 'ats', label: 'ATS PDF' },
                  { id: 'text', label: 'Formatted Text' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                      viewMode === tab.id
                        ? 'bg-[#D2FF00] text-[#080808] font-bold'
                        : 'bg-[#080808] text-[#A0A0A0] hover:text-[#FFFFFF] border border-white/[0.1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {viewMode !== 'text' && (
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A0A0A0] hover:text-[#D2FF00] transition-colors"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Content Area: Embedded PDF or Selectable Formatted Text */}
            {viewMode !== 'text' ? (
              <div className="flex-1 bg-[#08090B] min-h-[60vh] sm:min-h-[72vh] flex flex-col">
                <div className="sm:hidden px-4 py-2.5 bg-[#101216] border-b border-white/[0.08] text-[11px] font-mono text-[#9DA5B4]">
                  Mobile tip: Tap <span className="text-[#F2F4F8]">Open in New Tab</span> or switch to{' '}
                  <button
                    type="button"
                    onClick={() => setViewMode('text')}
                    className="text-[#637CFF] underline cursor-pointer"
                  >
                    Formatted Text
                  </button>{' '}
                  for crisp mobile reading.
                </div>
                <iframe
                  key={activePdfUrl}
                  src={`${activePdfUrl}#view=FitH`}
                  title={
                    viewMode === 'ats'
                      ? 'Selva Guru Karthikeyan P - ATS Resume PDF'
                      : 'Selva Guru Karthikeyan P - Visual Resume PDF'
                  }
                  className="w-full flex-1 min-h-[58vh] sm:h-[74vh] border-0"
                />
              </div>
            ) : (
              <div className="resume-printable flex-1 overflow-y-auto p-6 sm:p-10 space-y-7 bg-[#08090B] text-[#E5E7EB]">
                <div className="border-b border-white/[0.1] pb-5">
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F4F8] mb-1">
                    {resumeData.header.name}
                  </h1>
                  <p className="text-sm font-mono text-[#637CFF] mb-3">
                    {resumeData.header.title}
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-mono text-[#9DA5B4]">
                    <span>{resumeData.header.email}</span>
                    <span>{resumeData.header.location}</span>
                    <span>github.com/sgkarthi1910-rgb</span>
                    <span>linkedin.com/in/selva-guru-karthikeyan-409a43376</span>
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Professional Summary
                  </h2>
                  <p className="text-sm text-[#D1D5DB] leading-relaxed">
                    {resumeData.summary}
                  </p>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Technical Skills
                  </h2>
                  <div className="space-y-2 text-sm">
                    {resumeData.skills.map((group) => (
                      <div key={group.label}>
                        <span className="font-semibold text-[#F2F4F8]">
                          {group.label}:{' '}
                        </span>
                        <span className="text-[#9DA5B4]">
                          {group.items.join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Experience &amp; Professional Activities
                  </h2>
                  <div className="space-y-4">
                    {resumeData.experience.map((exp, idx) => (
                      <div key={idx}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-[#F2F4F8]">
                            {exp.role} — {exp.organization}
                          </h3>
                          <span className="text-xs font-mono text-[#9DA5B4]">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-[#9DA5B4]">
                          {exp.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Projects
                  </h2>
                  <div className="space-y-4">
                    {resumeData.projects.map((proj) => (
                      <div key={proj.title}>
                        <h3 className="text-sm font-semibold text-[#F2F4F8]">
                          {proj.title}
                        </h3>
                        <p className="text-xs font-mono text-[#9DA5B4] mb-1">
                          Technologies: {proj.stack}
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-[#9DA5B4]">
                          {proj.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Educational Qualification
                  </h2>
                  <div className="overflow-x-auto border border-white/[0.1]">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#101216] border-b border-white/[0.1] font-mono text-[11px] uppercase tracking-wider text-[#9DA5B4]">
                          <th className="py-2.5 px-3 border-r border-white/[0.08]">S. No</th>
                          <th className="py-2.5 px-3 border-r border-white/[0.08]">Qualification</th>
                          <th className="py-2.5 px-3 border-r border-white/[0.08]">Name of Institution</th>
                          <th className="py-2.5 px-3 border-r border-white/[0.08]">Year</th>
                          <th className="py-2.5 px-3">Percentage / CGPA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.08] text-[#D1D5DB]">
                        {resumeData.education.map((edu) => (
                          <tr key={edu.sno}>
                            <td className="py-2.5 px-3 border-r border-white/[0.08] font-mono text-[#9DA5B4]">
                              {edu.sno}
                            </td>
                            <td className="py-2.5 px-3 border-r border-white/[0.08] font-medium text-[#F2F4F8]">
                              {edu.degree}
                            </td>
                            <td className="py-2.5 px-3 border-r border-white/[0.08]">
                              {edu.institution}
                            </td>
                            <td className="py-2.5 px-3 border-r border-white/[0.08] font-mono whitespace-nowrap">
                              {edu.period}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-medium text-[#F2F4F8] whitespace-nowrap">
                              {edu.score}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#637CFF] border-b border-white/[0.08] pb-1.5 mb-3">
                    Certifications
                  </h2>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#D1D5DB]">
                    {resumeData.certifications.map((cert) => (
                      <li key={cert.title}>
                        <span className="font-semibold text-[#F2F4F8]">
                          {cert.title}
                        </span>{' '}
                        — {cert.issuer} ({cert.date}
                        {cert.credentialId ? `, ID: ${cert.credentialId}` : ''})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
