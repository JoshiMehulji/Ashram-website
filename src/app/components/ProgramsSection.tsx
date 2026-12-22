"use client";

import { programs } from "@/data/data";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  CalendarDays,
  Flower2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProgramsSection() {
  const router = useRouter();

  return (
    <section
      id="programs"
      className="relative overflow-hidden py-20 px-4 md:px-10 bg-[#faf3e8]"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-orange-700 uppercase tracking-[4px] text-sm font-semibold mb-4">
            <Flower2 size={18} />
            Our Spiritual Heritage
            <Flower2 size={18} />
          </span>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#49301f] mb-5">
            Guru Parampara
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-orange-300 via-orange-600 to-orange-300 mx-auto rounded-full" />

          <p className="text-[#80664f] max-w-2xl mx-auto mt-6 leading-7">
            Discover the divine journey, wisdom and teachings of our revered
            Guru Parampara, whose blessings continue to guide generations on the
            path of spirituality.
          </p>
        </div>

        {/* Swiper */}
        <div className="relative max-w-6xl mx-auto px-2 md:px-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1.4}
            centeredSlides={true}
            spaceBetween={20}
            loop={programs.length > 1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={{
              prevEl: ".guru-prev",
              nextEl: ".guru-next",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 1.3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 1.4,
                spaceBetween: 25,
              },
            }}
            className="guru-swiper pb-16!"
          >
            {programs.map((program) => (
              <SwiperSlide key={program.title}>
                <div className="guru-card relative bg-[#fffdf8] rounded-[28px] overflow-hidden border border-[#ead8bc]">
                  <div className="guru-card-grid">
                    {/* LEFT: Guru Portrait */}
                    <div className="guru-image-panel relative flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-4 border border-[#c69a62]/40 rounded-2xl pointer-events-none" />

                      <div className="absolute top-5 left-7 text-5xl text-[#b77c40]/20 font-serif">
                        ॐ
                      </div>

                      <div className="relative w-full h-full p-7">
                        <Image
                          src={program.image}
                          alt={program.title}
                          fill
                          className="object-contain p-7 drop-shadow-xl"
                          sizes="(max-width: 768px) 100vw, 42vw"
                        />
                      </div>

                      <div className="absolute bottom-5 left-0 right-0 flex justify-center">
                        <span className="bg-white/90 backdrop-blur-md text-[#936038] px-5 py-2 rounded-full text-[10px] tracking-[3px] uppercase font-bold shadow-md">
                          Divine Guru Parampara
                        </span>
                      </div>
                    </div>

                    {/* RIGHT: Guru Information */}
                    <div className="guru-info-panel flex flex-col justify-center">
                      <div className="mb-5">
                        <span className="text-[#bd793c] text-xs font-bold tracking-[4px] uppercase">
                          ✦ Revered Guru
                        </span>

                        <h3 className="text-[#49301f] text-xl lg:text-2xl font-serif font-bold leading-tight mt-3 line-clamp-2">
                          {program.title}
                        </h3>

                        <div className="w-20 h-1 bg-gradient-to-r from-orange-600 to-amber-300 rounded-full mt-4" />
                      </div>

                      {/* Dates */}
                      <div className={`grid gap-3 mb-5 ${program.Mahasamadhi ? "grid-cols-2" : ""}`}>
                        <div className="bg-[#fff7eb] border border-[#efdfc8] rounded-2xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <CalendarDays
                              size={18}
                              className="text-orange-700"
                            />
                            <span className="text-[10px] uppercase tracking-widest font-bold text-[#987b60]">
                              Birth
                            </span>
                          </div>
                          <p className="text-lg font-bold text-[#49301f]">
                            {program.Birth || "-"}
                          </p>
                        </div>

                        {program.Mahasamadhi && <div className="bg-[#fff7eb] border border-[#efdfc8] rounded-2xl p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Flower2 size={18} className="text-orange-700" />
                            <span className="text-[10px] uppercase tracking-widest font-bold text-[#987b60]">
                              Mahasamadhi
                            </span>
                          </div>
                          <p className="text-lg font-bold text-[#49301f]">
                            {program.Mahasamadhi || "-"}
                          </p>
                        </div>}
                      </div>

                      {/* Description */}
                      <p className="text-[#80664f] text-sm leading-7 line-clamp-3 mb-6">
                        {program.content ||
                          "Explore the divine life, spiritual teachings and inspiring journey of this revered Guru."}
                      </p>

                      {/* Button */}
                      <button
                        onClick={() => router.push(`/${program.slug}`)}
                        className="group flex items-center gap-3 w-fit px-7 py-3.5 bg-gradient-to-r from-[#a94e1d] to-[#df923e] hover:from-[#8d3e16] hover:to-[#c57526] text-white rounded-full font-semibold shadow-lg shadow-orange-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                      >
                        Explore More
                        <ArrowRight
                          size={18}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          {programs.length > 1 && (
            <>
              <button
                className="guru-prev absolute left-[-5px] md:left-0 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-orange-600 hover:text-white text-orange-700 shadow-lg border border-orange-100 rounded-full w-11 h-11 flex items-center justify-center transition-all"
                aria-label="Previous guru"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                className="guru-next absolute right-[-5px] md:right-0 top-1/2 -translate-y-1/2 z-20 bg-white hover:bg-orange-600 hover:text-white text-orange-700 shadow-lg border border-orange-100 rounded-full w-11 h-11 flex items-center justify-center transition-all"
                aria-label="Next guru"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Pagination Styling */}
      <style jsx global>{`
        .guru-swiper .swiper-pagination {
          bottom: 5px !important;
        }

        .guru-swiper .swiper-pagination-bullet {
          background: #c56a26;
          opacity: 0.35;
          width: 9px;
          height: 9px;
        }

        .guru-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          width: 25px;
          border-radius: 10px;
        }

        .guru-swiper {
          padding-bottom: 55px;
        }
      `}</style>
    </section>
  );
}
