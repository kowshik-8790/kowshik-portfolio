import React from 'react';
import { motion } from 'motion/react';
import { Award, Calendar, ExternalLink, Eye, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function Certifications({ certifications: propCerts, onViewCertificate }) {
  const certifications = propCerts || portfolioConfig.certifications;

  return (
    <section id="certifications" className="py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
            Certifications
          </h2>
          <div className="w-16 h-1 rounded-full bg-sky-500 dark:bg-[#38BDF8] mx-auto mt-3" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Preview */}
                <div
                  onClick={() =>
                    onViewCertificate({
                      title: cert.title,
                      image: cert.thumbnail,
                      pdfUrl: cert.pdfUrl,
                      subtitle: `${cert.issuer} via ${cert.platform} • Completed ${cert.completedDate}`,
                    })
                  }
                  className="relative group bg-[#080C16] border-b border-slate-200 dark:border-slate-800 cursor-pointer"
                >
                  <img
                    src={cert.thumbnail}
                    alt={`${cert.title} certificate preview`}
                    loading="lazy"
                    className="w-full h-60 object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-semibold bg-[#080C16]/85 text-[#4ADE80] border border-[#4ADE80]/30">
                      {cert.credentialType}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono-num text-sky-600 dark:text-[#38BDF8] font-semibold">
                      <Award className="w-4 h-4" />
                      <span>
                        {cert.issuer} &bull; via {cert.platform}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono-num text-slate-600 dark:text-[#94A3B8]">
                    <Calendar className="w-4 h-4 text-[#4ADE80]" />
                    <span>Completed: {cert.completedDate}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-[#080C16] text-slate-700 dark:text-[#94A3B8] border border-slate-200 dark:border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800/70">
                <button
                  type="button"
                  onClick={() =>
                    onViewCertificate({
                      title: cert.title,
                      image: cert.thumbnail,
                      pdfUrl: cert.pdfUrl,
                      subtitle: `${cert.issuer} via ${cert.platform} • Completed ${cert.completedDate}`,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500/10 border border-[#38BDF8]/35 text-sky-700 dark:text-[#38BDF8] hover:bg-sky-500/20 text-xs font-semibold transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-[#4ADE80] hover:underline"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-num text-slate-500 dark:text-[#94A3B8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80]" />
                    <span>{cert.verificationCode}</span>
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
