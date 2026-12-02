import { Code2, Cpu, Globe2, Layers3, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const PILLAR_ICONS = [Layers3, ShieldCheck, Cpu, Code2];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-indigo-100/60 bg-white py-12 sm:py-16 dark:border-slate-800/80 dark:bg-[#0D0B1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            About Me
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Building Reliable Full-Stack Software
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B6C82] sm:text-base dark:text-slate-300">
            {PROFILE.aboutNarrative[0]}
          </p>
        </div>

        {/* 4 Compact Capability Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.engineeringPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-indigo-100/80 bg-[#F8FAFF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6F34FE]/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#131129] dark:hover:border-[#6F34FE]/60"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6F34FE]/10 text-[#6F34FE] transition-colors group-hover:bg-[#20C997] group-hover:text-white dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 font-display text-base font-bold text-[#3F396D] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B6C82] dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Compact Inline Languages Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-indigo-100/80 bg-[#F8FAFF] px-4 py-3 dark:border-slate-800 dark:bg-[#131129]">
          <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#3F396D] dark:text-slate-200">
            <Globe2 className="h-4 w-4 text-[#6F34FE] dark:text-[#A584FF]" />
            <span>Languages:</span>
          </span>
          {PROFILE.languages.map((lang) => (
            <span
              key={lang.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1 text-xs font-medium text-[#6B6C82] dark:border-slate-700 dark:bg-[#0D0B1F] dark:text-slate-200"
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
      </div>
    </section>
  );
}
