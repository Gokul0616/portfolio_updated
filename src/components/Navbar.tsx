import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '#workbench', label: 'workbench', deco: 'mat' },
  { href: '#projects', label: 'work', deco: 'tag' },
  { href: '#experience', label: 'story', deco: 'book' },
  { href: '#skills', label: 'stack', deco: 'chip' },
  { href: '#contact', label: 'connect', deco: 'mail' },
];

function NavDeco({ deco }: { deco: string }) {
  if (deco === 'tag') {
    return (
      <svg viewBox="0 0 40 40" className="h-8 w-8 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12 H28 L31 32 H9 Z" />
        <path d="M16 12 C16 7 24 7 24 12" />
        <path d="M16 22 H24" />
      </svg>
    );
  }
  if (deco === 'mail') {
    return (
      <svg viewBox="0 0 40 40" className="h-8 w-8 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="11" width="28" height="18" rx="3" />
        <path d="M7 13 L20 22 L33 13" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-8 w-8 text-[#F5ECE3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="9" width="24" height="22" rx="3" />
      <path d="M15 17 L12 20 L15 23 M25 17 L28 20 L25 23" />
    </svg>
  );
}

export function Navbar() {
  const [showBottomBubble, setShowBottomBubble] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowBottomBubble(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="relative z-40 px-4 pt-6 sm:px-6 sm:pt-10">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-4xl flex-col items-center gap-3 md:flex-row md:justify-center md:gap-8"
        >
          {/* Smiley Emblem + Mobile Contact Pill */}
          <div className="flex w-full items-center justify-between md:w-auto">
            <a
              href="#top"
              aria-label="Gokul R Home"
              className="group inline-flex items-center gap-2"
            >
              <svg
                viewBox="0 0 36 36"
                className="h-8 w-8 text-[#F5ECE3] transition-transform duration-200 group-hover:-rotate-12 group-hover:text-[#E35342]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <circle cx="13" cy="14" r="1.4" fill="currentColor" stroke="none" />
                <circle cx="23" cy="14" r="1.4" fill="currentColor" stroke="none" />
                <path d="M11 21 Q 18 27 25 20" />
              </svg>
              <span className="font-hand text-xl font-bold text-[#F5ECE3] md:hidden">
                Gokul R
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-[#E35342]/60 bg-[#E35342]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#E35342] md:hidden"
            >
              Let&apos;s talk ↗
            </a>
          </div>

          {/* Direct One-Tap Links with Floating Chalk Deco on Hover */}
          <div className="flex w-full items-center justify-between gap-1 rounded-full border border-[#F5ECE3]/12 bg-[#18181A]/75 px-3 py-1.5 md:w-auto md:justify-center md:gap-8 md:border-0 md:bg-transparent md:p-0">
            {NAV_LINKS.map((item) => {
              const isHovered = hoveredNav === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.href)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className="font-hand group relative rounded-full px-2 py-0.5 text-lg font-semibold tracking-wide text-[#F5ECE3]/90 transition-colors hover:text-[#E35342] md:px-1 md:py-1 md:text-2xl"
                >
                  {/* Floating Chalk Icon Above Link (Desktop) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.85 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.85 }}
                        transition={{ duration: 0.16 }}
                        className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 md:block"
                      >
                        <NavDeco deco={item.deco} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {item.label}

                  {/* Hand-drawn Scribble Circle/Underline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 90 36"
                    className="pointer-events-none absolute -inset-x-2 -inset-y-0.5 hidden h-[calc(100%+4px)] w-[calc(100%+16px)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block"
                    preserveAspectRatio="none"
                  >
                    <ellipse
                      cx="45"
                      cy="18"
                      rx="40"
                      ry="13"
                      fill="none"
                      stroke="#E35342"
                      strokeWidth="1.8"
                      strokeDasharray="6 3"
                    />
                  </svg>
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Floating Bottom Bubble Navigation on Scroll */}
      <AnimatePresence>
        {showBottomBubble && (
          <motion.nav
            aria-label="Floating bottom navigation"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-[#F5ECE3]/25 bg-[#18181A]/95 px-2.5 py-1.5 ring-1 ring-black/30 backdrop-blur-md sm:gap-2 sm:px-3.5 sm:shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
          >
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E35342] text-[#FFFBF5] transition-transform hover:scale-105 sm:h-8 sm:w-8"
            >
              <svg
                viewBox="0 0 36 36"
                className="h-4 w-4 sm:h-5 sm:w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <circle cx="13" cy="14" r="1.5" fill="currentColor" stroke="none" />
                <circle cx="23" cy="14" r="1.5" fill="currentColor" stroke="none" />
                <path d="M11 21 Q 18 27 25 20" />
              </svg>
            </a>

            <div className="flex items-center gap-0.5 sm:gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-hand rounded-full px-2 py-0.5 text-base font-semibold text-[#F5ECE3]/90 transition-colors hover:bg-white/10 hover:text-[#E35342] sm:px-3 sm:py-1 sm:text-xl"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
