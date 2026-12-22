
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Flower2,
  Heart,
  Sparkles,
  Sun,
  BookOpen,
} from "lucide-react";

const page = () => {
  const router = useRouter();

  return (
    <main className="overflow-hidden bg-[#faf7f1]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#302219]">

        {/* Decorative background */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(200,135,60,0.22),transparent_55%)]" />

        <div className="absolute -left-32 -top-32 -z-10 h-80 w-80 rounded-full border border-[#d79a51]/20" />
        <div className="absolute -left-20 -top-20 -z-10 h-56 w-56 rounded-full border border-[#d79a51]/20" />
        <div className="absolute -right-40 -bottom-40 -z-10 h-96 w-96 rounded-full border border-[#d79a51]/20" />

        <div className="mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-10 md:pb-32">

          {/* Back navigation */}
          <button
            onClick={() => router.back()}
            className="group mb-16 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition duration-300 hover:border-[#d79a51] hover:bg-[#d79a51] hover:text-[#302219]"
          >
            <ArrowLeft
              size={17}
              className="transition group-hover:-translate-x-1"
            />
            Back
          </button>

          {/* Hero content */}
          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d79a51]/40 bg-[#d79a51]/10">
              <Flower2 className="h-8 w-8 text-[#e5b777]" />
            </div>

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d79a51]/30 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e5b777]">
              <Sparkles size={14} />
              Inner Peace & Awareness
            </span>

            <h1 className="font-serif text-5xl font-semibold tracking-wide text-[#fff9ef] md:text-7xl">
              Meditation
            </h1>

            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#d79a51]/60" />
              <Sun className="h-5 w-5 text-[#d79a51]" />
              <span className="h-px w-12 bg-[#d79a51]/60" />
            </div>

            <p className="mx-auto max-w-2xl text-base leading-8 text-[#e9ded0]/75 md:text-lg">
              Discover the essence of Dhyaan — a journey towards
              self-awareness, devotion and inner transformation.
            </p>

          </div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 h-10 w-full rounded-t-[50%] bg-[#faf7f1]" />
      </section>


      {/* IMAGE SECTION */}
      <section className="px-5 pt-4 md:px-10">

        <div className="relative mx-auto max-w-5xl">

          <div className="absolute -inset-3 rounded-[2rem] border border-[#d6b58b]/50" />

          <div className="relative overflow-hidden rounded-[1.6rem] bg-[#eee4d5] shadow-[0_25px_70px_rgba(65,43,25,0.15)]">

            <div className="relative h-[280px] w-full sm:h-[400px] md:h-[540px]">
              <Image
                src="/assets/images/meditation.jpg"
                alt="Meditation and spiritual practice"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1100px"
                className="object-cover object-top"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#302219]/25 via-transparent to-transparent" />
          </div>

        </div>
      </section>


      {/* INTRODUCTION */}
      <section className="px-5 pb-12 pt-20 md:px-10">

        <div className="mx-auto max-w-3xl text-center">

          <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-[#b87532]">
            <Sparkles size={15} />
            The Art of Dhyaan
          </span>

          <h2 className="font-serif text-3xl font-semibold leading-tight text-[#33271e] md:text-5xl">
            Journey Towards
            <span className="block text-[#b87532]">
              Inner Transformation
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-[#806b58] md:text-lg">
            Meditation is a journey of self-discovery, awareness
            and spiritual growth. Explore the teachings of Dhyaan
            and its significance in spiritual life.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#c8873c]" />

        </div>
      </section>


      {/* CONTENT SECTION */}
      <section className="px-5 pb-20 md:px-10 md:pb-28">

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">

          {/* Sidebar */}
          <aside className="h-fit rounded-3xl border border-[#eadcc9] bg-white p-7 shadow-[0_10px_35px_rgba(65,43,25,0.05)] lg:sticky lg:top-28">

            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8eee0]">
              <Heart className="h-7 w-7 text-[#b87532]" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.23em] text-[#b87532]">
              Spiritual Wisdom
            </p>

            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#33271e]">
              Understanding Meditation
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#806b58]">
              Explore the significance of Dhyaan, Sadhana
              and the spiritual journey described in these teachings.
            </p>

            <div className="my-7 h-px bg-[#eee4d8]" />

            <div className="space-y-4">

              <div className="flex items-center gap-3 text-sm text-[#655343]">
                <Sun size={18} className="text-[#b87532]" />
                Inner Awareness
              </div>

              <div className="flex items-center gap-3 text-sm text-[#655343]">
                <Flower2 size={18} className="text-[#b87532]" />
                Spiritual Growth
              </div>

              <div className="flex items-center gap-3 text-sm text-[#655343]">
                <Heart size={18} className="text-[#b87532]" />
                Devotion & Surrender
              </div>

            </div>
          </aside>


          {/* Main reading card */}
          <article className="rounded-3xl border border-[#eadcc9] bg-white p-6 shadow-[0_12px_45px_rgba(65,43,25,0.05)] sm:p-9 md:p-12">

            <div className="mb-9 flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f8eee0]">
                <BookOpen className="h-6 w-6 text-[#b87532]" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b87532]">
                  Explore the Teachings
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#33271e]">
                  The Essence of Dhyaan
                </h2>
              </div>

            </div>

            <div className="space-y-7 text-[15px] leading-[2] text-[#655343] md:text-base">

              <p>
                Dhyaan (meditation) is the process of becoming attuned
                with the self, thoughtless, and free of all burdens.
                True Dhyaan happens only after Sadguru activates
                Kundalini Shakti. Dhyaan cannot be performed or taught.
                It is the result of Sadguru’s grace.
              </p>

              <p>
                Dhyaan is the cleansing of mind. One is immersed in the
                joy of various kriyaas. Sadhak does not need to search
                for pleasures in the world out. Sadhak discovers Teerth
                (sacred places), Vrata (religious course), festivals,
                Gods, all in himself.
              </p>

              <p>
                Sadhana (an ego-transcending spiritual practice) clears
                the path of Kundalini Shakti so it can unite with God
                Shiva. This same power fulfills every wish of the
                Sadhak. It grants extra sensory vision and abilities of
                a Siddha (superhuman), clears the nervous system, causes
                ashta satvik feelings (8 pure emotions), activates the
                third eye, and finally eliminates the threat of death.
              </p>

              <p>
                Dhyaan purifies the mind and speech, provides endless
                energy, and creates non-binding love. Sadhak’s face
                glows with mystical charm. When Dhyaan blossoms, Sadhak
                attains the ultimate state of being and achieves
                Nirvana. Samadhi is the eventual result of Dhyaan.
                Samadhi occurs when physical, metaphysical and
                psychological unease ends. Dhyaan helps Sadhak
                transcend this unease.
              </p>

              <p>
                If one thinks this to be the final birth and is
                determined to find the decisive treasures then
                Sadguru’s grace opens the channel for Shiva and
                Shakti’s union. Doors will open on their own.
              </p>

              <p>
                Sadguru is committed to take his disciples till that
                very point. In fact, Sadguru is the one who works
                through his disciple. Hence we only need to surrender
                ourselves to Sadguru as he is the one responsible
                for our transcendence.
              </p>

              <p>
                Passage from Shiv Purana says, “There’s no Teerth,
                Penance, or Yagya comparable to Dhyaan.” Hence,
                Dhyaan is the primary duty of every Sadhak.
              </p>

            </div>


            {/* Highlighted quote */}
            <div className="relative mt-12 overflow-hidden rounded-2xl border-l-4 border-[#c8873c] bg-[#f8f1e7] p-7 md:p-9">

              <Sparkles className="mb-5 h-6 w-6 text-[#b87532]" />

              <p className="font-serif text-xl italic leading-9 text-[#684b32] md:text-2xl">
                “There’s no Teerth, Penance, or Yagya comparable to Dhyaan.”
              </p>

              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#a18465]">
                Shiv Purana
              </p>

            </div>

          </article>
        </div>
      </section>


      {/* BOTTOM CTA */}
      <section className="relative isolate overflow-hidden bg-[#302219] px-5 py-20 text-center md:py-24">

        <div className="absolute -left-32 -top-32 -z-10 h-80 w-80 rounded-full bg-[#c8873c]/15 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 -z-10 h-80 w-80 rounded-full bg-[#c8873c]/15 blur-3xl" />

        <div className="mx-auto max-w-3xl">

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d79a51]/40 bg-[#d79a51]/10">
            <Flower2 className="h-8 w-8 text-[#e5b777]" />
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#d79a51]">
            Kashi Shivpuri Ashram
          </p>

          <h2 className="font-serif text-3xl font-semibold text-[#fff9ef] md:text-5xl">
            Discover the Beauty of
            <span className="mt-2 block text-[#e2b77c]">
              Spiritual Living
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/60">
            Explore more teachings and discover the spiritual
            wisdom that inspires the journey towards inner peace.
          </p>

          <button
            onClick={() => router.push("/")}
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#c8873c] px-8 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#d99a55]"
          >
            Explore Ashram
            <ArrowUpRight
              size={18}
              className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>

        </div>
      </section>

    </main>
  );
};

export default page;
