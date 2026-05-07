import BottomCTA from "@/components/sections/BottomCTA";
import Eyebrow from "@/components/ui/Eyebrow";
import { SOLUTION_CARDS } from "@/lib/constants";

export const metadata = {
  title: "Solutions — Racko",
  description:
    "Infrastructure solutions built around your workload. Cloud cost, hybrid management, AI infrastructure, governance, and more.",
};

const solutionFeatures: Record<string, string[]> = {
  "Cloud Cost Optimization": [
    "FinOps assessment and cost attribution",
    "Workload placement analysis",
    "Cloud repatriation planning",
    "Reserved capacity strategy",
    "Ongoing cost governance",
  ],
  "Hybrid / Multi-Cloud Management": [
    "Single control plane across all clouds",
    "Unified governance and policy enforcement",
    "Cross-environment observability",
    "Workload portability architecture",
    "Provider-agnostic operations model",
  ],
  "AI Infrastructure Enablement": [
    "GPU cluster provisioning and management",
    "Inference environment setup",
    "MLOps pipeline integration",
    "Cost-per-inference attribution",
    "AI governance and access controls",
  ],
  "Managed Infrastructure": [
    "24/7 monitoring and alerting",
    "Automated provisioning pipelines",
    "Patch and lifecycle management",
    "Incident response with defined SLAs",
    "Capacity planning and forecasting",
  ],
  "Cloud Migration & Modernization": [
    "Workload discovery and dependency mapping",
    "Migration wave planning",
    "Zero-downtime cutover execution",
    "Post-migration operations model",
    "Modernization roadmap development",
  ],
  "Observability & Performance": [
    "Cross-environment metrics collection",
    "Distributed tracing and log aggregation",
    "Anomaly detection and alerting",
    "Performance baseline establishment",
    "SLO/SLA reporting dashboards",
  ],
  "Governance & Compliance": [
    "Policy-as-code implementation",
    "Role-based access controls",
    "Audit trail and evidence collection",
    "Compliance framework mapping",
    "Data sovereignty enforcement",
  ],
  "Platform Engineering": [
    "Internal developer platform design",
    "Self-service infrastructure provisioning",
    "CI/CD pipeline integration",
    "Developer portal and documentation",
    "Toolchain standardization",
  ],
};

const engagementCards = [
  {
    title: "Assessment",
    desc: "Start with a structured workload and infrastructure assessment. No commitment required.",
    cta: "Start with assessment →",
  },
  {
    title: "Deployment",
    desc: "We design and deploy the right environment for your workload. Fixed-scope or phased.",
    cta: "Discuss deployment →",
  },
  {
    title: "Managed Operations",
    desc: "Ongoing managed ops with defined SLAs, monitoring, and expert support.",
    cta: "Explore managed ops →",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-[#0A0A0A] pb-[100px] pt-[160px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
          <Eyebrow label="SOLUTIONS" />
          <h1 className="mt-4 font-sans text-[48px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white md:text-[72px]">
            Find your problem.
            <br />
            Map your path.
          </h1>
          <p className="mt-7 max-w-[560px] text-[20px] font-normal leading-[1.7] text-[#6B6B6B]">
            Eight infrastructure pathways, each built around a specific enterprise
            challenge. We enter wherever you are.
          </p>
        </div>
      </section>

      <section className="bg-[#0E0E0E] py-20">
        <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
          <div className="grid grid-cols-1 gap-[1px] bg-[rgba(255,255,255,0.08)] md:grid-cols-2 xl:grid-cols-4">
            {SOLUTION_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className="border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-8 py-10 transition-all duration-200 ease-out hover:border-[rgba(255,255,255,0.14)] hover:bg-[#242424]"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-crimson-500">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-sans text-[20px] font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#6B6B6B]">
                  {card.desc}
                </p>
                <div className="mt-6 border-t border-[rgba(255,255,255,0.06)] pt-5 font-mono text-[11px] leading-[2] text-[#3D3D3D]">
                  {(solutionFeatures[card.title] ?? []).map((feature) => (
                    <p key={feature}>
                      <span className="mr-1.5 text-crimson-500">&gt;</span>
                      {feature}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] py-[120px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 text-center xl:px-8">
          <Eyebrow label="ENGAGEMENT MODEL" centered />
          <h2 className="mt-4 font-sans text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[52px]">
            We start where you are.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {engagementCards.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-7 py-8 text-left transition-all duration-200 ease-out hover:border-[rgba(255,255,255,0.14)] hover:bg-[#242424]"
              >
                <h3 className="font-sans text-[22px] font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#6B6B6B]">
                  {card.desc}
                </p>
                <p className="mt-6 font-mono text-xs text-crimson-500">
                  {card.cta}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BottomCTA />
    </>
  );
}
