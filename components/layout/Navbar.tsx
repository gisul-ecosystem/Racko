"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { useDemoModal } from "@/components/ui/DemoModalContext";

const INDUSTRY_LINKS = [
  { label: "EdTech", href: "/industries/edtech" },
  { label: "AI-Native Companies", href: "/industries/ai-native" },
  { label: "BPO / KPO / Voice AI", href: "/industries/bpo-kpo" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
  { label: "Healthcare", href: "/industries/healthcare" },
];

const INDUSTRY_USE_CASE_LINKS = [
  { label: "EdTech Use Cases", href: "/use-cases/edtech" },
  { label: "AI Startup Use Cases", href: "/use-cases/ai-startups" },
  { label: "BPO / KPO Use Cases", href: "/use-cases/bpo-kpo" },
  { label: "Manufacturing Use Cases", href: "/use-cases/manufacturing" },
  { label: "Healthcare Use Cases", href: "/use-cases/healthcare" },
];

const COMPANY_LINKS = [
  { label: "About Racko", href: "/company" },
  { label: "Partners", href: "/company#partners" },
  { label: "Contact", href: "/company#contact" },
];

const PITCH_DECKS = [
  { label: "EdTech", path: "/pitch-decks/racko-edtech.pdf" },
  { label: "AI-Native Companies", path: "/pitch-decks/racko-ai-startups.pdf" },
  { label: "BPO / KPO / Voice AI", path: "/pitch-decks/racko-bpo-kpo.pdf" },
  { label: "Manufacturing", path: "/pitch-decks/racko-manufacturing.pdf" },
  { label: "Healthcare", path: "/pitch-decks/racko-healthcare.pdf" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { openModal } = useDemoModal();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [deckOpen, setDeckOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const deckTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const openDeck = () => {
    clearTimeout(deckTimerRef.current);
    setDeckOpen(true);
  };

  const closeDeck = () => {
    deckTimerRef.current = setTimeout(() => setDeckOpen(false), 150);
  };

  useEffect(() => {
    return () => clearTimeout(deckTimerRef.current);
  }, []);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[1000] h-[68px] border-b border-[rgba(255,255,255,0.08)] bg-[#111111]">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between px-6 xl:px-10">
        <Link href="/" className="inline-flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Racko"
            fetchPriority="high"
            width="160"
            height="42"
            decoding="async"
            data-nimg="1"
            className="h-10 w-auto"
            src="/images/racko-logo.png"
            style={{ color: "transparent" }}
          />
        </Link>

        <nav ref={navRef} className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const isDropdownOpen = openDropdown === item.label;
            const isIndustries = item.label === "Industries";

            return (
              <div key={item.label} className="relative">
                {item.hasDropdown ? (
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isDropdownOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 text-[14px] font-normal transition-colors duration-150 ${
                      isDropdownOpen || isActive ? "text-white" : "text-[#6B6B6B] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      aria-hidden
                      className={`transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <path
                        d="M2.25 3.75L5 6.5L7.75 3.75"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-[14px] font-normal transition-colors duration-150 ${
                      isActive ? "text-white" : "text-[#6B6B6B] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}

                <AnimatePresence>
                  {item.hasDropdown && isDropdownOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className={`absolute left-0 top-[calc(100%+8px)] z-[200] min-w-[220px] overflow-hidden rounded-[8px] border border-[rgba(255,255,255,0.1)] bg-[#111111] px-0 py-1 shadow-[0_16px_48px_rgba(0,0,0,0.6)] ${isIndustries ? "w-[280px]" : ""}`}
                    >
                      <div className="mb-0.5 border-b border-[rgba(255,255,255,0.06)] px-[14px] pb-[5px] pt-[6px]">
                        <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#3D3D3D]">
                          {item.label.toUpperCase()}
                        </p>
                      </div>

                      {(isIndustries ? INDUSTRY_LINKS : COMPANY_LINKS).map((dropdownItem) => (
                        <Link
                          key={dropdownItem.label}
                          href={dropdownItem.href}
                          onClick={() => setOpenDropdown(null)}
                          className="group relative flex items-center gap-2.5 px-[14px] py-[7px] no-underline transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)] hover:shadow-[inset_2px_0_0_#B91C1C]"
                        >
                          <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#B91C1C] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                          <span className="flex-1 font-sans text-[12px] font-medium text-[#A1A1A1] transition-colors duration-150 group-hover:text-white">
                            {dropdownItem.label}
                          </span>
                          <span className="font-mono text-[11px] text-[#3D3D3D] transition-all duration-150 group-hover:translate-x-[2px] group-hover:text-[#B91C1C]">
                            →
                          </span>
                        </Link>
                      ))}

                      {isIndustries ? (
                        <>
                          <div className="mt-0.5 border-t border-[rgba(255,255,255,0.06)] px-[14px] pb-[6px] pt-[6px]">
                            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#3D3D3D]">
                              USE CASES BY INDUSTRY
                            </p>
                          </div>
                          {INDUSTRY_USE_CASE_LINKS.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.label}
                              href={dropdownItem.href}
                              onClick={() => setOpenDropdown(null)}
                              className="group relative flex items-center gap-2.5 px-[14px] py-[7px] no-underline transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)] hover:shadow-[inset_2px_0_0_#B91C1C]"
                            >
                              <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#B91C1C] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                              <span className="flex-1 font-sans text-[12px] font-medium text-[#A1A1A1] transition-colors duration-150 group-hover:text-white">
                                {dropdownItem.label}
                              </span>
                              <span className="font-mono text-[11px] text-[#3D3D3D] transition-all duration-150 group-hover:translate-x-[2px] group-hover:text-[#B91C1C]">
                                →
                              </span>
                            </Link>
                          ))}
                          <div className="mt-0.5 border-t border-[rgba(255,255,255,0.06)] px-[14px] pb-[6px] pt-[6px]">
                            <Link
                              href="/use-cases"
                              onClick={() => setOpenDropdown(null)}
                              className="font-mono text-[10px] text-[#B91C1C] transition-colors duration-150 hover:text-[#DC2626]"
                            >
                              View all use cases →
                            </Link>
                          </div>
                        </>
                      ) : null}

                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex rounded-[6px] border border-border-strong bg-transparent px-3 py-2 text-xs font-medium text-bg-50 transition-all duration-200 ease-out hover:border-border-strong hover:bg-bg-700 lg:hidden"
          >
            Contact
          </button>
          <div
            className="relative hidden lg:block"
            onMouseEnter={openDeck}
            onMouseLeave={closeDeck}
            ref={deckRef}
          >
            <button
              type="button"
              className="inline-flex items-center rounded-[5px] border border-[rgba(255,255,255,0.2)] bg-transparent px-5 py-2.5 font-sans text-[13px] font-medium text-white transition-all duration-200 ease-out hover:border-[rgba(255,255,255,0.2)] hover:bg-bg-700"
            >
              Download Pitch Deck
              <span className="ml-1.5 text-[14px] text-[#B91C1C]">↓</span>
            </button>

            {deckOpen ? (
              <div
                className="absolute right-0 top-[calc(100%+8px)] z-[200] w-[280px] rounded-[6px] border border-[rgba(255,255,255,0.1)] bg-[#111111] shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
                onMouseEnter={openDeck}
                onMouseLeave={closeDeck}
              >
                <div className="border-b border-[rgba(255,255,255,0.08)] px-4 pb-2 pt-2.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#3D3D3D]">
                    SELECT INDUSTRY PITCH DECK
                  </p>
                </div>

                {PITCH_DECKS.map((deck) => (
                  <a
                    key={deck.label}
                    href={deck.path}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 px-4 py-[11px] no-underline transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#B91C1C]" />
                      <span className="font-sans text-[13px] font-medium text-white">
                        {deck.label}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#B91C1C]">↓</span>
                  </a>
                ))}

                <div className="border-t border-[rgba(255,255,255,0.08)] px-4 pb-2.5 pt-2.5">
                  <p className="font-mono text-[9px] text-[#3D3D3D]">
                    Or{" "}
                    <a
                      href="/assessment"
                      className="text-[#B91C1C] transition-colors duration-150 hover:text-[#DC2626]"
                    >
                      book a free infrastructure assessment →
                    </a>
                  </p>
                </div>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={openModal}
            className="hidden items-center gap-2 rounded-[6px] bg-crimson-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 ease-out hover:-translate-y-[1px] hover:bg-crimson-400 lg:inline-flex"
          >
            Book a Demo
            <span aria-hidden>›</span>
          </button>
        </div>
      </div>
    </header>
  );
}
