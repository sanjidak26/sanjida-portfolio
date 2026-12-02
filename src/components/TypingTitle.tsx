"use client";

import { useEffect, useState } from "react";

const FULL_TITLE = "Full-Stack Developer | MERN & Next.js";

export default function TypingTitle() {
  const [displayed, setDisplayed] = useState(FULL_TITLE);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplayed(FULL_TITLE);
      return;
    }

    let index = 0;
    setDisplayed("");

    const interval = window.setInterval(() => {
      index += 1;
      setDisplayed(FULL_TITLE.slice(0, index));
      if (index >= FULL_TITLE.length) {
        window.clearInterval(interval);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <p
      aria-label={FULL_TITLE}
      className="mt-2 flex min-h-[1.75rem] items-center font-display text-base font-semibold tracking-wide text-[#3F396D]/85 sm:text-lg dark:text-slate-300"
    >
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="animate-caret ml-0.5 inline-block h-5 w-[2.5px] rounded-full bg-[#6F34FE] dark:bg-[#A584FF]"
      />
    </p>
  );
}
