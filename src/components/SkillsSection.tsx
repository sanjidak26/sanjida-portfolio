import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Binary,
  Blocks,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Table2,
  Terminal,
  Wind,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  languages: Code2,
  frameworks: Cpu,
  databases: Database,
  "auth-ai": Lock,
  "core-cs": Sparkles,
};

const SKILL_ICON_MAP: Record<string, { icon: LucideIcon; colorClass: string }> = {
  Java: { icon: Terminal, colorClass: "text-amber-600 dark:text-amber-400" },
  Python: { icon: Code2, colorClass: "text-sky-600 dark:text-sky-400" },
  JavaScript: { icon: Braces, colorClass: "text-yellow-600 dark:text-yellow-400" },
  SQL: { icon: Table2, colorClass: "text-indigo-600 dark:text-indigo-400" },
  HTML: { icon: FileCode2, colorClass: "text-orange-600 dark:text-orange-400" },
  CSS: { icon: Palette, colorClass: "text-blue-600 dark:text-blue-400" },
  "React.js": { icon: Atom, colorClass: "text-cyan-600 dark:text-cyan-400" },
  "Next.js": { icon: Globe, colorClass: "text-[#3F396D] dark:text-white" },
  "Node.js": { icon: Server, colorClass: "text-emerald-600 dark:text-emerald-400" },
  "Express.js": { icon: Layers, colorClass: "text-slate-700 dark:text-slate-300" },
  "Tailwind CSS": { icon: Wind, colorClass: "text-teal-600 dark:text-teal-400" },
  MongoDB: { icon: Database, colorClass: "text-emerald-600 dark:text-emerald-400" },
  Mongoose: { icon: HardDrive, colorClass: "text-rose-600 dark:text-rose-400" },
  DBMS: { icon: Table2, colorClass: "text-[#6F34FE] dark:text-[#A584FF]" },
  Git: { icon: GitBranch, colorClass: "text-orange-600 dark:text-orange-400" },
  GitHub: { icon: Github, colorClass: "text-[#3F396D] dark:text-white" },
  Vercel: { icon: Cloud, colorClass: "text-[#3F396D] dark:text-white" },
  "NextAuth.js": { icon: ShieldCheck, colorClass: "text-[#6F34FE] dark:text-[#A584FF]" },
  JWT: { icon: KeyRound, colorClass: "text-pink-600 dark:text-pink-400" },
  "Gemini AI (API integration)": {
    icon: Sparkles,
    colorClass: "text-blue-600 dark:text-blue-400",
  },
  "Data Structures & Algorithms": {
    icon: Binary,
    colorClass: "text-[#20C997]",
  },
  "Object-Oriented Programming (OOP)": {
    icon: Blocks,
    colorClass: "text-[#6F34FE] dark:text-[#A584FF]",
  },
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-pastel-section border-t border-indigo-100/60 py-14 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            Skills
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Technical Stack
          </h2>
        </div>

        {/* Clean Grouped Skill Rows */}
        <div className="mt-10 divide-y divide-indigo-100/80 rounded-3xl border border-indigo-100/80 bg-white px-5 shadow-2xs sm:px-8 dark:divide-slate-800/80 dark:border-slate-800 dark:bg-[#0D0B1F]">
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="flex flex-col gap-3.5 py-6 md:flex-row md:items-center md:gap-8"
              >
                {/* Category Label */}
                <div className="flex shrink-0 items-center gap-3 md:w-56">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#6F34FE]/10 text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                    <CategoryIcon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-[#3F396D] dark:text-white">
                    {category.label}
                  </h3>
                </div>

                {/* Technology Icon Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((skill) => {
                    const entry = SKILL_ICON_MAP[skill] ?? {
                      icon: Code2,
                      colorClass: "text-[#6F34FE] dark:text-[#A584FF]",
                    };
                    const SkillIcon = entry.icon;

                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-medium text-[#3F396D] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6F34FE]/45 hover:shadow-sm dark:border-slate-700/80 dark:bg-[#0D0B1F] dark:text-slate-200 dark:hover:border-[#6F34FE]/70"
                      >
                        <SkillIcon
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 ${entry.colorClass}`}
                        />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
