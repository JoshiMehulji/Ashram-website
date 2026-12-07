
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const router = useRouter();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigateTo = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
    setOpenMobileDropdown(null);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 shadow-[0_4px_20px_rgba(74,45,25,0.08)]">

      {/* MINI HEADER */}
      <div className="bg-[#68452F] text-[#F7F1E7] py-2 px-4 text-center">
        <p className="text-xs sm:text-sm tracking-[0.08em] font-medium">
          ॥ एकता ध्यान योग एवं सेवा ट्रस्ट द्वारा संचालित ॥
        </p>
      </div>

      {/* MAIN HEADER */}
      <nav className="bg-[#F7F1E7]/95 backdrop-blur-lg border-b border-[#E5D6C1]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-[60px]">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center shrink-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Image
                src="/assets/svg/logo.svg"
                width={155}
                height={65}
                alt="Kashi Shivpuri Ashram"
                priority
                className="object-contain"
              />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div
              ref={dropdownRef}
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {navigation.map((item) => (
                <div key={item.name} className="relative">

                  {item.children ? (
                    <button
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.name ? null : item.name
                        )
                      }
                      className={`flex items-center gap-1.5 text-[13px] xl:text-sm font-semibold tracking-wide transition-all duration-300 ${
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
                      className={`text-[13px] xl:text-sm font-semibold tracking-wide transition-all duration-300 relative group ${
                        pathname === item.href
                          ? "text-[#B66B32]"
                          : "text-[#65452F] hover:text-[#B66B32]"
                      }`}
                    >
                      {item.name}
                      <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#B66B32] transition-all duration-300 group-hover:w-full" />
                    </Link>
                  )}

                  {/* DESKTOP DROPDOWN */}
                  {item.children && (
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 pt-5 transition-all duration-200 ${
                        openDropdown === item.name
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="w-[255px] bg-[#FFFCF6] rounded-xl shadow-[0_12px_35px_rgba(74,45,25,0.16)] border border-[#E9DCCB] overflow-hidden p-2">
                        {item.children.map((child) => (
                          <button
                            key={child.slug}
                            onClick={() => navigateTo(`/form/${child.slug}`)}
                            className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-[#65452F] hover:bg-[#F4E8D8] hover:text-[#B66B32] transition-all duration-200 flex items-center justify-between group"
                          >
                            {child.name}
                            <ArrowUpRight
                              size={14}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="lg:hidden p-2 text-[#65452F] hover:bg-[#EDE0CF] rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* MOBILE NAVIGATION */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              mobileMenuOpen
                ? "max-h-[650px] opacity-100 pb-5"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-t border-[#E5D6C1] pt-3">
              {navigation.map((item) => (
                <div key={item.name} className="border-b border-[#EDE2D3]">

                  {item.children ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenMobileDropdown((prev) =>
                            prev === item.name ? null : item.name
                          )
                        }
                        className="w-full flex items-center justify-between py-3 px-2 text-sm font-semibold text-[#65452F] hover:text-[#B66B32]"
                      >
                        {item.name}
                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-300 ${
                            openMobileDropdown === item.name
                              ? "rotate-180"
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
                          <div className="pl-5 pb-3 space-y-1">
                            {item.children.map((child) => (
                              <button
                                key={child.slug}
                                onClick={() =>
                                  navigateTo(`/form/${child.slug}`)
                                }
                                className="block w-full text-left py-2 text-sm text-[#846A53] hover:text-[#B66B32] transition-colors"
                              >
                                — {child.name}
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
                      className="block py-3 px-2 text-sm font-semibold text-[#65452F] hover:text-[#B66B32] transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
