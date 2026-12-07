
"use client";

import Image from "next/image";
import Link from "next/link";
import { programs } from "@/data/data";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Sparkles,
  Heart,
  Flower2,
  Sun,
  ChevronRight,
  Quote,
} from "lucide-react";

export default function ProgramDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const slug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug;

  const data = programs.find((program) => program.slug === slug);

  if (!data) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f7f1e7] px-5 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#ead9c1]">
          <Flower2 className="h-10 w-10 text-[#b87532]" />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b87532]">
          Kashi Shivpuri Ashram
        </p>

        <h1 className="font-serif text-4xl font-bold text-[#33271e]">
          Page Not Found
        </h1>

        <p className="mt-4 max-w-md leading-7 text-[#806b58]">
          The spiritual journey you are looking for could not be found.
          Please return and explore our other pages.
        </p>

        <button
          onClick={() => router.back()}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#33271e] px-7 py-3.5 font-semibold text-white transition hover:bg-[#b87532]"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-[#faf7f1]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#302219]">

        <div className="absolute inset-0 -z-10 opacity-20">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-[#e2b77c]" />
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-[#e2b77c]" />
          <div className="absolute -right-40 -bottom-52 h-[550px] w-[550px] rounded-full border border-[#e2b77c]" />
          <div className="absolute -right-20 -bottom-32 h-[400px] w-[400px] rounded-full border border-[#e2b77c]" />
        </div>

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(200,135,60,0.22),transparent_50%)]" />

        <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-10 md:pb-32 md:pt-14">

          {/* Navigation */}
          <div className="mb-16 flex flex-wrap items-center justify-between gap-5">
            <button
              onClick={() => router.back()}
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm text-white/90 backdrop-blur-sm transition hover:border-[#d79a51] hover:bg-[#d79a51] hover:text-[#302219]"
            >
              <ArrowLeft size={17} className="transition group-hover:-translate-x-1" />
              Back
            </button>

            <div className="flex items-center gap-2 text-sm text-white/50">
              <Link href="/" className="transition hover:text-[#e7bd82]">
                Home
              </Link>
              <ChevronRight size={14} />
              <span className="text-[#e7bd82]">Spiritual Heritage</span>
            </div>
          </div>

          {/* Hero content */}
          <div className="mx-auto max-w-4xl text-center">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d79a51]/30 bg-[#d79a51]/10 px-5 py-2.5">
              <Sun size={16} className="text-[#e8b873]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#e8b873]">
                A Journey of Devotion & Wisdom
              </span>
            </div>

            <h1 className="font-serif text-2xl font-semibold leading-tight text-[#fff9ef] sm:text-4xl">
              {data.title}
            </h1>

            <div className="mx-auto my-8 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#d79a51]/50" />
              <Flower2 className="h-6 w-6 text-[#d79a51]" />
              <span className="h-px w-12 bg-[#d79a51]/50" />
            </div>

            <p className="mx-auto max-w-2xl text-base leading-8 text-[#e9ded0]/75 md:text-lg">
              Explore the life, teachings and spiritual heritage
              that continue to inspire the path of devotion and inner peace.
            </p>

          </div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 h-10 w-full rounded-t-[50%] bg-[#faf7f1] md:h-14" />
      </section>


      {/* MAIN CONTENT */}
      <section className="relative px-5 pb-20 pt-4 md:px-10 md:pb-28">

        <div className="mx-auto max-w-6xl">

          {/* FEATURE IMAGE */}
          <div className="relative mx-auto -mt-5 max-w-5xl">

            <div className="absolute -inset-3 rounded-[2rem] border border-[#d6b58b]/50" />

            <div className="relative overflow-hidden rounded-[1.6rem] bg-[#eee4d5] shadow-[0_25px_70px_rgba(65,43,25,0.15)]">

              <div className="relative h-[280px] w-full sm:h-[420px] md:h-[590px]">
                <Image
                  src={data.image}
                  alt={data.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="object-contain"
                />
              </div>

              <div className="pointer-events-none absolute inset-0 border border-white/40" />
            </div>
          </div>


          {/* INTRODUCTION */}
          <div className="mx-auto mb-16 mt-16 max-w-3xl text-center">

            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#b87532]">
              <Sparkles size={15} />
              Discover the Journey
            </span>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#33271e] md:text-5xl">
              A Life of Purpose,
              <span className="block text-[#b87532]">Devotion & Inspiration</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#806b58]">
              Every spiritual journey carries a message of faith,
              wisdom and self-discovery. Learn more about the journey
              and the legacy behind this sacred tradition.
            </p>
          </div>


          {/* LIFE DETAILS */}
          {(data.Birth || data.Mahasamadhi) && (
            <div className="mx-auto mb-16 grid max-w-4xl gap-5 sm:grid-cols-2">

              {data.Birth && (
                <div className="group flex items-center gap-5 rounded-2xl border border-[#eadcc9] bg-white p-6 shadow-[0_8px_30px_rgba(65,43,25,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f8eee0] transition group-hover:bg-[#b87532]">
                    <CalendarDays className="h-6 w-6 text-[#b87532] transition group-hover:text-white" />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b18b61]">
                      Birth
                    </p>
                    <p className="mt-2 font-serif text-xl font-semibold text-[#33271e]">
                      {data.Birth}
                    </p>
                  </div>
                </div>
              )}

              {data.Mahasamadhi && (
                <div className="group flex items-center gap-5 rounded-2xl border border-[#eadcc9] bg-white p-6 shadow-[0_8px_30px_rgba(65,43,25,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f8eee0] transition group-hover:bg-[#b87532]">
                    <Sparkles className="h-6 w-6 text-[#b87532] transition group-hover:text-white" />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b18b61]">
                      Mahasamadhi
                    </p>
                    <p className="mt-2 font-serif text-xl font-semibold text-[#33271e]">
                      {data.Mahasamadhi}
                    </p>
                  </div>
                </div>
              )}

            </div>
          )}


          {/* BIOGRAPHY SECTION */}
          <div className="mx-auto max-w-5xl">

            <div className="grid gap-10 lg:grid-cols-[0.75fr_2fr] lg:gap-16">

              {/* Left heading */}
              <div className="lg:sticky lg:top-28 lg:self-start">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1e3d0]">
                  <Heart className="h-7 w-7 text-[#b87532]" />
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#b87532]">
                  The Story
                </p>

                <h2 className="font-serif text-3xl font-semibold leading-tight text-[#33271e] md:text-4xl">
                  Life & Spiritual Journey
                </h2>

                <div className="mt-6 h-1 w-16 rounded-full bg-[#c8873c]" />

                <p className="mt-6 text-sm leading-7 text-[#8a7561]">
                  Discover the values, teachings and inspiration
                  that make this journey meaningful.
                </p>
              </div>


              {/* Right content */}
              <div className="rounded-3xl border border-[#eadcc9] bg-white p-7 shadow-[0_12px_45px_rgba(65,43,25,0.05)] md:p-11">

                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#c8873c]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#b87532]">
                    Biography
                  </span>
                </div>

                <p className="whitespace-pre-line text-base leading-[2.1] text-[#655343] md:text-lg">
                  {data.content}
                </p>

                {/* Quote */}
                <div className="relative mt-12 overflow-hidden rounded-2xl bg-[#f8f1e7] p-7 md:p-9">

                  <Quote className="absolute right-5 top-5 h-16 w-16 text-[#d7b58d]/30" />

                  <div className="relative">
                    <Flower2 className="mb-5 h-6 w-6 text-[#b87532]" />

                    <p className="max-w-xl font-serif text-xl italic leading-9 text-[#684b32] md:text-2xl">
                      The path of spirituality begins with devotion,
                      continues with awareness, and leads towards inner peace.
                    </p>

                    <div className="mt-6 h-1 w-12 rounded-full bg-[#c8873c]" />
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>


      {/* BOTTOM CTA */}
      <section className="relative isolate overflow-hidden bg-[#302219] px-5 py-20 text-center md:py-24">

        <div className="absolute -left-40 -top-40 -z-10 h-96 w-96 rounded-full bg-[#c8873c]/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 -z-10 h-96 w-96 rounded-full bg-[#c8873c]/15 blur-3xl" />

        <div className="mx-auto max-w-3xl">

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d79a51]/40 bg-[#d79a51]/10">
            <Flower2 className="h-8 w-8 text-[#e8b873]" />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d79a51]">
            Kashi Shivpuri Ashram
          </p>

          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#fff9ef] md:text-5xl">
            Continue Your Journey
            <span className="mt-2 block text-[#e2b77c]">
              Towards Inner Peace
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/60">
            Explore more spiritual teachings, programs and the
            timeless wisdom of our Ashram.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-[#c8873c] px-8 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#d99a55]"
            >
              Explore More
              <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:border-[#d79a51] hover:bg-white/10"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>

          </div>
        </div>
      </section>

    </main>
  );
}
