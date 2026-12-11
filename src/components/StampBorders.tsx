import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface StampItem {
  label: string;
  render: React.ReactNode;
}

const WOODCUT_STAMPS: StampItem[] = [
  {
    label: 'Full-stack builder',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#E35342] p-1 text-[#18181A]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <path d="M5 7a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7zm3 0v4h24V7H8zm3 1.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
          <path d="M16 17l11 7-4.5 1.3 2.5 5-2.6 1.3-2.5-5L16 30V17z" />
        </svg>
      </div>
    ),
  },
  {
    label: 'Chennai roots',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E35342]/60 bg-[#18181A] p-1 text-[#E35342]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <path d="M20 35V14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 22c-6 0-11-4-11-10 6 0 11 4 11 10z" />
          <path d="M20 17c6 0 11-4 11-10-6 0-11 4-11 10z" />
          <path d="M20 30c-5 0-9-3-9-8 5 0 9 3 9 8z" />
        </svg>
      </div>
    ),
  },
  {
    label: 'Clean architecture',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E35342]/60 bg-[#18181A] p-1 text-[#E35342]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 4L36 20L20 36L4 20Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M16 16l-4 4 4 4M24 16l4 4-4 4M21 14l-2 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
  },
  {
    label: '5 React Native apps',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#E35342] p-1 text-[#18181A]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <path d="M11 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V6zm4 2v20h10V8H15zm5 23.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
          <rect x="17" y="12" width="6" height="4" rx="1" />
          <rect x="17" y="18" width="6" height="2" rx="1" />
        </svg>
      </div>
    ),
  },
  {
    label: 'Ultron ERP',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E35342]/60 bg-[#18181A] p-1 text-[#E35342]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <circle cx="20" cy="20" r="15" fillOpacity="0.15" />
          <rect x="9" y="11" width="3" height="18" rx="0.5" />
          <rect x="14" y="11" width="2" height="18" rx="0.5" />
          <rect x="18" y="11" width="4" height="18" rx="0.5" />
          <rect x="24" y="11" width="2" height="18" rx="0.5" />
          <rect x="28" y="11" width="3" height="18" rx="0.5" />
        </svg>
      </div>
    ),
  },
  {
    label: 'Filter coffee & chai',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#E35342] p-1 text-[#18181A]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <path d="M9 14h18v13c0 4-3.5 7-9 7s-9-3-9-7V14z" />
          <path d="M27 16h3.5a3.5 3.5 0 0 1 0 7H27v-2h3.5a1.5 1.5 0 0 0 0-3H27v-2z" />
          <path d="M14 6c0 2 2 2 2 4M20 6c0 2 2 2 2 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    ),
  },
  {
    label: 'Night owl coder',
    render: (
      <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[#E35342]/60 bg-[#18181A] p-1 text-[#E35342]">
        <svg viewBox="0 0 40 40" className="h-full w-full" fill="currentColor">
          <path d="M12 10l4 4h8l4-4v15a8 8 0 0 1-16 0V10z" />
          <circle cx="16" cy="18" r="2.6" fill="#18181A" />
          <circle cx="24" cy="18" r="2.6" fill="#18181A" />
          <circle cx="16" cy="18" r="1" fill="currentColor" />
          <circle cx="24" cy="18" r="1" fill="currentColor" />
          <path d="M18 22l2 2.5 2-2.5z" fill="#18181A" />
        </svg>
      </div>
    ),
  },
];

function MarqueeColumn({ side, reverse = false }: { side: 'left' | 'right'; reverse?: boolean }) {
  const repeated = [...WOODCUT_STAMPS, ...WOODCUT_STAMPS, ...WOODCUT_STAMPS];
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <aside
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 z-30 hidden h-screen w-52 overflow-y-hidden py-1 lg:block ${
        side === 'left' ? 'left-1' : 'right-1'
      }`}
    >
      <motion.div
        animate={{ y: reverse ? ['-33.33%', '0%'] : ['0%', '-33.33%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className={`flex flex-col gap-1.5 ${side === 'left' ? 'items-start' : 'items-end'}`}
      >
        {repeated.map((stamp, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`pointer-events-auto relative flex shrink-0 cursor-pointer items-center ${
                side === 'left' ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              <motion.div
                animate={{ scale: isHovered ? 1.08 : 1, rotate: isHovered ? (side === 'left' ? 4 : -4) : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              >
                {stamp.render}
              </motion.div>

              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, x: side === 'left' ? -6 : 6, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: side === 'left' ? -4 : 4, scale: 0.92 }}
                    transition={{ duration: 0.15 }}
                    className={`font-hand whitespace-nowrap rounded-md bg-[#212121]/90 px-2.5 py-0.5 text-xl font-bold text-[#E35342] ${
                      side === 'left' ? 'ml-2.5' : 'mr-2.5'
                    }`}
                  >
                    {stamp.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    </aside>
  );
}

export function StampBorders() {
  return (
    <>
      <MarqueeColumn side="left" />
      <MarqueeColumn side="right" reverse />
    </>
  );
}
