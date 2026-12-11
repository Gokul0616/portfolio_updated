import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function AboutAndExperience() {
  return (
    <section id="experience" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-12">
        {/* About Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#E35342]">
            03 // STORY &amp; EXPERIENCE
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#F5ECE3] sm:text-4xl">
            End-to-end ownership, from UI to AWS
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#F5ECE3]/75 sm:text-base">
            <p>
              I like owning the full vertical slice of a product—designing responsive React Native
              and React interfaces, wiring them to Spring Boot microservices and PostgreSQL, and
              shipping reliable releases through AWS CI/CD.
            </p>
            <p>
              At SSB Software, I stepped up as Project Lead for Ultron for six months, guiding a
              two-developer team through architecture decisions, code reviews, and Google Play
              launches while building tools used daily by buyers, sellers, field sales reps, and
              warehouse teams.
            </p>
          </div>

          <div className="paper-card mt-7 rounded-2xl p-5">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1E4D8C]">
              <Sparkles className="h-4 w-4" />
              <span>AI-Assisted Engineering Workflow</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#18181A]/85">
              I use <strong className="font-semibold">Claude Code</strong>,{' '}
              <strong className="font-semibold">Google Antigravity</strong>, and{' '}
              <strong className="font-semibold">OpenCode</strong> to accelerate scaffolding, test
              generation, and refactors—while keeping system architecture, security, and code review
              firmly in my own hands.
            </p>
          </div>
        </motion.div>

        {/* Experience Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <div className="paper-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#18181A]/12 pb-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#18181A] text-[#F5ECE3]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#18181A] sm:text-2xl">
                    {EXPERIENCE.role}
                  </h3>
                  <p className="text-sm font-medium text-[#575A60]">
                    {EXPERIENCE.company} · {EXPERIENCE.location}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-[#18181A]/15 bg-[#FFFBF5] px-3 py-1 font-mono text-xs font-medium text-[#18181A]">
                {EXPERIENCE.period}
              </span>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#E35342]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[#C24234]">
              <span>{EXPERIENCE.leadNote}</span>
            </div>

            <div className="mt-6 space-y-6">
              {EXPERIENCE.groups.map((group) => (
                <div key={group.heading}>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#575A60]">
                    {group.heading}
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#18181A]/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E35342]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
