import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[450px] sm:h-[550px] lg:h-[650px] overflow-hidden bg-[#68452F]">
      {/* Background Image */}
      <Image
        src="/assets/images/banner.jpeg"
        alt="Meditation and spiritual practice at Kashi Shivpuri Ashram"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-100 hover:scale-105 transition-transform duration-[8000ms]"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#21160F]/80 via-[#21160F]/40 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#21160F]/50 via-transparent to-black/10" />

      {/* Hero Content */}
      <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center">
        <div className="text-white">
          {/* Small Label */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-[1px] bg-[#DDA66A]" />
            <p className="text-[#F1C58E] uppercase tracking-[0.25em] text-xs sm:text-sm font-medium">
              Welcome to Kashi Shivpuri Ashram
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl leading-tight font-semibold mb-6">
            Discover the Path
            <br />
            of <span className="text-[#E9BD83] italic">Inner Peace</span>
          </h1>

          {/* Description */}
          {/* <p className="text-white/85 text-sm sm:text-base lg:text-lg leading-8 mb-9">
            This Ashram is located in Intali Kheda, District Salumber,
            Rajasthan. It was established approximately 40 years ago by Param
            Pujya Paramhans Rajyogi Prabhu Baa with the establishment of the
            Datt Mandir. At present, the Ashram houses an extensive collection
            of temples dedicated to various deities. Meditation, spiritual
            practices (Sadhana), and Satsang are an integral part of its regular
            activities. The Ashram also plays a leading role in the field of
            social service. Managed by the Ekta Dhyan Yog Evam Seva Trust, this
            is the Trust's central and main Ashram. Numerous religious and
            spiritual festivals are celebrated here throughout the year. It is a
            spiritually awakened **Shivshakti Siddhpeeth** and holds a special
            identity and significant place in the Dattatreya tradition across
            India.
          </p> */}

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/ashrams"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#B66B32] hover:bg-[#985326] text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Explore Ashrams
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/meditation"
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-white/70 hover:bg-white hover:text-[#68452F] text-white text-sm font-semibold rounded-full transition-all duration-300"
            >
              Discover Meditation
            </Link>
          </div>
        </div>
      </div>
      

      {/* Bottom Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#B66B32] via-[#E9BD83] to-transparent" />

      {/* <div className="relative h-full flex items-center">
        <div className="section-container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              Transform Your Life Through Ancient Wisdom
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Explore yoga, meditation, and wellbeing technologies designed to create a joyful and fulfilling life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary text-lg">Explore Programs</button>
              <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold px-8 py-3 rounded-md transition-colors text-lg">
                Watch Videos
              </button>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
