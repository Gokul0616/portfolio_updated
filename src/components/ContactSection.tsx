import { useState } from 'react';
import { Check, Copy, Download, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { FIT_CHECKLIST, PROFILE, RESUMES } from '../data/portfolio';

export function ContactSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['rn', 'fs']);
  const [copied, setCopied] = useState(false);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedLabels = FIT_CHECKLIST.filter((i) => selectedIds.includes(i.id)).map(
    (i) => i.label
  );

  const emailSubject = encodeURIComponent('Role / Collaboration Opportunity — Gokul R');
  const emailBodyText =
    selectedLabels.length > 0
      ? `Hi Gokul,\n\nWe'd love to connect regarding:\n- ${selectedLabels.join('\n- ')}\n\nLet's schedule a chat.`
      : `Hi Gokul,\n\nI saw your portfolio and would love to connect.`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${emailSubject}&body=${encodeURIComponent(
    emailBodyText
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="contact" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        {/* Cream Checklist Card with Coral Border (Matching Video CTA) */}
        <div className="rounded-[2rem] border-4 border-[#E35342] bg-[#F5ECE3] p-6 text-[#18181A] sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold text-[#E35342] sm:text-4xl">
                What I look for
              </h2>

              <div className="mt-5 space-y-2.5">
                {FIT_CHECKLIST.map((item) => {
                  const checked = selectedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={checked}
                      className="flex w-full items-start gap-3 border-b border-[#E35342]/20 pb-2.5 text-left text-sm transition-colors hover:text-[#E35342]"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 ${
                          checked
                            ? 'border-[#E35342] bg-[#E35342] text-white'
                            : 'border-[#E35342]/60'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <span className="font-hand text-xl font-semibold leading-snug">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-[#E35342] bg-[#E35342] px-5 py-2 font-hand text-xl font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  <span>Let&apos;s chat!</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#18181A]/20 bg-[#FFFBF5] px-3.5 py-2 font-mono text-xs text-[#18181A] hover:border-[#18181A]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2D7A5E]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Regional Resume Downloads */}
              <div className="mt-5 border-t border-[#E35342]/20 pt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8C3B2F]">
                  Download Tailored Resume (PDF)
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {RESUMES.map((cv) => (
                    <a
                      key={cv.id}
                      href={cv.href}
                      download={cv.filename}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#18181A]/20 bg-[#FFFBF5] px-3 py-1 font-mono text-[11px] font-medium text-[#18181A] transition-colors hover:border-[#E35342] hover:text-[#E35342]"
                    >
                      <Download className="h-3 w-3" />
                      <span>{cv.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Coral Sketch Frame that Reacts to Checked Items */}
            <div className="lg:col-span-5">
              <div className="flex h-56 items-center justify-center rounded-2xl border-2 border-[#E35342] bg-[#FFFBF5]/60 p-4">
                <svg
                  viewBox="0 0 200 150"
                  className="h-full w-full text-[#E35342]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Base Desk Line */}
                  <motion.path
                    d="M20 128 H180"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                  />
                  {/* Element 1: Mobile App */}
                  {selectedIds.includes('rn') && (
                    <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                      <rect x="34" y="42" width="40" height="72" rx="6" />
                      <path d="M46 52 H62" />
                      <circle cx="54" cy="102" r="2.5" fill="currentColor" />
                    </motion.g>
                  )}
                  {/* Element 2: Cloud / Server */}
                  {selectedIds.includes('fs') && (
                    <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                      <rect x="86" y="34" width="54" height="44" rx="6" />
                      <path d="M96 52 L104 58 L96 64 M110 64 H126" />
                    </motion.g>
                  )}
                  {/* Element 3: Event Spark */}
                  {selectedIds.includes('int') && (
                    <motion.path
                      d="M158 32 L150 52 H164 L154 74"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                    />
                  )}
                  {/* Element 4: Paper Plane */}
                  {selectedIds.includes('reloc') && (
                    <motion.path
                      d="M92 98 L168 82 L144 118 L122 104 Z"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                    />
                  )}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Cute Smiling Computer + Signature Footer Note (Matching Video Bottom) */}
        <div className="mt-10 flex flex-col items-center text-center">
          <motion.div
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.4 }}
            className="text-[#F5ECE3]"
          >
            <svg viewBox="0 0 80 70" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="12" y="10" width="56" height="42" rx="6" />
              <rect x="18" y="16" width="44" height="26" rx="3" />
              <circle cx="33" cy="27" r="1.5" fill="currentColor" />
              <circle cx="47" cy="27" r="1.5" fill="currentColor" />
              <path d="M35 33 Q40 37 45 33" />
              <path d="M26 52 L22 60 H58 L54 52" />
            </svg>
          </motion.div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-[#F5ECE3]/70">
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-[#E35342]">
              <Phone className="h-3.5 w-3.5 text-[#E35342]" />
              <span>{PROFILE.phone}</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E35342]">
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E35342]">
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="font-hand mt-4 text-3xl font-bold text-[#E35342]">
            {PROFILE.name}
          </div>
        </div>
      </div>
    </section>
  );
}
