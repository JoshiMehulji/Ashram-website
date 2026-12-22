
"use client";

import Link from "next/link";
import {
  BookOpen,
  BookMarked,
  CalendarDays,
  ArrowUpRight,
  Languages,
  Sparkles,
  Flower2,
  Download,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const pdfLinks = [
  {
    title: "2023",
    languages: [
      {
        name: "Hindi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/Ly5S0JQL",
      },
    ],
  },
  {
    title: "2024",
    languages: [
      {
        name: "Hindi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/Gihm0JLD",
      },
    ],
  },
  {
    title: "2025",
    languages: [
      {
        name: "Hindi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/2zpwmTpT",
      },
      {
        name: "Marathi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/SmJFVD4D",
      },
      {
        name: "English",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/OnB1BRpR",
      },
    ],
  },
  {
    title: "2026",
    languages: [
      {
        name: "Hindi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/6vA30bwD",
      },
      {
        name: "Marathi",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/3yATHTwD",
      },
      {
        name: "English",
        url: "https://mega.nz/folder/yrhyXayb#8xpQ0S7_IqU4ZuAkgQb27w/folder/GvBBlBzB",
      },
    ],
  },
];

const languageStyles:any = {
  Hindi: "bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100",
  Marathi: "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100",
  English: "bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200",
};

export default function ShivGarimaPage() {
  return (
    <main className="overflow-hidden bg-[#faf7f1]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#302219]">

        {/* Decorative background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(200,135,60,0.23),transparent_55%)]" />

        <div className="absolute -left-32 -top-36 -z-10 h-96 w-96 rounded-full border border-[#d79a51]/20" />
        <div className="absolute -left-20 -top-24 -z-10 h-72 w-72 rounded-full border border-[#d79a51]/20" />
        <div className="absolute -bottom-48 -right-32 -z-10 h-[500px] w-[500px] rounded-full border border-[#d79a51]/20" />

        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-10 md:py-28">

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d79a51]/40 bg-[#d79a51]/10">
            <BookOpen className="h-8 w-8 text-[#e5b777]" />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d79a51]/30 bg-white/5 px-5 py-2">
            <Sparkles size={15} className="text-[#e5b777]" />
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#e5b777]">
              Spiritual Magazine
            </span>
          </div>

          <h1 className="font-serif text-5xl font-semibold tracking-wide text-[#fff9ef] md:text-7xl">
            Shiv Garima
          </h1>

          <div className="my-7 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#d79a51]/60" />
            <Flower2 className="h-6 w-6 text-[#d79a51]" />
            <span className="h-px w-12 bg-[#d79a51]/60" />
          </div>

          <p className="mx-auto max-w-2xl text-base leading-8 text-[#e9ded0]/75 md:text-lg">
            Explore the collection of Shiv Garima publications.
            Discover spiritual thoughts, teachings and inspiration
            through our year-wise editions.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <BookMarked size={16} className="text-[#d79a51]" />
              Year-wise Editions
            </span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-2">
              <Languages size={16} className="text-[#d79a51]" />
              Multiple Languages
            </span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-8 w-full rounded-t-[50%] bg-[#faf7f1]" />
      </section>


      {/* PUBLICATIONS SECTION */}
      <section className="px-5 py-16 md:px-10 md:py-24">

        <div className="mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#b87532]">
                <Sparkles size={15} />
                Explore Our Collection
              </p>

              <h2 className="font-serif text-3xl font-semibold text-[#33271e] md:text-5xl">
                Publications Archive
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#806b58] md:text-base">
                Select a year and choose your preferred language
                to explore the available Shiv Garima editions.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8dccb] bg-white px-5 py-3 text-sm font-medium text-[#806b58]">
              <CalendarDays size={17} className="text-[#b87532]" />
              2023 – 2026
            </div>
          </div>


          {/* Year cards */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {pdfLinks.sort((a:any, b:any) => b.title - a.title).map((year, index) => (
              <article
                key={year.title}
                className="group relative overflow-hidden rounded-3xl border border-[#eadcc9] bg-white p-7 shadow-[0_8px_30px_rgba(65,43,25,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#d5b58e] hover:shadow-[0_20px_45px_rgba(65,43,25,0.12)]"
              >

                {/* Card decoration */}
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#f8eee0] transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">

                  {/* Icon and year */}
                  <div className="mb-7 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8eee0] transition duration-300 group-hover:bg-[#b87532]">
                      <BookOpen className="h-6 w-6 text-[#b87532] transition group-hover:text-white" />
                    </div>

                    <span className="font-serif text-4xl font-bold text-[#e9ddce] transition group-hover:text-[#d8b58b]">
                      {year.title}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b87532]">
                    Shiv Garima
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#33271e]">
                    {year.title} Edition
                  </h3>

                  <div className="my-6 h-px bg-[#eee4d8]" />

                  {/* Language heading */}
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#655343]">
                    <Languages size={17} className="text-[#b87532]" />
                    Available Languages
                  </div>

                  {/* Language links */}
                  <div className="flex flex-wrap gap-2">
                    {year.languages.map((lang:any) => (
                      <a
                        key={lang.name}
                        href={lang.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${languageStyles[lang.name] || "border-[#eadcc9] bg-[#faf7f1] text-[#655343] hover:bg-[#f1e3d0]"}`}
                      >
                        {lang.name}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-8 flex items-center justify-between border-t border-[#eee4d8] pt-5">
                    <span className="text-xs text-[#9a8774]">
                      {year.languages.length}{" "}
                      {year.languages.length === 1 ? "Language" : "Languages"}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8eee0] text-[#b87532] transition duration-300 group-hover:bg-[#b87532] group-hover:text-white">
                      <ArrowRight size={17} />
                    </span>
                  </div>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>


      {/* BOTTOM QUOTE SECTION */}
      <section className="relative isolate overflow-hidden bg-[#302219] px-5 py-16 text-center md:py-20">

        <div className="absolute -left-32 -top-32 -z-10 h-80 w-80 rounded-full bg-[#c8873c]/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 -z-10 h-80 w-80 rounded-full bg-[#c8873c]/15 blur-3xl" />

        <div className="mx-auto max-w-3xl">

          <Flower2 className="mx-auto mb-6 h-8 w-8 text-[#d79a51]" />

          <h2 className="font-serif text-3xl font-semibold text-[#fff9ef] md:text-4xl">
            Wisdom That Inspires
            <span className="block text-[#e2b77c]">
              A Journey Within
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/60 md:text-base">
            May the words of wisdom bring peace to your heart,
            clarity to your thoughts and devotion to your journey.
          </p>

          <div className="mx-auto mt-8 h-px w-20 bg-[#d79a51]/60" />

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#d79a51]">
            Kashi Shivpuri Ashram
          </p>
        </div>
      </section>

    </main>
  );
}
