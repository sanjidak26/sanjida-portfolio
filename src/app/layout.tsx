import type { Metadata } from "next";
import { JetBrains_Mono, Josefin_Sans, Poppins } from "next/font/google";
import "./globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjida Khatun | Full-Stack Developer (MERN & Next.js)",
  description:
    "Personal portfolio of Sanjida Khatun — Full-Stack Developer specializing in Next.js, React, Node.js, Express, MongoDB, NextAuth.js, JWT, and Gemini AI integrations. B.Tech CSE graduate from Narula Institute of Technology (June 2026, 8.45 SGPA) with 200+ DSA problems solved.",
  keywords: [
    "Sanjida Khatun",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Software Engineer Portfolio",
    "StockEasy",
    "Smart Expense Tracker",
  ],
  authors: [{ name: "Sanjida Khatun" }],
  openGraph: {
    title: "Sanjida Khatun | Full-Stack Developer (MERN & Next.js)",
    description:
      "Explore full-stack projects (StockEasy, Smart Expense Tracker), technical skills, education, and certifications of Sanjida Khatun.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${josefin.variable} ${poppins.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('sk-theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-[#3F396D] antialiased selection:bg-[#6F34FE]/15 selection:text-[#3F396D] dark:bg-[#0D0B1F] dark:text-slate-100 dark:selection:bg-[#6F34FE]/30 dark:selection:text-white">
        {children}
      </body>
    </html>
  );
}
