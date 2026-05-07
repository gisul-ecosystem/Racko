"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const pressureCards = [
  {
    number: "01",
    title: "Cost Pressure",
    description:
      "Cloud bills are rising unpredictably. Stable workloads running on rented infrastructure have no cost ceiling — and no exit plan.",
  },
  {
    number: "02",
    title: "Governance Risk",
    description:
      "Data placement, access discipline, and audit readiness are no longer IT concerns. They are board-level risk items.",
  },
  {
    number: "03",
    title: "AI Readiness",
    description:
      "GPU access, inference economics, and AI environment management are unsolved for most enterprise IT teams.",
  },
  {
    number: "04",
    title: "Migration Complexity",
    description:
      "Moving workloads — in any direction — requires workload assessment, architecture decisions, and operational continuity. Most teams lack the expertise to do this safely.",
  },
  {
    number: "05",
    title: "Performance & Latency",
    description:
      "Workloads closer to operations — factories, hospitals, contact centres — need infrastructure that public cloud regions cannot economically deliver.",
  },
  {
    number: "06",
    title: "Operational Control",
    description:
      "Generic VM providers give capacity. They do not give managed operations, governance, backup, DR, or lifecycle support. That gap is carried by internal teams.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-[#0A0A0A] py-[56px] md:py-[72px] xl:py-[120px]">
      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 xl:px-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(185,28,28,0.07)_0%,transparent_65%)]" />
        <div className="relative z-[1]">
        <div className="mx-auto max-w-[800px] text-center">
          <p className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-crimson-500">
            THE PROBLEM
          </p>
          <h2 className="font-sans text-[36px] font-extrabold leading-[1.06] tracking-[-0.03em] text-bg-50 md:text-[52px] lg:text-[64px]">
            Infrastructure is now a
            <br />
            board-level business decision.
          </h2>
          <p className="mx-auto mt-6 max-w-[720px] text-center font-sans text-[18px] font-normal leading-[1.65] text-[#6B6B6B]">
            Enterprises are no longer asking only whether to move to cloud.
            They are asking which workloads should run on local infrastructure,
            private cloud, public cloud, GPU infrastructure, or hybrid
            environments — and how to control cost, governance, performance,
            and operational risk.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="mt-16 grid gap-[1px] overflow-hidden rounded-[8px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.06)] md:grid-cols-2 lg:grid-cols-3"
        >
          {pressureCards.map((card) => (
            <motion.article
              key={card.number}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
              className="group relative bg-[#111111] px-7 py-8 transition-colors duration-200 hover:bg-[#161616]"
            >
              <span className="absolute left-0 right-0 top-0 h-[2px] bg-[linear-gradient(90deg,transparent,rgba(185,28,28,0),transparent)] transition-all duration-300 group-hover:bg-[linear-gradient(90deg,transparent,#B91C1C,transparent)]" />
              <p className="mb-[18px] block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-crimson-500">
                {card.number}
              </p>
              <div className="mb-4 h-[2px] w-6 bg-[#B91C1C]" />
              <h3 className="mb-[10px] font-sans text-[17px] font-bold leading-[1.2] text-white">
                {card.title}
              </h3>
              <p className="font-sans text-[13px] font-normal leading-[1.65] text-[#A1A1A1]">
                {card.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="font-sans text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white md:text-[36px]">
            Racko answers all six —
          </p>
          <p className="font-sans text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[rgba(255,255,255,0.35)] md:text-[36px]">
            with one infrastructure partner.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/assessment"
              className="inline-flex rounded-[5px] bg-[#B91C1C] px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#DC2626]"
            >
              Get Infrastructure Assessment →
            </Link>
            <Link
              href="#platform"
              className="inline-flex rounded-[5px] border border-[rgba(255,255,255,0.2)] bg-transparent px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[rgba(255,255,255,0.04)]"
            >
              See how it works
            </Link>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
