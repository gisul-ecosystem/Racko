"use client";

import { useState } from "react";

const trustedLogos = [
  { label: "SIGMOID", className: "text-[13px] font-bold tracking-[0.05em]" },
  { label: "DS Dassault Systèmes", className: "text-[12px] font-semibold" },
  { label: "SUTHERLAND", className: "text-[13px] font-bold uppercase tracking-[0.08em]" },
  { label: "STRAIVE", className: "text-[13px] font-semibold" },
  { label: "UNext", className: "text-[16px] font-extrabold" },
  { label: "Gray Matter", className: "text-[12px] font-semibold" },
  { label: "AU Small Finance Bank", className: "text-[11px] font-semibold" },
  { label: "SCHNEIDER ELECTRIC", className: "text-[12px] font-bold" },
  { label: "EDFORCE", className: "text-[13px] font-bold" },
  { label: "STALWART", className: "text-[12px] font-bold uppercase tracking-[0.1em]" },
  { label: "StartiformAI", className: "text-[12px] font-semibold" },
  { label: "SpringPeople", className: "text-[12px] font-semibold" },
  { label: "MedResearch", className: "text-[12px] font-semibold" },
  { label: "TeamLease Digital", className: "text-[11px] font-semibold" },
  { label: "WEBYNE", className: "text-[13px] font-bold" },
] as const;

type EcosystemPartner = {
  label: string;
  className: string;
  azure?: boolean;
};

const ecosystemPartners: EcosystemPartner[] = [
  { label: "aws", className: "text-[18px] font-extrabold text-[rgba(255,153,0,0.7)] hover:text-[rgba(255,153,0,1)]" },
  { label: "Azure", className: "text-[13px] font-semibold text-[rgba(255,255,255,0.6)]" , azure: true },
  { label: "Google Cloud", className: "text-[13px] font-medium text-[rgba(255,255,255,0.5)]" },
  { label: "ORACLE", className: "text-[12px] font-bold tracking-[0.06em] text-[rgba(255,70,30,0.7)] hover:text-[rgba(255,70,30,1)]" },
  { label: "Anthropic", className: "text-[12px] font-medium italic text-[rgba(255,255,255,0.45)]" },
  { label: "OpenAI", className: "text-[12px] font-semibold text-[rgba(255,255,255,0.5)]" },
  { label: "GitHub Copilot", className: "text-[11px] font-medium text-[rgba(255,255,255,0.4)]" },
  { label: "Cursor", className: "font-mono text-[12px] font-semibold text-[rgba(255,255,255,0.45)]" },
  { label: "ZOHO", className: "text-[13px] font-bold tracking-[0.05em] text-[rgba(255,100,0,0.6)] hover:text-[rgba(255,100,0,1)]" },
  { label: "Microsoft", className: "text-[12px] font-normal text-[rgba(255,255,255,0.4)]" },
  { label: "Skillable", className: "text-[12px] font-semibold text-[rgba(255,255,255,0.4)]" },
  { label: "CompTIA", className: "text-[12px] font-semibold text-[rgba(255,255,255,0.4)]" },
];

export default function TrustStrip() {
  const [pausedTrust, setPausedTrust] = useState(false);
  const [pausedPartners, setPausedPartners] = useState(false);

  return (
    <section className="border-b border-t border-[rgba(255,255,255,0.08)] bg-[#161616]">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="flex items-center border-b border-[rgba(255,255,255,0.06)] py-5 md:py-5">
          <div className="sticky left-0 z-10 hidden shrink-0 whitespace-nowrap bg-[#161616] px-12 font-mono text-[9px] uppercase tracking-[0.1em] text-[#3D3D3D] md:block">
            TRUSTED BY ENTERPRISES AT
          </div>

          <div
            className="flex flex-1 overflow-hidden px-4 md:px-0"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
            onMouseEnter={() => setPausedTrust(true)}
            onMouseLeave={() => setPausedTrust(false)}
          >
            <div
              className="marqueeTrack marqueeTrackTrust flex w-max items-center gap-12"
              style={{ animationPlayState: pausedTrust ? "paused" : "running" }}
            >
              {[...trustedLogos, ...trustedLogos].map((logo, idx) => (
                <div key={`${logo.label}-${idx}`} className="flex items-center gap-12">
                  <span
                    className={`${logo.className} whitespace-nowrap text-[rgba(255,255,255,0.45)] transition-opacity duration-150 hover:opacity-75`}
                  >
                    {logo.label}
                  </span>
                  <span className="h-4 w-px shrink-0 bg-[rgba(255,255,255,0.08)]" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center py-4 md:py-4">
          <div className="sticky left-0 z-10 hidden shrink-0 whitespace-nowrap bg-[#161616] px-12 font-mono text-[9px] uppercase tracking-[0.1em] text-[#3D3D3D] md:block">
            Ecosystem partners
          </div>

          <div
            className="flex flex-1 overflow-hidden px-4 md:px-0"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
            onMouseEnter={() => setPausedPartners(true)}
            onMouseLeave={() => setPausedPartners(false)}
          >
            <div
              className="marqueeTrack marqueeTrackPartners flex w-max items-center gap-8"
              style={{ animationPlayState: pausedPartners ? "paused" : "running" }}
            >
              {[...ecosystemPartners, ...ecosystemPartners].map((partner, idx) => (
                <div key={`${partner.label}-${idx}`} className="flex items-center gap-8">
                  <span className={`whitespace-nowrap transition-opacity duration-150 hover:opacity-100 ${partner.className}`}>
                    {partner.azure ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="inline-block h-0 w-0 border-b-[7px] border-l-[5px] border-r-[5px] border-b-[#0078D4] border-l-transparent border-r-transparent"
                          aria-hidden
                        />
                        {partner.label}
                      </span>
                    ) : (
                      partner.label
                    )}
                  </span>
                  <span className="h-4 w-px shrink-0 bg-[rgba(255,255,255,0.08)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .marqueeTrack {
          will-change: transform;
          animation-name: marquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .marqueeTrackTrust {
          animation-duration: 35s;
        }

        .marqueeTrackPartners {
          animation-duration: 60s;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 767px) {
          .marqueeTrackTrust {
            animation-duration: 25s;
          }

          .marqueeTrackPartners {
            animation-duration: 40s;
          }
        }
      `}</style>
    </section>
  );
}
