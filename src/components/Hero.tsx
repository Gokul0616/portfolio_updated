import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronDown, Download } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { HERO_METRICS, PROFILE, RESUMES } from '../data/portfolio';

const HERO_ADJECTIVES = ['holds up', 'feels fast', 'scales cleanly'];

const BELIEFS = [
  {
    id: 'clarity',
    title: 'Own the full vertical slice.',
    detail:
      'From React Native UI and state management to Java Spring Boot microservices, PostgreSQL, Kafka, and AWS CI/CD.',
    style: 'lined',
    rotate: -3.5,
  },
  {
    id: 'empower',
    title: 'Software should empower.',
    detail:
      'Built thermal label designers with undo/redo, barcode/QR roll picklists, GST validation, and zero-network Kotlin modules.',
    style: 'graph',
    rotate: 2.8,
  },
  {
    id: 'craft',
    title: 'Ship fast, guard the craft.',
    detail:
      'Using Claude Code & Antigravity for velocity while keeping architecture, Spring Security, and code reviews in-house.',
    style: 'plain',
    rotate: -1.5,
  },
];

export function Hero() {
  const [timeStr, setTimeStr] = useState('IST +5:30');
  const [wordIdx, setWordIdx] = useState(0);
  const [activeBelief, setActiveBelief] = useState(BELIEFS[0]);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const doodleY1 = useTransform(scrollY, [0, 600], [0, -55]);
  const doodleY2 = useTransform(scrollY, [0, 600], [0, -80]);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      setTimeStr(`${formatted} · IST +5:30`);
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 30000);
    const wordTimer = setInterval(
      () => setWordIdx((prev) => (prev + 1) % HERO_ADJECTIVES.length),
      2600
    );
    return () => {
      clearInterval(clockTimer);
      clearInterval(wordTimer);
    };
  }, []);

  return (
    <section id="top" className="relative px-4 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
      {/* Floating Chalk Doodles on Dark Desk with Scroll Parallax */}
      {/* Top-Left: Steaming Filter Coffee / Chai Tumbler */}
      <motion.div
        style={{ y: doodleY1 }}
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 0.9, rotate: -8 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="pointer-events-none absolute left-16 top-28 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" className="h-20 w-20 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28 38 H68 L64 78 H32 Z" />
          <path d="M22 78 H74 C72 86 64 90 48 90 C32 90 24 86 22 78 Z" />
          <path d="M38 24 C38 18 42 18 42 12 M52 24 C52 18 56 18 56 12" />
        </svg>
      </motion.div>

      {/* Bottom-Left: Handheld / Mobile Cartridge */}
      <motion.div
        style={{ y: doodleY2 }}
        initial={{ opacity: 0, rotate: 8 }}
        animate={{ opacity: 0.9, rotate: 6 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="pointer-events-none absolute bottom-32 left-16 hidden lg:block"
      >
        <svg viewBox="0 0 110 110" className="h-24 w-24 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="16" width="62" height="78" rx="9" />
          <rect x="33" y="26" width="44" height="30" rx="4" />
          <path d="M38 72 H48 M43 67 V77" />
          <circle cx="66" cy="70" r="3" fill="currentColor" />
          <circle cx="74" cy="76" r="3" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Top-Right: Headphones */}
      <motion.div
        style={{ y: doodleY1 }}
        initial={{ opacity: 0, rotate: 12 }}
        animate={{ opacity: 0.9, rotate: 10 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="pointer-events-none absolute right-16 top-24 hidden lg:block"
      >
        <svg viewBox="0 0 100 100" className="h-20 w-20 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 54 V46 C22 28 35 16 50 16 C65 16 78 28 78 46 V54" />
          <rect x="16" y="52" width="14" height="24" rx="6" />
          <rect x="70" y="52" width="14" height="24" rx="6" />
        </svg>
      </motion.div>

      {/* Mid-Right: Terminal Window */}
      <motion.div
        style={{ y: doodleY2 }}
        initial={{ opacity: 0, rotate: -6 }}
        animate={{ opacity: 0.9, rotate: -5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="pointer-events-none absolute right-16 top-72 hidden lg:block"
      >
        <svg viewBox="0 0 120 100" className="h-24 w-24 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="16" y="18" width="88" height="62" rx="8" />
          <path d="M16 34 L104 34" />
          <circle cx="28" cy="26" r="2" fill="currentColor" />
          <circle cx="38" cy="26" r="2" fill="currentColor" />
          <path d="M32 54 L44 62 L32 70" />
          <path d="M52 70 L72 70" />
        </svg>
      </motion.div>

      {/* Bottom-Right: Paper Plane / Launch */}
      <motion.div
        style={{ y: doodleY1 }}
        initial={{ opacity: 0, rotate: 6 }}
        animate={{ opacity: 0.9, rotate: 4 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="pointer-events-none absolute bottom-24 right-16 hidden lg:block"
      >
        <svg viewBox="0 0 110 110" className="h-22 w-22 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 54 L92 22 L66 86 L48 62 Z" />
          <path d="M92 22 L48 62" />
          <path d="M22 78 C28 74 34 80 40 76" strokeDasharray="4 4" />
        </svg>
      </motion.div>

      {/* Tall Open Sketchbook Container (Top Hero Page + Horizontal Spine + Bottom Beliefs Page) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative mx-auto max-w-4xl"
      >
        <div className="relative rounded-[2.2rem] bg-[#E35342] p-2.5 ring-1 ring-black/25 sm:p-3.5 sm:shadow-[0_32px_90px_-18px_rgba(0,0,0,0.8)]">
          {/* Side Bookmarks Peeking Out */}
          <div
            aria-hidden="true"
            className="absolute -left-5 top-[47%] z-20 hidden h-5 w-8 -rotate-12 rounded-l-sm bg-[#E35342] shadow-md sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute -right-5 top-[48%] z-20 hidden h-5 w-8 rotate-12 rounded-r-sm bg-[#E35342] shadow-md sm:block"
          />

          {/* TOP PAGE: HERO INTRO + ILLUSTRATION */}
          <div className="notebook-grid relative overflow-x-clip rounded-t-[1.6rem] px-6 pb-8 pt-8 text-[#1C1C1C] sm:px-12 sm:pb-10 sm:pt-12">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="font-hand text-4xl font-bold tracking-tight text-[#E35342] sm:text-5xl">
                  {PROFILE.name}
                  <span className="ml-2 inline-block text-2xl">✦</span>
                </div>

                <p className="mt-1 font-serif text-lg font-medium text-[#E35342]/90">
                  {PROFILE.role}
                </p>

                <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#E35342] sm:text-[2.8rem]">
                  Software that{' '}
                  <span className="inline-block min-w-[205px]">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={HERO_ADJECTIVES[wordIdx]}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="font-hand inline-block text-[1.15em] font-bold italic"
                      >
                        {HERO_ADJECTIVES[wordIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>

                <p className="mt-4 font-mono text-xs font-medium text-[#8C3B2F]">
                  {PROFILE.location} • {timeStr}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-1.5 rounded-full bg-[#E35342] px-4 py-2 text-xs font-semibold text-[#FFFBF5] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#C24234]"
                  >
                    <span>Explore Work</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setResumeMenuOpen((o) => !o)}
                      aria-expanded={resumeMenuOpen}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#E35342]/45 bg-[#FFFBF5]/85 px-4 py-1.5 text-xs font-semibold text-[#E35342] transition-all hover:-translate-y-0.5 hover:border-[#E35342]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Resume</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          resumeMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {resumeMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 top-full z-30 mt-2 w-56 rounded-2xl border border-[#E35342]/30 bg-[#FFFBF5] p-1.5 shadow-xl"
                        >
                          {RESUMES.map((cv) => (
                            <a
                              key={cv.id}
                              href={cv.href}
                              download={cv.filename}
                              onClick={() => setResumeMenuOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[#1C1C1C] transition-colors hover:bg-[#E35342]/12 hover:text-[#E35342]"
                            >
                              <span>{cv.label}</span>
                              <span className="font-mono text-[10px] text-[#6E5C53]">
                                PDF ↓
                              </span>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Right Organic Line-Art Illustration */}
              <div className="flex justify-center lg:col-span-6">
                <svg
                  viewBox="0 0 320 235"
                  className="w-full max-w-[310px] text-[#E35342]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Window Frame */}
                  <rect x="64" y="28" width="192" height="156" rx="8" fill="#FFFBF5" fillOpacity="0.65" />
                  <path d="M64 52 H256" />
                  <text
                    x="160"
                    y="44"
                    textAnchor="middle"
                    fill="currentColor"
                    stroke="none"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    ULTRON // PRODUCTION
                  </text>
                  {/* Little birds perched on top */}
                  <path d="M88 28 Q94 14 100 28" />
                  <circle cx="94" cy="17" r="5" fill="#F5ECE3" />
                  <path d="M108 28 Q114 16 120 28" />
                  <circle cx="114" cy="19" r="4.5" fill="#F5ECE3" />
                  <path d="M222 28 Q228 13 234 28" />
                  <circle cx="228" cy="16" r="5" fill="#F5ECE3" />

                  {/* Mobile Device & Thermal Tag inside window */}
                  <rect x="92" y="72" width="66" height="106" rx="10" fill="#F5ECE3" />
                  <rect x="102" y="88" width="46" height="30" rx="4" />
                  <path d="M106 136 V158 M112 136 V158 M118 136 V158 M125 136 V158 M132 136 V158 M140 136 V158" />

                  {/* Builder character waving */}
                  <circle cx="204" cy="112" r="14" fill="#F5ECE3" />
                  <circle cx="199" cy="110" r="1.5" fill="currentColor" stroke="none" />
                  <circle cx="209" cy="110" r="1.5" fill="currentColor" stroke="none" />
                  <path d="M199 116 Q204 121 209 116" />
                  <path d="M188 158 C188 134 220 134 220 158" fill="#F5ECE3" />

                  {/* Foliage / Leaves framing bottom */}
                  <path d="M36 200 Q48 156 76 186 Q96 150 116 196" fill="#F5ECE3" />
                  <path d="M214 196 Q234 152 256 184 Q276 154 290 200" fill="#F5ECE3" />
                  <path d="M24 202 H296" />
                </svg>
              </div>
            </div>

            {/* Compact Metrics Row */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-dashed border-[#E35342]/30 pt-5 sm:grid-cols-4">
              {HERO_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="font-serif text-2xl font-bold text-[#E35342]">{m.value}</div>
                  <div className="text-xs font-semibold text-[#1C1C1C]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* HORIZONTAL BOOK SPINE / FOLD CREASE */}
          <div
            aria-hidden="true"
            className="relative h-4 bg-gradient-to-b from-[#D4C5B4] via-[#BFA995] to-[#E8DAC9] shadow-inner"
          >
            <div className="absolute inset-x-0 top-1/2 h-px bg-[#1C1C1C]/20" />
          </div>

          {/* BOTTOM PAGE: 3 THINGS I STRONGLY BELIEVE IN (Torn Paper Notes) */}
          <div className="rounded-b-[1.6rem] bg-[#F5ECE3] px-6 py-8 text-[#1C1C1C] sm:px-12 sm:py-10">
            <p className="font-serif text-lg font-medium text-[#E35342]">
              3 things I strongly believe in
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {BELIEFS.map((b) => {
                const isSelected = activeBelief.id === b.id;
                return (
                  <motion.button
                    key={b.id}
                    type="button"
                    onClick={() => setActiveBelief(b)}
                    initial={{ rotate: b.rotate }}
                    whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
                    className={`relative rounded-xl border p-5 text-left shadow-md transition-shadow ${
                      b.style === 'graph'
                        ? 'notebook-grid border-[#1C1C1C]/20 bg-[#D7CFC7]'
                        : b.style === 'lined'
                          ? 'border-[#1E4D8C]/20 bg-[#EFE4D6]'
                          : 'border-[#1C1C1C]/15 bg-[#E6DDD3]'
                    } ${isSelected ? 'ring-2 ring-[#E35342]' : ''}`}
                  >
                    <div className="font-hand text-2xl font-bold leading-snug text-[#1C1C1C]">
                      {b.title}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A413C]">{b.detail}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
