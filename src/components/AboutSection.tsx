import { Code2, Cpu, Globe2, Layers3, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

const PILLAR_ICONS = [Layers3, ShieldCheck, Cpu, Code2];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-indigo-100/60 bg-white py-12 sm:py-16 dark:border-slate-800/80 dark:bg-[#0D0B1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="type-eyebrow">About Me</p>
            <h2 className="type-section-title">
              Building Reliable Full-Stack Software
            </h2>
            <p className="type-section-lead">{PROFILE.aboutNarrative[0]}</p>
          </div>
        </Reveal>

        {/* 4 Compact Capability Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.engineeringPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delay={idx * 90}>
                <div className="group h-full rounded-2xl border border-indigo-100/80 bg-[#F8FAFF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6F34FE]/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#131129] dark:hover:border-[#6F34FE]/60">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6F34FE]/10 text-[#6F34FE] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#20C997] group-hover:text-white dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold leading-snug text-[#3F396D] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="type-body mt-1.5">{pillar.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Compact Inline Languages Strip */}
        <Reveal delay={280}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-indigo-100/80 bg-[#F8FAFF] px-4 py-3 dark:border-slate-800 dark:bg-[#131129]">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3F396D] dark:text-slate-200">
              <Globe2 className="h-4 w-4 text-[#6F34FE] dark:text-[#A584FF]" />
              <span>Languages:</span>
            </span>
            {PROFILE.languages.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1 text-xs font-medium text-[#6B6C82] transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-700 dark:bg-[#0D0B1F] dark:text-slate-200"
              >
                <span className="font-semibold text-[#3F396D] dark:text-white">
                  {lang.name}
                </span>
                <span className="text-slate-400">&bull;</span>
                <span className="font-semibold text-[#20C997]">
                  {lang.level}
                </span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
