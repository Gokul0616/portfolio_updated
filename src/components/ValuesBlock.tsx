import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BELIEFS = [
  {
    id: 'clarity',
    num: '01',
    title: 'Own the full vertical slice.',
    short: 'From React Native UI to Spring Boot & AWS',
    detail:
      'I don’t throw work over a wall. Whether it’s designing state management in React Native, writing Spring Boot microservices with PostgreSQL and Kafka, or shipping via AWS CI/CD, I take ownership end-to-end.',
    tag: 'ARCHITECTURE & DELIVERY',
    accent: '#E35342',
  },
  {
    id: 'moments',
    num: '02',
    title: 'Build for real-world ops.',
    short: 'Thermal printers, scanners & offline SQLite',
    detail:
      'Real users aren’t always sitting at fast desktops. I’ve built thermal label designers with undo/redo for warehouse staff, barcode/QR roll picklists, GST validation, and zero-network Kotlin modules on Android.',
    tag: 'HARDWARE & ON-DEVICE UX',
    accent: '#1E4D8C',
  },
  {
    id: 'empower',
    num: '03',
    title: 'Move fast without breaking craft.',
    short: 'AI-assisted speed, human-owned review',
    detail:
      'I use Claude Code, Google Antigravity, and OpenCode to accelerate scaffolding, tests, and refactors—while keeping architecture, security (Spring Security, OTP, PII protection), and code review firmly in my hands.',
    tag: 'PRAGMATIC ENGINEERING',
    accent: '#C88A1E',
  },
];

export function ValuesBlock() {
  const [activeId, setActiveId] = useState<string>(BELIEFS[0].id);
  const current = BELIEFS.find((b) => b.id === activeId) ?? BELIEFS[0];

  return (
    <section className="px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="font-hand text-2xl text-[#E35342]">3 things I strongly believe in</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#F5ECE3] sm:text-4xl">
            How I approach engineering
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* 3 Interactive Cards */}
          <div className="space-y-3 lg:col-span-5">
            {BELIEFS.map((b) => {
              const isActive = b.id === activeId;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveId(b.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? 'border-[#E35342] bg-[#F5ECE3] text-[#1C1C1C] shadow-lg'
                      : 'border-white/12 bg-[#2A2A2D] text-[#F5ECE3]/80 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: isActive ? b.accent : '#F5ECE3' }}
                    >
                      {b.num}
                    </span>
                    <span className="font-mono text-[10px] opacity-60">{b.tag}</span>
                  </div>
                  <div className="mt-1.5 font-serif text-lg font-semibold">{b.title}</div>
                  <div className={`mt-0.5 text-xs ${isActive ? 'text-[#575A60]' : 'text-white/55'}`}>
                    {b.short}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Note Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="notebook-grid rounded-3xl border-2 border-[#E35342]/40 p-7 text-[#1C1C1C] shadow-xl sm:p-9"
              >
                <span
                  className="inline-block rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-white"
                  style={{ backgroundColor: current.accent }}
                >
                  {current.tag}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1C1C] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#383330]">{current.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
