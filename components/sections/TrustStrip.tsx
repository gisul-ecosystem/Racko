"use client";

import { useState } from "react";

const trustedLogos = [
  { src: "/images/logos/sigmoid.png", alt: "Sigmoid" },
  { src: "/images/logos/dassault.png", alt: "Dassault Systèmes" },
  { src: "/images/logos/sutherland.png", alt: "Sutherland" },
  { src: "/images/logos/stravie.png", alt: "Straive" },
  { src: "/images/logos/unext.png", alt: "UNext" },
  { src: "/images/logos/schneider.png", alt: "Schneider Electric" },
  { src: "/images/logos/edforce.png", alt: "Edforce" },
  { src: "/images/logos/stalwart.png", alt: "Stalwart" },
  { src: "/images/logos/startiformai.png", alt: "StartiformAI" },
  { src: "/images/logos/springpeople.png", alt: "SpringPeople" },
  { src: "/images/logos/teamlease.png", alt: "TeamLease Digital" },
  { src: "/images/logos/fermion.png", alt: "Fermion" },
  { src: "/images/logos/webyne.png", alt: "Webyne" },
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
        <div className="flex items-center border-b border-[rgba(255,255,255,0.06)] py-4">
          <div className="sticky left-0 z-10 hidden shrink-0 whitespace-nowrap bg-[#161616] px-12 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6B6B] md:block">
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
              className="marqueeTrack marqueeTrackTrust flex w-max items-center gap-24"
              style={{ animationPlayState: pausedTrust ? "paused" : "running" }}
            >
              {[...trustedLogos, ...trustedLogos].map((logo, idx) => (
                <div key={`${logo.alt}-${idx}`} className="flex items-center gap-24">
                  <LogoItem src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center py-3">
          <div className="sticky left-0 z-10 hidden shrink-0 whitespace-nowrap bg-[#161616] px-12 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6B6B6B] md:block">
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

function LogoItem({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <span className="inline-block h-[84px] w-[150px]" aria-hidden />;
  }

  return (
    <span className="inline-flex w-[170px] items-center justify-center px-1 py-1">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        onLoad={(e) => {
          const image = e.currentTarget as HTMLImageElement;
          if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth <= 1 || image.naturalHeight <= 1) {
            setHasError(true);
          }
        }}
        style={{
          height: "84px",
          width: "150px",
          objectFit: "contain",
          opacity: 0.95,
          filter: "grayscale(1) brightness(1.9) contrast(1.1)",
          transition: "opacity 150ms",
          display: "block",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLImageElement).style.opacity = "1";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLImageElement).style.opacity = "0.95";
        }}
      />
    </span>
  );
}
