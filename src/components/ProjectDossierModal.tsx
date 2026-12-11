import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161719]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#161719]/15 bg-[#FDFBF7] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#161719]/10 pb-5">
              <div>
                <p
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: project.accentColor }}
                >
                  {project.code} · {project.period}
                </p>
                <h3
                  id="dossier-title"
                  className="mt-1.5 font-serif text-2xl font-semibold text-[#161719] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#575A60]">{project.status}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#161719]/15 text-[#161719] transition-colors hover:bg-[#161719] hover:text-[#FDFBF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#161719]">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#575A60]">
                  Problem &amp; Context
                </h4>
                <p className="mt-2 text-[#161719]/90">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#575A60]">
                  Architecture &amp; System Design
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.architecture.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[#161719]/90">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#575A60]">
                  Key Contributions
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.contributions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[#161719]/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D7A5E]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#575A60]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#161719]/12 bg-[#F6F3EC] px-3 py-1 font-mono text-xs text-[#161719]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 border-t border-[#161719]/10 pt-5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#161719] px-4 py-2 text-xs font-semibold text-[#F6F3EC] transition-colors hover:bg-[#D9482B]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
