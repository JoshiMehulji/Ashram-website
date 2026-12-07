
import Image from "next/image";
import {
  MapPin,
  ArrowUpRight,
  Navigation,
  Sparkles,
} from "lucide-react";

const ashrams = [
  {
    name: "Kashi Shivpuri Ashram",
    image: "/assets/images/ashrams/kashi-shivpuri.jpeg",
    address: "Intali Kheda, Salumber, Rajasthan, 313026",
    getDirectionLink:
      "https://www.google.com/maps/search/?api=1&query=Kashi+Shivpuri+Ashram+Intali+Kheda+Salumber+Rajasthan",
    description:
      "A peaceful spiritual destination dedicated to devotion, meditation and inner transformation.",
  },
  {
    name: "Vrindavan Ashram",
    image: "/assets/images/ashrams/vrindavan.jpeg",
    address: "Mu. Karand Gaon, Badlapur, Dist. Thane, Maharashtra",
    getDirectionLink:
      "https://www.google.com/maps/search/?api=1&query=Vrindavan+Ashram+Karand+Gaon+Badlapur+Thane+Maharashtra",
    description:
      "A sacred space to experience spiritual connection, peace and the divine presence.",
  },
  {
    name: "Shiv Trailokya Ashram",
    image: "/assets/images/ashrams/shiv-trailokya.jpeg",
    address:
      "223, Agastkar Tekri, Opp. Aadarsh Vidhyalaya, Badlapur, Maharashtra 421503",
    getDirectionLink:
      "https://www.google.com/maps/search/?api=1&query=223+Agastkar+Tekri+Badlapur+Maharashtra+421503",
    description:
      "A place for spiritual learning, meditation and experiencing the path of Shiva.",
  },
  {
    name: "Shiv Trilochan Ashram",
    image: "/assets/images/ashrams/shiv-trilochan.jpeg",
    address:
      "Post Chapora, Waya - Ratanpur, Teh. Kota, Dist. Bilaspur, Chhattisgarh 495442",
    getDirectionLink:
      "https://www.google.com/maps/search/?api=1&query=Shiv+Trilochan+Ashram+Chapora+Ratanpur+Bilaspur+Chhattisgarh",
    description:
      "A serene spiritual destination that welcomes seekers on their journey towards inner peace.",
  },
  {
    name: "Shiv Tripur Ashram",
    image: "/assets/images/ashrams/shiv-tripur.jpeg",
    address: "Wadiya Colony, Banswara, Rajasthan 327001",
    getDirectionLink: "https://maps.app.goo.gl/toAy3xmRBrHsnJ4U7",
    description:
      "A peaceful place for devotion, spiritual practices and connecting with the divine.",
  },
];

export default function AshramsPage() {
  return (
    <main className="bg-[#f7f1e7]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#33271e] px-4 py-24 text-center md:py-32">

        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#c8873c]/15 blur-3xl" />
        <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#c8873c]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#c8873c]" />
            <Sparkles className="h-5 w-5 text-[#e3b16e]" />
            <span className="h-px w-12 bg-[#c8873c]" />
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#d79a51]">
            Sacred Destinations
          </p>

          <h1 className="font-serif text-5xl font-bold text-[#f7f1e7] md:text-7xl">
            Our Ashrams
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#e8d9c5]/80 md:text-lg">
            Discover our sacred spaces dedicated to devotion, meditation
            and spiritual awakening. Every Ashram is an invitation to
            experience peace and connect with your inner self.
          </p>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-[#e3b16e]">
            <MapPin className="h-4 w-4" />
            <span>Find a sacred space near you</span>
          </div>

        </div>
      </section>

      {/* Ashram Listing */}
      <section className="relative overflow-hidden px-4 py-20 md:px-10 md:py-24">

        <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#c8873c]/10 blur-3xl" />

        <div className="section-container relative z-10">

          {/* Section Heading */}
          <div className="mb-14 text-center">

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b87532]">
              Explore Our Locations
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#33271e] md:text-5xl">
              Places of Peace & Devotion
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#806b58]">
              Visit our Ashrams and experience an atmosphere of serenity,
              spiritual guidance and devotion.
            </p>

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#c8873c]" />

          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

            {ashrams.map((ashram, index) => (
              <article
                key={ashram.name}
                className="group overflow-hidden rounded-3xl border border-[#e8dccb] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >

                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-[#eee5d8]">

                  <Image
                    src={ashram.image}
                    alt={ashram.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    Ashram {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white">
                    <MapPin className="h-4 w-4 text-[#e3b16e]" />
                    <span className="text-sm font-medium">
                      Sacred Location
                    </span>
                  </div>

                </div>

                {/* Content */}
                <div className="p-6">

                  <h3 className="font-serif text-2xl font-bold text-[#33271e] transition-colors duration-300 group-hover:text-[#b87532]">
                    {ashram.name}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#806b58]">
                    {ashram.description}
                  </p>

                  <div className="my-5 h-px bg-[#eee4d6]" />

                  {/* Address */}
                  <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f7eee2]">
                      <MapPin className="h-5 w-5 text-[#b87532]" />
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#b87532]">
                        Address
                      </p>

                      <p className="text-sm leading-6 text-[#655343]">
                        {ashram.address}
                      </p>
                    </div>

                  </div>

                  {/* Direction Button */}
                  <a
                    href={ashram.getDirectionLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#33271e] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#b87532]"
                  >
                    <Navigation className="h-4 w-4" />
                    Get Directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                </div>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* Bottom Quote */}
      <section className="bg-[#eee3d3] px-4 py-16 text-center">

        <div className="mx-auto max-w-3xl">

          <Sparkles className="mx-auto mb-5 h-7 w-7 text-[#b87532]" />

          <blockquote className="font-serif text-2xl italic leading-relaxed text-[#513c2c] md:text-3xl">
            "Peace begins within. Let devotion guide your journey."
          </blockquote>

          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#a4774c]">
            Kashi Shivpuri Ashram
          </p>

        </div>

      </section>

    </main>
  );
}
