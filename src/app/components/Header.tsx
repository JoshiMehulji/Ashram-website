
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    name: "Prabhu Baa",
    href: "/parampujya-paramhans-swami-sugandheshwaranand-rajyogi-prabhu-baa",
  },
  { name: "Shiv Garima", href: "/shiv-garima" },
  { name: "Ashrams", href: "/ashrams" },
  { name: "Meditation", href: "/meditation" },
  { name: "Events", href: "/events" },
  {
    name: "Forms",
    href: "#",
    children: [
      { name: "Rudrabhishek", slug: "rudrabhishek" },
      { name: "Ashram Visit", slug: "ashram-visit" },
      { name: "Diksha Request", slug: "diksha-request" },
      { name: "Manokamna Jyoti Kalash", slug: "manokamna-jyoti-kalash" },
      { name: "Jap Submission", slug: "jap-submission" },
    ],
  },
  { name: "Donation", href: "/donation" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] =
    useState<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileDropdown(null);
  }, [pathname]);

  const navigateTo = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
    setOpenDropdown(null);
  };

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <header className="sticky top-0 z-50">
      {/* TOP SPIRITUAL BANNER */}
      <div className="relative overflow-hidden bg-[#68452F] text-[#F7F1E7]">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #F2D3A5 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative flex flex-col items-center justify-center px-4 py-3 sm:py-4">
          <p className="text-[10px] sm:text-xs tracking-[0.18em] font-medium text-[#EAD8C2] text-center">
            ॥ एकता ध्यान योग एवं सेवा ट्रस्ट द्वारा संचालित ॥
          </p>

          <div className="flex items-center gap-3 my-1.5">
            <span className="h-px w-7 sm:w-12 bg-[#D9AC79]/60" />
            <Sparkles size={13} className="text-[#E6BD83]" />
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#F2D3A5]">
              शिव शक्ति सिद्ध पीठ
            </p>
            <Sparkles size={13} className="text-[#E6BD83]" />
            <span className="h-px w-7 sm:w-12 bg-[#D9AC79]/60" />
          </div>

          <h2 className="font-serif text-xl sm:text-3xl md:text-[34px] font-bold tracking-[0.08em] text-white">
            काशी शिवपुरी आश्रम
          </h2>
        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <nav className="bg-[#FFFCF6]/95 backdrop-blur-xl border-b border-[#E9DCCB] shadow-[0_5px_20px_rgba(74,45,25,0.07)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between min-h-[76px]">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66B32]"
              aria-label="Kashi Shivpuri Ashram Home"
            >
              <Image
                src="/assets/images/Shivpuri-logo.png"
                width={165}
                height={68}
                alt="Kashi Shivpuri Ashram"
                priority
                className="w-[125px] sm:w-[145px] lg:w-[165px] h-[60px] object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div
              ref={dropdownRef}
              className="hidden lg:flex items-center gap-5 xl:gap-8"
            >
              {navigation.map((item) => (
                <div key={item.name} className="relative">

                  {item.children ? (
                    <button
                      type="button"
                      aria-expanded={openDropdown === item.name}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.name ? null : item.name
                        )
                      }
                      onMouseEnter={() => setOpenDropdown(item.name)}
                      className={`relative flex items-center gap-1.5 py-3 text-[13px] xl:text-sm font-semibold tracking-wide transition-colors duration-300 ${
                        openDropdown === item.name
                          ? "text-[#B66B32]"
                          : "text-[#65452F] hover:text-[#B66B32]"
                      }`}
                    >
                      {item.name}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${
                          openDropdown === item.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`relative flex items-center py-3 text-[13px] xl:text-sm font-semibold tracking-wide transition-colors duration-300 group ${
                        isActive(item.href)
                          ? "text-[#B66B32]"
                          : "text-[#65452F] hover:text-[#B66B32]"
                      }`}
                    >
                      {item.name}
                      <span
                        className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#B66B32] transition-all duration-300 ${
                          isActive(item.href)
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  )}

                  {/* DESKTOP DROPDOWN */}
                  {item.children && (
                    <div
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[270px] transition-all duration-200 ${
                        openDropdown === item.name
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="relative bg-[#FFFCF6] rounded-2xl shadow-[0_15px_45px_rgba(74,45,25,0.15)] border border-[#E9DCCB] overflow-hidden p-2">
                        <div className="px-4 py-3 border-b border-[#F0E5D7] mb-1">
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#B78A61]">
                            Explore & Apply
                          </p>
                          <p className="text-sm font-semibold text-[#65452F] mt-1">
                            Ashram Forms
                          </p>
                        </div>

                        {item.children.map((child, index) => (
                          <button
                            key={child.slug}
                            type="button"
                            onClick={() => navigateTo(`/form/${child.slug}`)}
                            className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left text-[13px] font-medium text-[#65452F] hover:bg-[#F5EADD] hover:text-[#B66B32] transition-all duration-200 group"
                          >
                            <span>{child.name}</span>
                            <ArrowUpRight
                              size={15}
                              className="text-[#B66B32] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              type="button"
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl bg-[#F1E5D6] text-[#68452F] hover:bg-[#EAD7C1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B66B32]"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* MOBILE NAVIGATION */}
          <div
            className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
              mobileMenuOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
            aria-hidden={!mobileMenuOpen}
          >
            <div className="overflow-hidden">
              <div className="border-t border-[#E9DCCB] py-3">

                {navigation.map((item) => (
                  <div
                    key={item.name}
                    className="border-b border-[#F0E6D9] last:border-0"
                  >
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={openMobileDropdown === item.name}
                          onClick={() =>
                            setOpenMobileDropdown((prev) =>
                              prev === item.name ? null : item.name
                            )
                          }
                          className="w-full flex items-center justify-between py-3.5 px-3 text-sm font-semibold text-[#65452F] hover:text-[#B66B32] transition-colors"
                        >
                          {item.name}
                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${
                              openMobileDropdown === item.name
                                ? "rotate-180 text-[#B66B32]"
                                : ""
                            }`}
                          />
                        </button>

                        <div
                          className={`grid transition-all duration-300 ${
                            openMobileDropdown === item.name
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="ml-3 mb-3 pl-4 border-l-2 border-[#DAB58D] space-y-1">
                              {item.children.map((child) => (
                                <button
                                  key={child.slug}
                                  type="button"
                                  onClick={() =>
                                    navigateTo(`/form/${child.slug}`)
                                  }
                                  className="flex items-center justify-between w-full text-left py-3 px-2 rounded-lg text-[13px] font-medium text-[#846A53] hover:text-[#B66B32] hover:bg-[#F5EADD] transition-colors"
                                >
                                  {child.name}
                                  <ArrowUpRight size={14} />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`flex items-center justify-between py-3.5 px-3 text-sm font-semibold transition-colors ${
                          isActive(item.href)
                            ? "text-[#B66B32]"
                            : "text-[#65452F] hover:text-[#B66B32]"
                        }`}
                      >
                        {item.name}
                        {isActive(item.href) && (
                          <span className="w-2 h-2 rounded-full bg-[#B66B32]" />
                        )}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
