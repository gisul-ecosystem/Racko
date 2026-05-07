"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

type StatCard = {
  value: number;
  suffix: string;
  label: string;
};

type IconCard = {
  category: string;
  label: string;
  desc: string;
};

const statCards: StatCard[] = [
  { value: 60, suffix: "%", label: "Reduction in Ops Overhead" },
  { value: 40, suffix: "%", label: "Faster Environment Provisioning" },
  { value: 35, suffix: "%", label: "Better Cost-Performance Economics" },
];

const iconCards: IconCard[] = [
  {
    category: "GOVERNANCE",
    label: "Stronger Governance Posture",
    desc: "Policy-first architecture with audit trails and access controls across every layer.",
  },
  {
    category: "AI INFRASTRUCTURE",
    label: "AI Production Readiness",
    desc: "GPU compute, inference environments, and MLOps tooling — from pilot to production.",
  },
  {
    category: "RESILIENCE",
    label: "Workload Resilience & Portability",
    desc: "Redundancy architecture and workload portability designed for continuity at scale.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function StatCounter({ value, suffix, label }: StatCard) {
  return (
    <div className="rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-6 py-7 transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-[rgba(255,255,255,0.14)] hover:bg-[#242424]">
      <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[#3D3D3D]">
        IMPACT
      </p>
      <p className="font-sans text-[48px] font-extrabold leading-none text-[#B91C1C]">
        <AnimatedCounter target={value} suffix={suffix} />
      </p>
      <p className="mt-2 font-sans text-[13px] font-normal leading-[1.6] text-[#6B6B6B]">
        {label}
      </p>
    </div>
  );
}

export default function OutcomesSection() {
  return (
    <section className="bg-bg-900 py-[56px] md:py-[72px] xl:py-[120px]">
      <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="mx-auto mb-14 max-w-[700px] text-center"
        >
          <Eyebrow label="Business Outcomes" centered />
          <h2 className="font-sans text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-bg-50 md:text-[48px]">
            Infrastructure decisions that show up in your P&amp;L
          </h2>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {statCards.map((card) => (
              <motion.div key={card.label} variants={fadeUp}>
                <StatCounter {...card} />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {iconCards.map((card) => (
              <motion.article
                key={card.label}
                variants={fadeUp}
                className="rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-6 py-7 transition-all duration-200 ease-out hover:-translate-y-[2px] hover:border-[rgba(255,255,255,0.14)] hover:bg-[#242424]"
              >
                <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.1em] text-[#3D3D3D]">
                  {card.category}
                </p>
                <h3 className="mb-2 font-sans text-[17px] font-bold text-white">
                  {card.label}
                </h3>
                <p className="font-sans text-[13px] leading-[1.6] text-[#6B6B6B]">
                  {card.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
