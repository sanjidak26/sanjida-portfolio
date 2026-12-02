"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface LightboxState {
  projectTitle: string;
  src: string;
  alt: string;
  liveUrl: string;
}

export default function ProjectsSection() {
  const [activeImageByProject, setActiveImageByProject] = useState<
    Record<string, number>
  >({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const getActiveSlide = (project: ProjectItem) => {
    const idx = activeImageByProject[project.id] ?? 0;
    if (project.gallery && project.gallery[idx]) {
      return project.gallery[idx];
    }
    return {
      label: "Live Preview",
      src: project.screenshot,
      alt: project.screenshotAlt,
    };
  };

  return (
    <section
      id="projects"
      className="border-t border-indigo-100/60 bg-white py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0D0B1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            Projects
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Featured Full-Stack Work
          </h2>
          <p className="mt-3 text-sm text-[#6B6C82] sm:text-base dark:text-slate-300">
            Production web applications built end-to-end and captured directly from live Vercel deployments.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {PROJECTS.map((project, index) => {
            const activeSlide = getActiveSlide(project);
            const activeIdx = activeImageByProject[project.id] ?? 0;
            const reverseLayout = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-3xl border border-indigo-100/80 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-[#0D0B1F]"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Visual Preview Column */}
                  <div
                    className={`min-w-0 flex flex-col justify-center gap-4 bg-[#F8FAFF] p-5 sm:p-7 lg:col-span-6 dark:bg-[#161333] ${
                      reverseLayout ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-slate-950 shadow-md dark:border-slate-700/80">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-3.5 py-2">
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 max-w-full truncate rounded-md bg-slate-800/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-300 transition-colors hover:text-[#20C997]"
                        >
                          {project.liveDisplay}
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              projectTitle: `${project.title} — ${activeSlide.label}`,
                              src: activeSlide.src,
                              alt: activeSlide.alt,
                              liveUrl: project.liveUrl,
                            })
                          }
                          aria-label={`Expand ${project.title} screenshot`}
                          className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            projectTitle: `${project.title} — ${activeSlide.label}`,
                            src: activeSlide.src,
                            alt: activeSlide.alt,
                            liveUrl: project.liveUrl,
                          })
                        }
                        className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-slate-950"
                      >
                        <Image
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                          Click to enlarge
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs font-medium text-[#6B6C82] dark:text-slate-400">
                        {project.category}
                      </span>

                      {project.gallery && project.gallery.length > 1 && (
                        <div className="inline-flex rounded-full border border-indigo-100 bg-white p-0.5 dark:border-slate-700 dark:bg-[#0D0B1F]">
                          {project.gallery.map((slide, sIdx) => (
                            <button
                              key={slide.label}
                              type="button"
                              onClick={() =>
                                setActiveImageByProject((prev) => ({
                                  ...prev,
                                  [project.id]: sIdx,
                                }))
                              }
                              className={`rounded-full px-3 py-1 font-display text-xs font-semibold transition-colors ${
                                activeIdx === sIdx
                                  ? "bg-[#6F34FE] text-white"
                                  : "text-[#6B6C82] hover:text-[#3F396D] dark:text-slate-300 dark:hover:text-white"
                              }`}
                            >
                              {slide.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Project Details Column */}
                  <div
                    className={`min-w-0 flex flex-col justify-between p-6 sm:p-7 lg:col-span-6 ${
                      reverseLayout ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6F34FE]/10 px-3 py-1 font-display text-xs font-semibold text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                          {project.role}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#6B6C82] dark:text-slate-400">
                          <Calendar className="h-3.5 w-3.5" />
                          {project.period}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-[#3F396D] dark:text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#6F34FE] dark:text-[#A584FF]">
                        {project.subtitle}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#6B6C82] dark:text-slate-300">
                        {project.summary}
                      </p>

                      <div className="mt-3.5 rounded-xl border border-indigo-100/80 bg-[#F8FAFF] px-3.5 py-2.5 text-xs leading-relaxed text-[#6B6C82] dark:border-slate-800 dark:bg-[#131129] dark:text-slate-300">
                        <span className="font-semibold text-[#3F396D] dark:text-white">
                          Problem Solved:{" "}
                        </span>
                        {project.problemSolved}
                      </div>

                      <ul className="mt-4 space-y-2">
                        {project.highlights.slice(0, 3).map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-snug text-[#6B6C82] dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#20C997]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-indigo-100 bg-[#F8FAFF] px-3 py-1 font-mono text-[11px] font-medium text-[#3F396D] dark:border-slate-800 dark:bg-[#131129] dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-indigo-100/70 pt-4 dark:border-slate-800">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#20C997] px-6 py-2.5 font-display text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#19B385] hover:shadow-md"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#6F34FE]/30 bg-white px-5 py-2.5 font-display text-xs font-semibold text-[#3F396D] transition-colors hover:border-[#6F34FE] hover:text-[#6F34FE] dark:border-slate-700 dark:bg-[#131129] dark:text-slate-200 dark:hover:border-[#9D7BFF]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>View Source</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.projectTitle}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 text-white">
              <span className="font-display text-sm font-semibold">
                {lightbox.projectTitle}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={lightbox.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#20C997] px-3.5 py-1 font-display text-xs font-semibold text-white hover:bg-[#19B385]"
                >
                  <ExternalLink className="h-3 w-3" />
                  Open Live Site
                </a>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative aspect-video w-full bg-slate-950">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
