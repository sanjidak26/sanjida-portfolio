import Image from "next/image";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import TypingTitle from "@/components/TypingTitle";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="bg-hero-wash relative overflow-hidden py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Matching Reference Structure */}
          <div className="min-w-0 lg:col-span-7">
            <p
              style={{ animationDelay: "0ms" }}
              className="animate-hero-up text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl lg:text-[40px] dark:text-slate-200"
            >
              Hello! I Am
            </p>

            <h1
              style={{ animationDelay: "70ms" }}
              className="animate-hero-up mt-1 text-4xl font-extrabold tracking-tight text-[#6F34FE] sm:text-5xl lg:text-[52px] lg:leading-[1.1] dark:text-[#9D7BFF]"
            >
              {PROFILE.name}
            </h1>

            <div
              style={{ animationDelay: "140ms" }}
              className="animate-hero-up"
            >
              <TypingTitle />
            </div>

            <p
              style={{ animationDelay: "210ms" }}
              className="animate-hero-up mt-4 max-w-xl text-sm leading-relaxed text-[#6B6C82] sm:text-base dark:text-slate-300"
            >
              I am a B.Tech Computer Science &amp; Engineering graduate from Narula Institute of Technology (June 2026, 8.45 SGPA), specializing in building production-ready web applications with the MERN stack and Next.js. From designing MongoDB schemas and securing role-based workflows with NextAuth.js and JWT to integrating Gemini AI for actionable insights, I focus on shipping clean, reliable software—backed by 200+ solved DSA problems and a 5-Star Gold SQL Badge on HackerRank.
            </p>

            {/* Primary Mint Pill CTA + Download Resume */}
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-hero-up mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#20C997] px-9 py-3 text-sm font-semibold text-white shadow-md shadow-[#20C997]/25 transition-all hover:-translate-y-0.5 hover:bg-[#19B385] hover:shadow-lg"
              >
                Hire Me
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-[#6F34FE]/30 bg-white px-6 py-3 text-sm font-semibold text-[#3F396D] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#6F34FE] hover:text-[#6F34FE] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#9D7BFF]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons Strip Below CTA */}
            <div
              style={{ animationDelay: "350ms" }}
              className="animate-hero-up mt-7 flex items-center gap-4"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub — github.com/sanjidak26"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#24292F] shadow-sm ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:text-[#6F34FE] dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0A66C2] shadow-sm ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:ring-[#0A66C2]/50 dark:bg-slate-900 dark:text-[#3898FF] dark:ring-slate-800"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                title={PROFILE.email}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#6F34FE] shadow-sm ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:ring-[#6F34FE]/50 dark:bg-slate-900 dark:text-[#A584FF] dark:ring-slate-800"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Reference-Style Vertical Portrait */}
          <div className="min-w-0 lg:col-span-5">
            <div className="animate-hero-photo flex justify-center">
              <div className="animate-float-slow relative aspect-[3/4] w-full max-w-[290px] overflow-hidden rounded-xl shadow-xl shadow-indigo-950/12 ring-1 ring-indigo-100/90 transition-transform duration-500 hover:scale-[1.015] sm:max-w-[320px] lg:max-w-[350px] dark:shadow-black/50 dark:ring-slate-800">
                <Image
                  src={PROFILE.profileImage}
                  alt={`${PROFILE.name} profile photograph`}
                  fill
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 320px, 350px"
                  className="object-cover object-[50%_64%]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
