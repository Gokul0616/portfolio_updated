import { useState } from 'react';
import { Award, GraduationCap, Languages } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, LANGUAGES, SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsAndCredentials() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#E35342]">
              04 // SKILLS &amp; CREDENTIALS
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-[#F5ECE3] sm:text-4xl">
              Technical stack &amp; foundations
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-[#E35342] text-[#FFFBF5]'
                  : 'border border-[#F5ECE3]/15 bg-[#222226] text-[#F5ECE3]/75 hover:text-[#F5ECE3]'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  activeTab === cat.id
                    ? 'bg-[#E35342] text-[#FFFBF5]'
                    : 'border border-[#F5ECE3]/15 bg-[#222226] text-[#F5ECE3]/75 hover:text-[#F5ECE3]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div key={category.id} className="paper-card rounded-2xl p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E35342]">
                {category.label}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#18181A]/12 bg-[#FFFBF5] px-2.5 py-1 text-xs font-medium text-[#18181A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* Education */}
          <div className="paper-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1E4D8C]">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            <h3 className="mt-3 font-serif text-lg font-semibold text-[#18181A]">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-sm text-[#575A60]">{EDUCATION.school}</p>
            <div className="mt-4 flex items-center justify-between border-t border-[#18181A]/12 pt-3 font-mono text-xs text-[#18181A]">
              <span>{EDUCATION.period}</span>
              <span className="font-semibold text-[#2D7A5E]">CGPA: {EDUCATION.cgpa}</span>
            </div>
          </div>

          {/* Certifications */}
          <div className="paper-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#C88A1E]">
              <Award className="h-4 w-4" />
              <span>Certifications</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="text-sm">
                  <div className="font-semibold text-[#18181A]">{cert.title}</div>
                  <div className="font-mono text-xs text-[#575A60]">{cert.issuer}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="paper-card rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#2D7A5E]">
              <Languages className="h-4 w-4" />
              <span>Languages</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {LANGUAGES.map((lang) => (
                <li key={lang.name} className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#18181A]">{lang.name}</span>
                  <span className="font-mono text-xs text-[#575A60]">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
