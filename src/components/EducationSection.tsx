import { EDUCATION } from "@/data/portfolio";

export default function EducationSection() {
  const [primary, ...schooling] = EDUCATION;

  return (
    <section
      id="education"
      className="bg-pastel-section border-t border-indigo-100/60 py-12 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            Education
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Academic Background
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          {/* Primary Degree Row */}
          {primary && (
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100/80 bg-white px-6 py-5 shadow-2xs sm:flex-row sm:items-center sm:px-8 sm:py-6 dark:border-slate-800 dark:bg-[#0D0B1F]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#3F396D] sm:text-xl dark:text-white">
                  {primary.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#6F34FE] sm:text-base dark:text-[#A584FF]">
                  {primary.institution}
                </p>
                <p className="mt-0.5 text-xs text-[#6B6C82] sm:text-sm dark:text-slate-400">
                  {primary.boardOrDetails}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                <span className="text-xs font-medium text-[#6B6C82] sm:text-sm dark:text-slate-300">
                  {primary.period}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#20C997]/12 px-3.5 py-1 font-display text-xs font-bold text-[#148F6B] sm:text-sm dark:bg-[#20C997]/20 dark:text-[#45E0B1]">
                  {primary.score}
                  {primary.highlight ? ` (${primary.highlight})` : ""}
                </span>
              </div>
            </div>
          )}

          {/* Compact Secondary Schooling Details */}
          <div className="grid divide-y divide-indigo-100/80 rounded-2xl border border-indigo-100/80 bg-white/90 sm:grid-cols-2 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D0B1F]/90">
            {schooling.map((item) => (
              <div
                key={item.degree}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-[#3F396D] sm:text-base dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#6B6C82] sm:text-sm dark:text-slate-300">
                    {item.institution} ({item.boardOrDetails})
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6C82]/85 dark:text-slate-400">
                    {item.period}
                  </p>
                </div>

                <span className="shrink-0 font-display text-base font-bold text-[#6F34FE] sm:text-lg dark:text-[#A584FF]">
                  {item.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
