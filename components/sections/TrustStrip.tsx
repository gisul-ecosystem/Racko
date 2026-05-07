"use client";

const logos = [
  "Sutherland",
  "TeamLease Digital",
  "SpringPeople",
  "MedResearch",
  "Webyne",
  "Sutherland",
  "TeamLease Digital",
  "SpringPeople",
  "MedResearch",
  "Webyne",
];

const partners = ["AWS Partner", "Azure Authorized", "GCP Partner"];

export default function TrustStrip() {
  return (
    <section className="border-b border-t border-[rgba(255,255,255,0.08)] bg-[#161616] pb-[56px] pt-[56px] md:pb-[64px] md:pt-[72px] xl:pb-16 xl:pt-12">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 xl:px-8">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#6B6B6B]">
          Trusted by infrastructure teams at
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-[trust-marquee_32s_linear_infinite] items-center gap-16 whitespace-nowrap">
            {logos.map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-sans text-[15px] font-bold text-[rgba(255,255,255,0.45)] transition-colors duration-300 ease-out hover:text-[rgba(255,255,255,0.75)]"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

        <div className="font-mono flex flex-wrap items-center gap-5 text-[10px] font-medium text-[#6B6B6B]">
          {partners.map((partner) => (
            <div key={partner} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#B91C1C]" />
              <span>{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
