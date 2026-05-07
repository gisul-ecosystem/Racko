"use client";

import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";

type SolutionsTeaserProps = {
  id?: string;
};

const teaserCards = [
  {
    number: "01",
    title: "Bare Metal",
    desc: "Dedicated physical servers with no virtualisation overhead. Full compute isolation for performance-critical, cost-predictable, and sensitive workloads.",
    href: "/solutions/bare-metal",
  },
  {
    number: "02",
    title: "Private Cloud",
    desc: "Controlled cloud-like environments on dedicated infrastructure. For governance-heavy, data-sovereign, and compliance-driven enterprise workloads.",
    href: "/solutions/private-cloud",
  },
  {
    number: "03",
    title: "GPU Infrastructure",
    desc: "Purpose-built GPU environments for AI model training, inference deployment, and ML pipelines — with cost attribution and managed lifecycle.",
    href: "/solutions/gpu",
  },
];

export default function SolutionsTeaser({ id }: SolutionsTeaserProps) {
  return (
    <section id={id} className="bg-bg-900 py-[56px] md:py-[72px] xl:py-[120px]">
      <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
        <div className="mx-auto mb-10 max-w-[560px] text-center">
          <Eyebrow label="SOLUTIONS" centered />
          <h2 className="font-sans text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-bg-50 md:text-[46px]">
            Find your problem. Map your path.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {teaserCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[8px] border border-border bg-bg-800/70 px-6 py-7 transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-border-strong hover:bg-bg-700"
            >
              <span className="mb-4 block font-mono text-[9px] uppercase tracking-[0.1em] text-[#B91C1C]">
                {card.number}
              </span>
              <h3 className="mt-4 font-sans text-[20px] font-semibold text-bg-50">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-[#A1A1A1]">{card.desc}</p>
              <div className="mt-4 border-t border-[rgba(255,255,255,0.06)] pt-4">
                <Link
                  href={card.href}
                  className="font-mono text-[11px] text-[#B91C1C] transition-colors duration-150 hover:text-[#DC2626]"
                >
                  Explore →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="#solutions"
            className="font-mono text-[13px] text-[#6B6B6B] transition-colors duration-150 hover:text-white"
          >
            Explore all solutions →
          </Link>
        </div>
      </div>
    </section>
  );
}
