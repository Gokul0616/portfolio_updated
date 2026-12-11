import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#F5ECE3]/10 px-4 pb-24 pt-8 sm:px-8 sm:pb-28">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-serif text-base font-semibold text-[#F5ECE3]">
            {PROFILE.name} — {PROFILE.role}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#F5ECE3]/55">
            {PROFILE.location} · Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F5ECE3]/20 bg-[#222226] px-4 py-2 font-mono text-xs font-medium text-[#F5ECE3] transition-colors hover:border-[#E35342]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
