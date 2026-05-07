"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Link from "next/link";

const problems = [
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
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0A0A0A] py-24">
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 15% 50%, rgba(185,28,28,0.10) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 85% 20%, rgba(185,28,28,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 40% 50% at 70% 85%, rgba(185,28,28,0.05) 0%, transparent 55%)
          `,
        }}
      />
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.04]">
        <defs>
          <pattern id="prob-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#B91C1C" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#prob-grid)" />
      </svg>
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.06]">
        <path
          d="M -200 300 Q 400 100 900 400 T 1800 300"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="1.5"
          strokeDasharray="12 8"
          style={{ animation: "flowLine 10s linear infinite" }}
        />
        <path
          d="M -200 500 Q 500 200 1000 500 T 1800 400"
          fill="none"
          stroke="#B91C1C"
          strokeWidth="1"
          strokeDasharray="6 12"
          style={{ animation: "flowLine 14s linear infinite reverse" }}
        />
      </svg>

      <div className="relative z-[1] mx-auto w-full max-w-[1280px] px-6 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#B91C1C]"
        >
          THE PROBLEM
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 text-center font-sans text-[clamp(36px,4.5vw,60px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
        >
          Infrastructure is now a
          <br />
          board-level business decision.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-5 max-w-[680px] text-center font-sans text-[17px] leading-[1.65] text-[#6B6B6B]"
        >
          Enterprises are no longer asking only whether to move to cloud. They are asking
          which workloads should run where — and how to control cost, governance,
          performance, and operational risk.
        </motion.p>
      </div>

      <div className="relative z-[1] mx-auto mt-[72px] w-full max-w-[1280px] px-6 lg:px-16">
        <div className="grid grid-cols-1 gap-[1px] overflow-hidden rounded-[10px] border border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.15)] sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((card, index) => (
            <ProblemCard key={card.number} card={card} index={index} />
          ))}
        </div>
      </div>

      <div className="relative z-[1] mx-auto mt-[72px] w-full max-w-[1280px] px-6 text-center lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="font-sans text-[clamp(28px,3vw,40px)] font-extrabold text-white">
            Racko answers all six —
          </p>
          <p className="font-sans text-[clamp(28px,3vw,40px)] font-extrabold text-[rgba(255,255,255,0.35)]">
            with one infrastructure partner.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <Link
              href="/assessment"
              className="inline-flex rounded-[5px] bg-[#B91C1C] px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-all duration-150 hover:-translate-y-[1px] hover:bg-[#DC2626]"
            >
              Get Infrastructure Assessment →
            </Link>
            <Link
              href="#platform"
              className="inline-flex rounded-[5px] border border-[rgba(255,255,255,0.2)] bg-transparent px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-all duration-150 hover:bg-[rgba(255,255,255,0.04)]"
            >
              See how it works
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProblemCard({
  card,
  index,
}: {
  card: (typeof problems)[number];
  index: number;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative cursor-default overflow-hidden bg-[#111111] px-8 py-9 transition-colors duration-200 hover:bg-[#161616]"
    >
      <span className="absolute left-0 right-0 top-0 h-[2px] bg-[linear-gradient(90deg,transparent,#B91C1C,transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <AnimatePresence>
        {isHovered ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute h-[200px] w-[200px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(185,28,28,0.08) 0%, transparent 70%)",
              left: mousePos.x - 100,
              top: mousePos.y - 100,
            }}
          />
        ) : null}
      </AnimatePresence>
      <div className="relative z-[1] flex items-start justify-between">
        <p className="font-mono text-[10px] tracking-[0.1em] text-[#B91C1C]">{card.number}</p>
      </div>
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
        className="mb-4 mt-[14px] h-[2px] w-7 bg-[#B91C1C]"
      />
      <h3 className="relative z-[1] font-sans text-[18px] font-bold text-white">{card.title}</h3>
      <p className="relative z-[1] mt-2.5 font-sans text-[13px] leading-[1.65] text-[#6B6B6B]">
        {card.description}
      </p>
    </motion.div>
  );
}
