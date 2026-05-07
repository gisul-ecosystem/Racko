"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";

const DROPDOWN_LINKS: Record<string, Array<{ label: string; href: string }>> = {
  Solutions: [
    { label: "Bare Metal", href: "/solutions/bare-metal" },
    { label: "VPS", href: "/solutions/vps" },
    { label: "Private Cloud", href: "/solutions/private-cloud" },
    { label: "GPU Infrastructure", href: "/solutions/gpu" },
    { label: "Hybrid & Multi-Cloud", href: "/solutions/hybrid" },
    { label: "Managed Operations", href: "/solutions/managed-ops" },
    { label: "AI Infrastructure", href: "/solutions/ai" },
  ],
  Industries: [
    { label: "EdTech", href: "/industries/edtech" },
    { label: "AI-Native Companies", href: "/industries/ai-native" },
    { label: "BPO / KPO / Voice AI", href: "/industries/bpo-kpo" },
    { label: "Manufacturing", href: "/industries/manufacturing" },
    { label: "Healthcare", href: "/industries/healthcare" },
  ],
  "Use Cases": [
    { label: "EdTech", href: "/use-cases/edtech" },
    { label: "AI Startups", href: "/use-cases/ai-startups" },
    { label: "BPO / KPO", href: "/use-cases/bpo-kpo" },
    { label: "Manufacturing", href: "/use-cases/manufacturing" },
    { label: "Healthcare", href: "/use-cases/healthcare" },
  ],
  Migration: [
    { label: "Cloud to Racko", href: "/migration#cloud-to-racko" },
    { label: "Local to Cloud", href: "/migration#local-to-cloud" },
    { label: "Cloud to Cloud", href: "/migration#cloud-to-cloud" },
    { label: "VM Provider to Racko", href: "/migration#vm-to-racko" },
    { label: "AI Workload Deploy", href: "/migration#ai-workload" },
  ],
  Platform: [
    { label: "Infrastructure Footprint", href: "/platform#footprint" },
    { label: "Workload Placement", href: "/platform#placement" },
    { label: "Security & Governance", href: "/platform#security" },
    { label: "Observability", href: "/platform#observability" },
    { label: "Managed Operations", href: "/platform#managed-ops" },
  ],
  Resources: [
    { label: "Case Studies", href: "/resources#case-studies" },
    { label: "Architecture Guides", href: "/resources#guides" },
    { label: "Infrastructure Assessment", href: "/assessment" },
    { label: "Blog", href: "/resources#blog" },
    { label: "FAQs", href: "/resources#faqs" },
  ],
  Company: [
    { label: "About", href: "/company" },
    { label: "Partners", href: "/company#partners" },
    { label: "Contact", href: "/company#contact" },
  ],
};

const PITCH_DECKS = [
  { label: "EdTech", path: "/pitch-decks/racko-edtech.pdf" },
  { label: "AI-Native Companies", path: "/pitch-decks/racko-ai-startups.pdf" },
  { label: "BPO / KPO / Voice AI", path: "/pitch-decks/racko-bpo-kpo.pdf" },
  { label: "Manufacturing", path: "/pitch-decks/racko-manufacturing.pdf" },
  { label: "Healthcare", path: "/pitch-decks/racko-healthcare.pdf" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [deckOpen, setDeckOpen] = useState(false);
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

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const dropdownItems = DROPDOWN_LINKS[item.label] ?? [];

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => item.hasDropdown && setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-sm font-normal text-[#6B6B6B] transition-colors duration-150 ease-out hover:text-white"
                >
                  <span className={isActive ? "text-white" : "text-[#6B6B6B]"}>
                    {item.label}
                  </span>
                  {item.hasDropdown ? (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      aria-hidden
                      className={isActive ? "text-white" : "text-[#6B6B6B]"}
                    >
                      <path
                        d="M2.25 3.75L5 6.5L7.75 3.75"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </Link>

                {item.hasDropdown && openDropdown === item.label ? (
                  <div className="absolute left-0 top-full z-[100] mt-2 min-w-[220px] rounded-[4px] border border-[rgba(255,255,255,0.1)] bg-[#111111] py-2">
                    {dropdownItems.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.label}
                        href={dropdownItem.href}
                        className="block px-5 py-2.5 font-sans text-[13px] text-[#6B6B6B] no-underline transition-all duration-150 hover:bg-[rgba(255,255,255,0.04)] hover:text-white"
                      >
                        {dropdownItem.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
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
