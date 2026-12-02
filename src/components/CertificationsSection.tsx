"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS, CertificationItem } from "@/data/portfolio";

function CertificatePreview({ cert }: { cert: CertificationItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6F34FE]/10 text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
          <BadgeCheck className="h-6 w-6" />
        </span>
        <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#6F34FE] dark:text-[#A584FF]">
          {cert.issuer}
        </p>
      </div>
    );
  }

  return (
    <Image
      src={cert.imageUrl}
      alt={cert.imageAlt}
      fill
      sizes="(max-width: 768px) 100vw, 33vw"
      className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
      onError={() => setFailed(true)}
    />
  );
}

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-t border-indigo-100/60 bg-white py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0D0B1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            Credentials &amp; Milestones
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Achievements &amp; Certifications
          </h2>
          <p className="mt-3 text-sm text-[#6B6C82] sm:text-base dark:text-slate-300">
            Verified credentials in Agentic AI, Artificial Intelligence, and Python, alongside SQL and algorithmic problem-solving milestones.
          </p>
        </div>

        {/* 3-Column Clean White Certification Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-100/90 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#6F34FE]/40 hover:shadow-md dark:border-slate-800 dark:bg-[#131129] dark:hover:border-[#6F34FE]/60"
            >
              <div>
                {/* Consistent Certificate / Badge Preview Stage */}
                <div className="relative h-48 w-full border-b border-indigo-100/80 bg-[#F8FAFF] sm:h-52 dark:border-slate-800 dark:bg-[#0D0B1F]/70">
                  <CertificatePreview cert={cert} />
                </div>

                {/* Certificate Title, Issuer & Brief Focus */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[#6F34FE] dark:text-[#A584FF]">
                      {cert.issuer}
                    </span>
                    {cert.year && (
                      <span className="rounded-full bg-[#F4F7FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#3F396D] dark:bg-[#0D0B1F] dark:text-slate-300">
                        {cert.year}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#3F396D] dark:text-white">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#6B6C82] dark:text-slate-300">
                    {cert.focus}
                  </p>
                </div>
              </div>

              {/* View Certificate Verification Button */}
              <div className="border-t border-indigo-100/70 px-6 py-4 dark:border-slate-800">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#20C997] px-5 py-2.5 font-display text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#19B385] hover:shadow-sm"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Achievements & Volunteering Row */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = idx === 0 ? Trophy : Users;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-indigo-100/80 bg-[#F8FAFF] p-6 shadow-xs transition-all hover:border-[#6F34FE]/40 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-[#131129] dark:hover:border-[#6F34FE]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                        idx === 0
                          ? "bg-[#20C997]/15 text-[#148F6B] dark:bg-[#20C997]/20 dark:text-[#45E0B1]"
                          : "bg-[#6F34FE]/12 text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1 font-mono text-xs font-semibold text-[#3F396D] dark:border-slate-700 dark:bg-[#0D0B1F] dark:text-slate-200">
                      {idx === 0 ? (
                        <Star className="h-3.5 w-3.5 text-amber-500" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-[#6F34FE]" />
                      )}
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#3F396D] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#6F34FE] dark:text-[#A584FF]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6B6C82] dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
