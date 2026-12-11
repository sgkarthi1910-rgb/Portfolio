import React, { useState } from 'react';
import { Download, Eye, FileText, ExternalLink, FileSpreadsheet } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import AnimatedSection from './AnimatedSection';
import Magnetic from './Magnetic';

export default function ResumeSection({ onOpenResumeModal }) {
  const [previewMode, setPreviewMode] = useState('visual'); // 'visual' | 'ats'

  const activePdfUrl =
    previewMode === 'visual'
      ? resumeData.files.visualPdf
      : resumeData.files.atsPdf;

  return (
    <section
      id="resume"
      className="relative py-24 sm:py-32 border-b border-white/[0.08] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Header */}
        <AnimatedSection className="pb-12 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
              CURRICULUM VITAE / ATS &amp; VISUAL FORMATS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F2F4F8] tracking-tight uppercase leading-none">
              Resume
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9DA5B4]">
            <span>LAST UPDATED: {resumeData.lastUpdated.toUpperCase()}</span>
          </div>
        </AnimatedSection>

        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Summary, Actions & Downloads */}
          <AnimatedSection delay={0.05} className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                Two Purpose-Built Formats
              </h3>
              <p className="text-sm sm:text-base text-[#9DA5B4] leading-relaxed font-light">
                {resumeData.summary}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#637CFF] hover:bg-[#7D93FF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Resume</span>
                </button>
              </Magnetic>

              <a
                href={activePdfUrl}
                download
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] hover:border-[#637CFF] text-[#F2F4F8] text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4 text-[#637CFF]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Individual Format Downloads */}
            <div className="border-t border-white/[0.08]">
              <div className="py-3 text-[11px] font-mono uppercase tracking-widest text-[#5A6270]">
                Available Downloads
              </div>

              <a
                href={resumeData.files.atsPdf}
                download
                className="py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-[#637CFF] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors truncate">
                      ATS-Optimized Resume (PDF)
                    </div>
                    <div className="text-[11px] font-mono text-[#9DA5B4]">
                      Single-column · Selectable text · Job portals
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] shrink-0" />
              </a>

              <a
                href={resumeData.files.atsDocx}
                download
                className="py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileSpreadsheet className="w-4 h-4 text-[#637CFF] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors truncate">
                      ATS-Optimized Resume (DOCX)
                    </div>
                    <div className="text-[11px] font-mono text-[#9DA5B4]">
                      Editable Microsoft Word format
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] shrink-0" />
              </a>

              <a
                href={resumeData.files.visualPdf}
                download
                className="py-3.5 border-t border-b border-white/[0.08] flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-[#637CFF] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#F2F4F8] group-hover:text-[#637CFF] transition-colors truncate">
                      Visual Studio Resume (PDF)
                    </div>
                    <div className="text-[11px] font-mono text-[#9DA5B4]">
                      Portfolio-matched layout · Direct sharing
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#5A6270] group-hover:text-[#637CFF] shrink-0" />
              </a>
            </div>
          </AnimatedSection>

          {/* Right Column: Embedded PDF Preview */}
          <AnimatedSection delay={0.1} className="lg:col-span-7 text-left">
            <div className="bg-[#101216] border border-white/[0.1] overflow-hidden">
              {/* Preview Toolbar */}
              <div className="px-4 py-3 border-b border-white/[0.08] bg-[#0B0D10] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('visual')}
                    className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                      previewMode === 'visual'
                        ? 'bg-[#637CFF] text-[#08090B] font-semibold'
                        : 'bg-[#101216] text-[#9DA5B4] hover:text-[#F2F4F8] border border-white/[0.08]'
                    }`}
                  >
                    Visual PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('ats')}
                    className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                      previewMode === 'ats'
                        ? 'bg-[#637CFF] text-[#08090B] font-semibold'
                        : 'bg-[#101216] text-[#9DA5B4] hover:text-[#F2F4F8] border border-white/[0.08]'
                    }`}
                  >
                    ATS PDF
                  </button>
                </div>

                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9DA5B4] hover:text-[#637CFF] transition-colors"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="bg-[#08090B] w-full h-[460px] sm:h-[580px]">
                <iframe
                  key={activePdfUrl}
                  src={`${activePdfUrl}#view=FitH`}
                  title={
                    previewMode === 'visual'
                      ? 'Selva Guru Karthikeyan P - Visual Resume PDF'
                      : 'Selva Guru Karthikeyan P - ATS Resume PDF'
                  }
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
