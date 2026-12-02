"use client";

import { FormEvent, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCopy = async (value: string, field: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMsg({
        type: "error",
        text: "Please enter your name, email address, and message before sending.",
      });
      return;
    }

    const emailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const emailBody = encodeURIComponent(
      `Hi Sanjida,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n(${email.trim()})`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${emailSubject}&body=${emailBody}`;
    setStatusMsg({
      type: "success",
      text: `Opening your email client to send a message to ${PROFILE.email}. You can also copy her email directly on the left.`,
    });
  };

  return (
    <section
      id="contact"
      className="bg-pastel-section border-t border-indigo-100/60 py-14 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#6F34FE] dark:text-[#A584FF]">
            Contact
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#3F396D] sm:text-4xl dark:text-white">
            Get In Touch
          </h2>
          <p className="mt-3 text-sm text-[#6B6C82] sm:text-base dark:text-slate-300">
            Open to SDE and Full-Stack Developer opportunities. Feel free to reach out directly via email, phone, or LinkedIn.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0D0B1F]">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6F34FE]/10 text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6C82] dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-semibold text-[#3F396D] hover:text-[#6F34FE] dark:text-white dark:hover:text-[#A584FF]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, "email")}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-100 bg-[#F8FAFF] px-3 py-1.5 text-xs font-medium text-[#3F396D] transition-colors hover:border-[#6F34FE] dark:border-slate-700 dark:bg-[#131129] dark:text-slate-200"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#20C997]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0D0B1F]">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20C997]/15 text-[#148F6B] dark:bg-[#20C997]/20 dark:text-[#45E0B1]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6C82] dark:text-slate-400">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-semibold text-[#3F396D] hover:text-[#6F34FE] dark:text-white dark:hover:text-[#A584FF]"
                  >
                    +91 {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, "phone")}
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-indigo-100 bg-[#F8FAFF] px-3 py-1.5 text-xs font-medium text-[#3F396D] transition-colors hover:border-[#6F34FE] dark:border-slate-700 dark:bg-[#131129] dark:text-slate-200"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#20C997]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-indigo-100/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0D0B1F]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6F34FE]/10 text-[#6F34FE] dark:bg-[#6F34FE]/20 dark:text-[#A584FF]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6C82] dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-[#3F396D] dark:text-white">
                  {PROFILE.fullAddress}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-3 font-display text-sm font-semibold text-[#3F396D] shadow-xs transition-all hover:border-[#0A66C2] hover:text-[#0A66C2] dark:border-slate-800 dark:bg-[#0D0B1F] dark:text-slate-200 dark:hover:border-[#3898FF]"
              >
                <Linkedin className="h-4 w-4 text-[#0A66C2] dark:text-[#3898FF]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-3 font-display text-sm font-semibold text-[#3F396D] shadow-xs transition-all hover:border-[#6F34FE] hover:text-[#6F34FE] dark:border-slate-800 dark:bg-[#0D0B1F] dark:text-slate-200"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#20C997] px-5 py-3.5 font-display text-sm font-semibold text-white shadow-md shadow-[#20C997]/20 transition-all hover:-translate-y-0.5 hover:bg-[#19B385] hover:shadow-lg"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Interactive Message Form */}
          <div className="min-w-0 rounded-3xl border border-indigo-100/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0D0B1F]">
            <h3 className="font-display text-xl font-bold text-[#3F396D] dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#6B6C82] dark:text-slate-300">
              Hiring for an internship, SDE role, or collaborative project? Send a quick message below.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#3F396D] dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-indigo-100 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#3F396D] placeholder:text-slate-400 focus:border-[#6F34FE] focus:bg-white dark:border-slate-800 dark:bg-[#131129] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#0D0B1F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#3F396D] dark:text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recruiter@company.com"
                    className="mt-1.5 w-full rounded-xl border border-indigo-100 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#3F396D] placeholder:text-slate-400 focus:border-[#6F34FE] focus:bg-white dark:border-slate-800 dark:bg-[#131129] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#0D0B1F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#3F396D] dark:text-slate-300"
                >
                  Subject / Opportunity
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Full-Stack Developer / SDE Opportunity"
                  className="mt-1.5 w-full rounded-xl border border-indigo-100 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#3F396D] placeholder:text-slate-400 focus:border-[#6F34FE] focus:bg-white dark:border-slate-800 dark:bg-[#131129] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#0D0B1F]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#3F396D] dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or project questions..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-indigo-100 bg-[#F8FAFF] px-3.5 py-2.5 text-sm text-[#3F396D] placeholder:text-slate-400 focus:border-[#6F34FE] focus:bg-white dark:border-slate-800 dark:bg-[#131129] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-[#0D0B1F]"
                />
              </div>

              {statusMsg && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                    statusMsg.type === "error"
                      ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#20C997] px-8 py-3 font-display text-sm font-semibold text-white shadow-md shadow-[#20C997]/25 transition-all hover:-translate-y-0.5 hover:bg-[#19B385] hover:shadow-lg sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
