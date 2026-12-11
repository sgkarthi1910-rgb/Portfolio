import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpDown,
  Maximize2,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { certificatesData, isValidExternalUrl } from '../data/certificates';
import AnimatedSection from './AnimatedSection';
import CertificatesEnvironment from './environments/CertificatesEnvironment';

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' | 'oldest'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCert, setActiveCert] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Only show categories that contain actual certificates
  const categories = useMemo(() => {
    const present = Array.from(new Set(certificatesData.map((c) => c.category)));
    return ['All', ...present];
  }, []);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certificatesData
      .filter((cert) => {
        const matchesCat =
          selectedCategory === 'All' || cert.category === selectedCategory;
        const matchesQuery =
          !q ||
          cert.title.toLowerCase().includes(q) ||
          cert.issuer.toLowerCase().includes(q) ||
          cert.skills.some((s) => s.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      })
      .sort((a, b) => {
        const dateA = new Date(a.issueDate).getTime();
        const dateB = new Date(b.issueDate).getTime();
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
      });
  }, [selectedCategory, sortOrder, searchQuery]);

  const useEditorialSplit =
    selectedCategory === 'All' && !searchQuery.trim() && sortOrder === 'newest';

  const featuredCerts = useMemo(
    () =>
      useEditorialSplit
        ? filteredCertificates.filter((c) => c.featured)
        : [],
    [useEditorialSplit, filteredCertificates]
  );

  const archiveCerts = useMemo(
    () =>
      useEditorialSplit
        ? filteredCertificates.filter((c) => !c.featured)
        : filteredCertificates,
    [useEditorialSplit, filteredCertificates]
  );

  // Keyboard navigation & scroll lock for Lightbox Modal
  useEffect(() => {
    if (!activeCert) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCert(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredCertificates.findIndex((c) => c.id === activeCert.id);
        if (idx !== -1 && filteredCertificates.length > 1) {
          const next = filteredCertificates[(idx + 1) % filteredCertificates.length];
          setActiveCert(next);
          setZoomLevel(1);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredCertificates.findIndex((c) => c.id === activeCert.id);
        if (idx !== -1 && filteredCertificates.length > 1) {
          const prev =
            filteredCertificates[
              (idx - 1 + filteredCertificates.length) % filteredCertificates.length
            ];
          setActiveCert(prev);
          setZoomLevel(1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCert, filteredCertificates]);

  const openModal = (cert) => {
    setZoomLevel(1);
    setActiveCert(cert);
  };

  const stepModal = (direction) => {
    if (!activeCert || filteredCertificates.length < 2) return;
    const idx = filteredCertificates.findIndex((c) => c.id === activeCert.id);
    const nextIdx =
      (idx + direction + filteredCertificates.length) % filteredCertificates.length;
    setZoomLevel(1);
    setActiveCert(filteredCertificates[nextIdx]);
  };

  return (
    <section
      id="certificates"
      className="relative py-16 sm:py-20 lg:py-32 border-b border-white/[0.08] overflow-hidden"
    >
      <CertificatesEnvironment />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Section Header */}
        <AnimatedSection className="pb-12 border-b border-white/[0.08] text-left">
          <p className="text-xs font-mono uppercase tracking-widest text-[#637CFF] mb-3">
            PROFESSIONAL DEVELOPMENT / CREDENTIAL ARCHIVE
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F2F4F8] tracking-tight uppercase leading-none">
                Certifications &amp; Credentials
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#9DA5B4] leading-relaxed font-light">
                A curated record of my learning journey, technical development, and professional achievements.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Controls: Category Filter, Search & Sort */}
        <AnimatedSection
          delay={0.05}
          className="py-6 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          {/* Categories */}
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#637CFF] text-[#08090B] font-semibold'
                      : 'bg-[#101216] text-[#9DA5B4] hover:text-[#F2F4F8] border border-white/[0.08]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#5A6270] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or issuer..."
                aria-label="Search certificates by title or issuer"
                className="w-full pl-8 pr-3 py-1.5 bg-[#101216] border border-white/[0.08] focus:border-[#637CFF] focus:outline-none text-xs font-mono text-[#F2F4F8] placeholder-[#5A6270] transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
              }
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#101216] border border-white/[0.08] hover:border-white/[0.2] text-[11px] font-mono uppercase tracking-wider text-[#D1D5DB] transition-colors cursor-pointer shrink-0"
              aria-label="Toggle issue date sort order"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#637CFF]" />
              <span>{sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
            </button>
          </div>
        </AnimatedSection>

        {/* Featured Editorial Entries (Asymmetric Larger Layout) */}
        {featuredCerts.length > 0 && (
          <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
            {featuredCerts.map((cert, idx) => {
              const reversed = idx % 2 === 1;
              const validVerify = isValidExternalUrl(cert.verificationUrl);

              return (
                <AnimatedSection key={cert.id} delay={idx * 0.04} className="py-12 sm:py-16">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
                    {/* Certificate Preview Frame (Preserves aspect ratio, never crops) */}
                    <div
                      className={`lg:col-span-6 ${
                        reversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <button
                        type="button"
                        data-cursor="INSPECT"
                        onClick={() => openModal(cert)}
                        className="group relative w-full bg-[#0D0F13] border border-white/[0.1] hover:border-[#637CFF]/50 max-lg:rounded-lg p-3 sm:p-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#637CFF]"
                        aria-label={`View ${cert.title} certificate`}
                      >
                        <div className="relative w-full aspect-[4/3] flex items-center justify-center overflow-hidden bg-[#08090B]">
                          {cert.fileType === 'pdf' ? (
                            <div className="flex flex-col items-center gap-2 text-[#9DA5B4]">
                              <FileText className="w-8 h-8 text-[#637CFF]" />
                              <span className="text-xs font-mono uppercase">PDF Credential</span>
                            </div>
                          ) : (
                            <img
                              src={cert.fileUrl}
                              alt={`${cert.title} — ${cert.issuer}`}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain group-hover:scale-[1.015] transition-transform duration-300"
                            />
                          )}
                        </div>
                      </button>
                    </div>

                    {/* Metadata Column */}
                    <div
                      className={`lg:col-span-6 space-y-5 ${
                        reversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08] text-[11px] font-mono">
                        <span className="text-[#637CFF] uppercase tracking-widest">
                          {cert.category} · {cert.certificateType}
                        </span>
                        <span className="text-[#9DA5B4]">{cert.displayDate}</span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F2F4F8] tracking-tight mb-1.5">
                          {cert.title}
                        </h3>
                        <p className="text-sm font-mono text-[#9DA5B4]">{cert.issuer}</p>
                      </div>

                      {cert.description && (
                        <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed font-light">
                          {cert.description}
                        </p>
                      )}

                      {cert.credentialId && (
                        <div className="text-xs font-mono text-[#9DA5B4]">
                          <span className="text-[#5A6270] uppercase mr-2">Credential ID:</span>
                          <span className="text-[#F2F4F8]">{cert.credentialId}</span>
                        </div>
                      )}

                      {cert.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 bg-[#101216] border border-white/[0.08] text-[11px] font-mono text-[#D1D5DB]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-3 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => openModal(cert)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#101216] hover:bg-[#15181E] border border-white/[0.12] hover:border-[#637CFF] text-xs font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-[#637CFF]" />
                          <span>View Certificate</span>
                        </button>

                        {validVerify && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#637CFF] hover:text-[#7D93FF] transition-colors"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        )}

        {/* Archive Grid for Additional / Filtered Credentials */}
        {archiveCerts.length > 0 ? (
          <div className="pt-12">
            {useEditorialSplit && (
              <div className="flex items-center justify-between mb-8 text-left">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#9DA5B4]">
                  Additional Credentials ({archiveCerts.length})
                </h3>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {archiveCerts.map((cert, idx) => {
                const validVerify = isValidExternalUrl(cert.verificationUrl);
                return (
                  <AnimatedSection
                    key={cert.id}
                    delay={Math.min(idx * 0.04, 0.2)}
                    className="h-full"
                  >
                    <article className="h-full flex flex-col bg-[#101216] border border-white/[0.08] hover:border-white/[0.18] max-lg:rounded-lg overflow-hidden transition-colors text-left">
                      {/* Preserved Aspect Ratio Preview */}
                      <button
                        type="button"
                        data-cursor="INSPECT"
                        onClick={() => openModal(cert)}
                        className="group w-full bg-[#0A0C0F] border-b border-white/[0.08] p-3 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#637CFF]"
                        aria-label={`View ${cert.title} certificate`}
                      >
                        <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden bg-[#08090B]">
                          {cert.fileType === 'pdf' ? (
                            <div className="flex flex-col items-center gap-2 text-[#9DA5B4]">
                              <FileText className="w-7 h-7 text-[#637CFF]" />
                              <span className="text-[11px] font-mono uppercase">PDF</span>
                            </div>
                          ) : (
                            <img
                              src={cert.fileUrl}
                              alt={`${cert.title} — ${cert.issuer}`}
                              loading="lazy"
                              className="max-w-full max-h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                            />
                          )}
                        </div>
                      </button>

                      {/* Card Metadata */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                            <span className="text-[#637CFF] uppercase tracking-wider">
                              {cert.category}
                            </span>
                            <span className="text-[#9DA5B4]">{cert.displayDate}</span>
                          </div>

                          <h4 className="font-display text-lg font-semibold text-[#F2F4F8] leading-snug">
                            {cert.title}
                          </h4>

                          <p className="text-xs font-mono text-[#9DA5B4]">
                            {cert.issuer}
                          </p>

                          {cert.credentialId && (
                            <p className="text-[11px] font-mono text-[#5A6270] truncate">
                              ID: {cert.credentialId}
                            </p>
                          )}

                          {cert.skills.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {cert.skills.slice(0, 3).map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2 py-0.5 bg-[#08090B] border border-white/[0.06] text-[10px] font-mono text-[#9DA5B4]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => openModal(cert)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F2F4F8] hover:text-[#637CFF] transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3 h-3 text-[#637CFF]" />
                            <span>View Certificate</span>
                          </button>

                          {validVerify && (
                            <a
                              href={cert.verificationUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#637CFF] hover:text-[#7D93FF] transition-colors"
                            >
                              <span>Verify</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        ) : (
          featuredCerts.length === 0 && (
            <div className="py-16 text-center border-b border-white/[0.08]">
              <p className="text-sm font-mono text-[#9DA5B4]">
                No certificates match your current filter or search query.
              </p>
            </div>
          )
        )}
      </div>

      {/* Certificate Detail Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
                onClick={() => setActiveCert(null)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#101216] border border-white/[0.14] text-left flex flex-col"
                >
                  {/* Modal Toolbar */}
                  <div className="px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#0B0D10] flex items-center justify-between gap-4 sticky top-0 z-20">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#9DA5B4] min-w-0">
                      <span className="text-[#637CFF] uppercase shrink-0">
                        {activeCert.category}
                      </span>
                      <span className="text-[#5A6270]">/</span>
                      <span className="truncate">{activeCert.title}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {activeCert.fileType !== 'pdf' && (
                        <>
                          <button
                            type="button"
                            onClick={() => setZoomLevel((z) => Math.max(1, z - 0.5))}
                            disabled={zoomLevel <= 1}
                            aria-label="Zoom out certificate"
                            className="p-1.5 bg-[#101216] border border-white/[0.1] disabled:opacity-40 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                          >
                            <ZoomOut className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[11px] font-mono text-[#9DA5B4] w-10 text-center">
                            {Math.round(zoomLevel * 100)}%
                          </span>
                          <button
                            type="button"
                            onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.5))}
                            disabled={zoomLevel >= 2.5}
                            aria-label="Zoom in certificate"
                            className="p-1.5 bg-[#101216] border border-white/[0.1] disabled:opacity-40 text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      {filteredCertificates.length > 1 && (
                        <div className="flex items-center gap-1 pl-2 ml-1 border-l border-white/[0.1]">
                          <button
                            type="button"
                            onClick={() => stepModal(-1)}
                            aria-label="Previous certificate"
                            className="p-1.5 bg-[#101216] border border-white/[0.1] text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepModal(1)}
                            aria-label="Next certificate"
                            className="p-1.5 bg-[#101216] border border-white/[0.1] text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveCert(null)}
                        aria-label="Close certificate modal"
                        className="p-1.5 bg-[#101216] border border-white/[0.12] hover:border-[#637CFF] text-[#F2F4F8] transition-colors cursor-pointer ml-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Modal Body: Preview + Metadata */}
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Large Preview */}
                    <div className="lg:col-span-7 bg-[#08090B] border-b lg:border-b-0 lg:border-r border-white/[0.08] p-4 sm:p-6 flex items-center justify-center overflow-auto min-h-[300px] sm:min-h-[420px]">
                      {activeCert.fileType === 'pdf' ? (
                        <iframe
                          src={activeCert.fileUrl}
                          title={activeCert.title}
                          className="w-full h-[460px] border border-white/[0.08]"
                        />
                      ) : (
                        <div className="overflow-auto max-h-[65vh] w-full flex items-center justify-center">
                          <img
                            src={activeCert.fileUrl}
                            alt={`${activeCert.title} — ${activeCert.issuer}`}
                            style={{
                              transform: `scale(${zoomLevel})`,
                              transformOrigin: 'center center',
                            }}
                            className="max-w-full max-h-[60vh] object-contain transition-transform duration-200"
                          />
                        </div>
                      )}
                    </div>

                    {/* Structured Details */}
                    <div className="lg:col-span-5 p-6 sm:p-8 space-y-6">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[#637CFF] block mb-2">
                          {activeCert.certificateType}
                        </span>
                        <h3
                          id="certificate-modal-title"
                          className="font-display text-xl sm:text-2xl font-bold text-[#F2F4F8] leading-snug"
                        >
                          {activeCert.title}
                        </h3>
                      </div>

                      <dl className="border-t border-white/[0.08] text-xs">
                        <div className="py-3 border-b border-white/[0.08] flex justify-between gap-4">
                          <dt className="font-mono uppercase text-[#5A6270]">Issuer</dt>
                          <dd className="text-[#F2F4F8] text-right font-medium">
                            {activeCert.issuer}
                          </dd>
                        </div>

                        <div className="py-3 border-b border-white/[0.08] flex justify-between gap-4">
                          <dt className="font-mono uppercase text-[#5A6270]">Issued</dt>
                          <dd className="font-mono text-[#D1D5DB]">
                            {activeCert.displayDate}
                          </dd>
                        </div>

                        {activeCert.expirationDate && (
                          <div className="py-3 border-b border-white/[0.08] flex justify-between gap-4">
                            <dt className="font-mono uppercase text-[#5A6270]">Expires</dt>
                            <dd className="font-mono text-[#D1D5DB]">
                              {activeCert.expirationDate}
                            </dd>
                          </div>
                        )}

                        {activeCert.credentialId && (
                          <div className="py-3 border-b border-white/[0.08] flex justify-between gap-4">
                            <dt className="font-mono uppercase text-[#5A6270] shrink-0">
                              Credential ID
                            </dt>
                            <dd className="font-mono text-[#F2F4F8] text-right break-all">
                              {activeCert.credentialId}
                            </dd>
                          </div>
                        )}
                      </dl>

                      {activeCert.description && (
                        <p className="text-sm text-[#D1D5DB] leading-relaxed font-light">
                          {activeCert.description}
                        </p>
                      )}

                      {activeCert.skills.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-mono uppercase tracking-widest text-[#9DA5B4] mb-2.5">
                            Skills Acquired
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {activeCert.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 bg-[#08090B] border border-white/[0.08] text-[11px] font-mono text-[#D1D5DB]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                        <a
                          href={activeCert.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#08090B] border border-white/[0.14] hover:border-white/[0.3] text-xs font-mono uppercase tracking-wider text-[#F2F4F8] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open Original</span>
                        </a>

                        {isValidExternalUrl(activeCert.verificationUrl) && (
                          <a
                            href={activeCert.verificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#637CFF] hover:bg-[#7D93FF] text-[#08090B] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
