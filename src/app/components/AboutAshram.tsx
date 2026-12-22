import Image from "next/image";

export default function AboutAshram() {
  return (
    <section
      id="about-ashram"
      className="relative overflow-hidden bg-gradient-to-b from-orange-50 via-white to-amber-50 py-16 sm:py-20 lg:py-24 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-orange-600 font-semibold tracking-[0.25em] uppercase text-xs sm:text-sm mb-3">
            Shiv Shakti Siddhpeeth
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-950">
            About the Ashram
          </h2>

          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="w-12 h-[2px] bg-orange-400" />
            <span className="text-orange-600 text-xl">
                <Image src="/assets/images/Shivpuri-logo.png" alt="Logo" width={30} height={30} />
            </span>
            <span className="w-12 h-[2px] bg-orange-400" />
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-orange-100 p-6 sm:p-10 lg:p-12">
          <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-8 sm:leading-9 text-justify">
            This Ashram is located in Intali Kheda, District Salumber,
            Rajasthan. It was established approximately 40 years ago by
            Param Pujya Paramhans Rajyogi Prabhu Baa with the establishment
            of the Datt Mandir. At present, the Ashram houses an extensive
            collection of temples dedicated to various deities. Meditation,
            spiritual practices (Sadhana), and Satsang are an integral part
            of its regular activities. The Ashram also plays a leading role
            in the field of social service. Managed by the Ekta Dhyan Yog
            Evam Seva Trust, this is the Trust's central and main Ashram.
            Numerous religious and spiritual festivals are celebrated here
            throughout the year. It is a spiritually awakened
            <strong className="text-orange-700"> Shivshakti Siddhpeeth </strong>
            and holds a special identity and significant place in the
            Dattatreya tradition across India.
          </p>

          {/* <div className="mt-8 pt-6 border-t border-orange-100 text-center">
            <p className="text-orange-800 font-semibold text-base sm:text-lg">
              ॐ नमः शिवाय
            </p>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              A Sacred Place of Meditation, Devotion & Service
            </p>
          </div> */}
        </div>
      </div>
    </section>
  );
}
