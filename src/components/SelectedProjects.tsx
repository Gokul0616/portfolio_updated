import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BellRing, FileText, Lock, ShieldAlert } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectDossierModal } from './ProjectDossierModal';

const CRT_NOTES: Record<string, string[]> = {
  'AI-Assisted Craft': [
    'Claude Code — scaffolding, unit tests & refactors',
    'Google Antigravity — rapid prototyping & workflows',
    'OpenCode — architecture & code review in my own hands',
  ],
  'Spring Boot + Kafka': [
    'Java Spring Boot microservices on PostgreSQL',
    'Apache Kafka event-driven producers + Firebase push',
    'Spring Security RBAC & OTP authentication',
  ],
  'AWS & CI/CD': [
    'Production deployments on AWS',
    'Git-based CI/CD pipelines for web & mobile apps',
    'REST APIs, payment gateway & real-time alerts',
  ],
};

function CurfewSimulator() {
  const [state, setState] = useState<'normal' | 'warn' | 'blocked'>('warn');

  const config = {
    normal: {
      pct: 45,
      used: '27m / 1h limit',
      badge: 'TRACKING (60s POLL)',
      color: '#2D7A5E',
      note: 'UsageStatsManager active · SQLite local log',
    },
    warn: {
      pct: 82,
      used: '49m / 1h limit',
      badge: '80% THRESHOLD ALERT',
      color: '#C88A1E',
      note: 'Local notification dispatched at 80% usage',
    },
    blocked: {
      pct: 100,
      used: '60m / 1h limit',
      badge: 'OVERLAY LOCKED',
      color: '#E35342',
      note: 'Kotlin full-screen overlay activity active',
    },
  }[state];

  return (
    <div className="mt-5 rounded-2xl border border-white/10 bg-[#18181A] p-4 text-[#F5ECE3]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold">
          {state === 'blocked' ? (
            <Lock className="h-3.5 w-3.5 text-[#E35342]" />
          ) : state === 'warn' ? (
            <BellRing className="h-3.5 w-3.5 text-[#C88A1E]" />
          ) : (
            <ShieldAlert className="h-3.5 w-3.5 text-[#2D7A5E]" />
          )}
          <span>ON-DEVICE CURFEW STATE</span>
        </div>
        <div className="flex gap-1">
          {(['normal', 'warn', 'blocked'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setState(s);
              }}
              className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase transition-colors ${
                state === s
                  ? 'bg-[#F5ECE3] font-semibold text-[#18181A]'
                  : 'bg-white/10 text-white/70 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-[#222226] p-3.5">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <span className="text-white/85">Social App · Daily Limit</span>
          <span style={{ color: config.color }}>{config.badge}</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${config.pct}%`, backgroundColor: config.color }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-white/60">
          <span>{config.used}</span>
          <span>{config.note}</span>
        </div>
      </div>
    </div>
  );
}

export function SelectedProjects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCrtKey, setActiveCrtKey] = useState<string>('AI-Assisted Craft');

  const ultron = PROJECTS[0];
  const curfew = PROJECTS[1];
  const moneyManager = PROJECTS[2];
  const arvr = PROJECTS[3];
  const vrTourism = PROJECTS[4];

  return (
    <section id="projects" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Section Stamp Header */}
        <div className="mb-14 text-center">
          <div className="mx-auto mb-3 inline-flex h-14 w-12 items-center justify-center rounded-md border-2 border-[#E35342] bg-[#E35342]/15 font-mono text-xs font-bold text-[#E35342]">
            WORK
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[#F5ECE3] sm:text-4xl">
            Places I&apos;ve shipped, things I&apos;ve built
          </h2>
          <p className="mt-2 text-sm text-[#F5ECE3]/65">
            Click any artifact below to inspect the full engineering dossier.
          </p>
        </div>

        <div className="space-y-16">
          {/* 1. TEXTILE HANGTAG METAPHOR — ULTRON */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            className="grid items-center gap-8 lg:grid-cols-12"
          >
            <div className="relative lg:col-span-7">
              {/* Hangtag String */}
              <div
                aria-hidden="true"
                className="mx-auto mb-1 h-8 w-px bg-[#F5ECE3]/45"
              />
              <div
                onClick={() => setActiveProject(ultron)}
                className="relative cursor-pointer rounded-3xl bg-[#E35342] p-2.5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="rounded-[1.35rem] bg-[#F5ECE3] p-6 text-[#18181A] sm:p-8">
                  <div className="flex items-center justify-between border-b border-dashed border-[#18181A]/20 pb-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E35342]">
                      {ultron.code}
                    </span>
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-[#18181A]/30 bg-[#212121]" />
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-bold text-[#18181A]">
                    {ultron.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#575A60]">{ultron.summary}</p>

                  <div className="mt-5 flex items-center justify-between font-mono text-xs text-[#E35342]">
                    <span>{ultron.status}</span>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      Open Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#E35342]">
                6 Months Project Lead · SSB Software
              </p>
              <ul className="space-y-2.5 font-hand text-xl text-[#F5ECE3]/90">
                <li>• 5 React Native apps built from scratch</li>
                <li>• Buyer &amp; Seller apps live on Google Play</li>
                <li>• Interactive Experience Centre in ReactJS</li>
                <li>• Java Spring Boot, Kafka &amp; PostgreSQL on AWS</li>
                <li>• Payment gateway &amp; OTP authentication</li>
              </ul>
            </div>
          </motion.div>

          {/* 2. WRISTBAND STRAP METAPHOR — CURFEW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            onClick={() => setActiveProject(curfew)}
            className="cursor-pointer"
          >
            <div className="relative flex items-center rounded-2xl border-2 border-[#F5ECE3]/20 bg-[#E35342] px-6 py-4 text-[#FFFBF5] transition-transform duration-200 hover:-translate-y-0.5 sm:px-10">
              <div className="mr-5 hidden gap-2 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#212121]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#212121]" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-bold">{curfew.title}</h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-white/85">
                    {curfew.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-white/90">{curfew.subtitle}</p>
              </div>
              <ArrowUpRight className="ml-4 h-5 w-5 shrink-0" />
            </div>

            <div className="mx-auto max-w-3xl">
              <CurfewSimulator />
            </div>
          </motion.div>

          {/* 2B. MONEY MANAGEMENT APP CARD (PERSONAL FINANCE) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            onClick={() => setActiveProject(moneyManager)}
            className="paper-card cursor-pointer rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2D7A5E]">
                    {moneyManager.code}
                  </span>
                  <span className="rounded-full border border-[#2D7A5E]/30 bg-[#2D7A5E]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2D7A5E]">
                    {moneyManager.period}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-bold text-[#18181A] sm:text-3xl">
                  {moneyManager.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#575A60]">
                  {moneyManager.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {moneyManager.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#18181A]/12 bg-[#FFFBF5] px-2.5 py-1 font-mono text-[11px] text-[#18181A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#2D7A5E]">
                  <span>Open Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Clean Budget & Expense Visual Preview */}
              <div className="rounded-2xl border border-[#18181A]/12 bg-[#18181A] p-4 text-[#F5ECE3] lg:col-span-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-white/60">
                  <span>LOCAL SQLITE LEDGER</span>
                  <span className="text-[#2D7A5E]">OFFLINE-FIRST</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#222226] p-3">
                    <div className="font-mono text-[10px] text-white/55">INCOME</div>
                    <div className="mt-1 font-serif text-lg font-bold text-[#2D7A5E]">Tracked</div>
                  </div>
                  <div className="rounded-xl bg-[#222226] p-3">
                    <div className="font-mono text-[10px] text-white/55">EXPENSES</div>
                    <div className="mt-1 font-serif text-lg font-bold text-[#E35342]">Categorized</div>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <div>
                    <div className="flex justify-between font-mono text-[10px] text-white/70">
                      <span>Monthly Budget Cap</span>
                      <span>72%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[72%] rounded-full bg-[#2D7A5E]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[10px] text-white/70">
                      <span>Spending Charts</span>
                      <span>SQLite + Reducer</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[54%] rounded-full bg-[#C88A1E]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. ADMIT-1 TICKET METAPHOR — AR/VR IJNRD 2023 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            onClick={() => setActiveProject(arvr)}
            className="cursor-pointer overflow-hidden rounded-2xl border border-[#F5ECE3]/20 bg-[#E35342] text-[#18181A] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="grid sm:grid-cols-12">
              <div className="p-6 sm:col-span-9 sm:p-8">
                <div className="flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-widest text-[#18181A]/75">
                  <span>ADMIT 1 · PUBLISHED RESEARCH</span>
                  <span>2023</span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-bold text-[#18181A]">
                  {arvr.title}
                </h3>
                <p className="mt-2 text-sm text-[#18181A]/85">{arvr.summary}</p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  {arvr.links?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#18181A] px-4 py-1.5 font-mono text-xs font-semibold text-[#F5ECE3] hover:bg-black"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                  <span className="font-mono text-xs font-semibold underline underline-offset-4">
                    Open Dossier ↗
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center border-t-2 border-dashed border-[#18181A]/35 bg-[#F5ECE3] p-5 font-mono text-xs sm:col-span-3 sm:border-l-2 sm:border-t-0">
                <span className="font-bold tracking-widest">IJNRD2305739</span>
                <svg viewBox="0 0 120 26" className="mt-2 h-6 w-28" aria-hidden="true">
                  {[2, 8, 12, 18, 26, 30, 38, 44, 52, 58, 64, 72, 78, 86, 94, 102, 110].map((x, i) => (
                    <rect key={x} x={x} y={0} width={i % 2 === 0 ? 3 : 1.5} height={26} fill="#18181A" />
                  ))}
                </svg>
                <span className="mt-2 text-[10px] text-[#575A60]">PEER REVIEWED</span>
              </div>
            </div>
          </motion.div>

          {/* 4. RETRO CRT MONITOR + YELLOW STICKY NOTE */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-sm rounded-3xl border-4 border-[#D4C8BC] bg-[#EFE3D4] p-5 shadow-xl">
                <div className="rounded-2xl border-4 border-[#18181A] bg-[#E35342] p-6 text-[#FFFBF5]">
                  <p className="font-mono text-xs uppercase tracking-widest text-white/80">
                    SYSTEMS &amp; WORKFLOW
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold leading-snug">
                    {activeCrtKey}
                  </h3>
                  <p className="mt-2 text-xs text-white/90">
                    Hover or tap an item on the right to inspect the sticky note.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between px-2">
                  <span className="h-2.5 w-16 rounded-full bg-[#18181A]/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2D7A5E]" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap gap-2">
                {Object.keys(CRT_NOTES).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onMouseEnter={() => setActiveCrtKey(key)}
                    onClick={() => setActiveCrtKey(key)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      activeCrtKey === key
                        ? 'bg-[#E35342] font-semibold text-white'
                        : 'border border-white/15 bg-[#2A2A2D] text-[#F5ECE3]/75 hover:text-white'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCrtKey}
                  initial={{ opacity: 0, rotate: -1, y: 6 }}
                  animate={{ opacity: 1, rotate: -1.5, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-5 rounded-xl border border-[#C88A1E]/40 bg-[#F7E8B4] p-5 text-[#18181A] shadow-lg"
                >
                  <ul className="space-y-2 font-hand text-xl font-semibold">
                    {CRT_NOTES[activeCrtKey].map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* VR Tourism Quick Link */}
              <button
                type="button"
                onClick={() => setActiveProject(vrTourism)}
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[#F5ECE3]/75 underline underline-offset-4 hover:text-[#E35342]"
              >
                <span>Also built: {vrTourism.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectDossierModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
