import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Move, RotateCcw } from 'lucide-react';
import { WORKBENCH_ARTIFACTS, type WorkbenchArtifact } from '../data/portfolio';

const RULER_NUMS = Array.from({ length: 13 }, (_, i) => i);

export function WorkbenchMat() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<WorkbenchArtifact>(WORKBENCH_ARTIFACTS[0]);
  const [resetKey, setResetKey] = useState(0);

  return (
    <section id="workbench" className="px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#E35342]">
              01 // THE CUTTING MAT
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#F5ECE3] sm:text-4xl">
              Tactile engineering artifacts
            </h2>
            <p className="mt-1 text-sm text-[#F5ECE3]/70">
              Drag the cards around the cutting mat or click any artifact to inspect what I built.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex items-center gap-2 rounded-full border border-[#F5ECE3]/20 bg-[#2A2A2D] px-4 py-2 font-mono text-xs font-medium text-[#F5ECE3] transition-colors hover:border-[#E35342]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Mat</span>
          </button>
        </div>

        <div className="overflow-hidden rounded-3xl border-2 border-[#F5ECE3]/18 bg-[#16241F] text-[#F5ECE3] lg:-rotate-1 lg:shadow-2xl">
          {/* Top Ruler Numbers */}
          <div className="hidden items-center justify-between border-b border-white/10 bg-[#121D19] px-8 py-1.5 font-mono text-[10px] text-white/40 lg:flex">
            {RULER_NUMS.map((n) => (
              <span key={n}>{n * 10}</span>
            ))}
          </div>

          {/* Desktop Interactive Drag Mat */}
          <div
            key={resetKey}
            ref={containerRef}
            className="cutting-mat-grid relative hidden h-[410px] w-full overflow-hidden lg:block"
          >
            <div className="pointer-events-none absolute left-5 top-4 flex items-center gap-2 font-mono text-[11px] text-[#F5ECE3]/50">
              <Move className="h-3.5 w-3.5" />
              <span>DRAG ARTIFACTS ON MAT · CLICK TO INSPECT</span>
            </div>

            {WORKBENCH_ARTIFACTS.map((item) => {
              const isSelected = selected.id === item.id;
              return (
                <motion.div
                  key={item.id}
                  drag
                  dragConstraints={containerRef}
                  dragElastic={0.08}
                  dragMomentum={false}
                  initial={{ x: item.initialX, y: item.initialY, rotate: item.rotate }}
                  whileHover={{ scale: 1.03, zIndex: 30 }}
                  whileDrag={{ scale: 1.05, zIndex: 40, cursor: 'grabbing' }}
                  onClick={() => setSelected(item)}
                  className={`absolute w-64 cursor-grab select-none rounded-2xl border p-4 shadow-xl transition-colors ${
                    isSelected
                      ? 'border-[#E35342] bg-[#F5ECE3] text-[#1C1C1C]'
                      : 'border-white/15 bg-[#212624]/95 text-[#F5ECE3] hover:border-white/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-[#575A60]' : 'text-white/50'
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold">{item.title}</h3>
                  <p
                    className={`mt-2 font-mono text-[11px] ${
                      isSelected ? 'text-[#575A60]' : 'text-white/60'
                    }`}
                  >
                    {item.stack}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Tablet/Mobile Grid Fallback */}
          <div className="cutting-mat-grid grid gap-3 p-4 sm:grid-cols-2 lg:hidden">
            {WORKBENCH_ARTIFACTS.map((item) => {
              const isSelected = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#E35342] bg-[#F5ECE3] text-[#1C1C1C]'
                      : 'border-white/15 bg-[#212624] text-[#F5ECE3]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-[#575A60]' : 'text-white/50'
                      }`}
                    >
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-base font-semibold">{item.title}</h3>
                  <p
                    className={`mt-1 font-mono text-[11px] ${
                      isSelected ? 'text-[#575A60]' : 'text-white/60'
                    }`}
                  >
                    {item.stack}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Inspector Strip */}
          <div className="flex flex-col justify-between gap-4 border-t border-white/10 bg-[#121D19] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: selected.accent }}
                />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5ECE3]">
                  {selected.title}
                </span>
                <span className="font-mono text-xs text-white/45">— {selected.metric}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F5ECE3]/85">{selected.detail}</p>
            </div>
            <div className="shrink-0 font-mono text-xs text-white/55">{selected.stack}</div>
          </div>
        </div>
        <p className="font-hand mt-3 text-right text-xl text-[#F5ECE3]/60">
          Everything you ship, ship it with care.
        </p>
      </div>
    </section>
  );
}
