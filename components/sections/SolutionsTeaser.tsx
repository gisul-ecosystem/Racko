"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Clock,
  Cloud,
  Cpu,
  Database,
  Globe,
  Server,
  Shield,
  Zap,
} from "lucide-react";
import { useDemoModal } from "@/components/ui/DemoModalContext";

type SolutionsTeaserProps = {
  id?: string;
  bgImage?: string;
};

const fadeUpBase = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" as const },
};

export default function SolutionsTeaser({
  id,
  bgImage = "/images/solutions-bg.png",
}: SolutionsTeaserProps) {
  const { openModal } = useDemoModal();

  return (
    <section id={id} className="relative flex min-h-[680px] flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImage}
          alt=""
          className="h-full w-full object-cover object-[center_right]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.98)_0%,rgba(10,10,10,0.95)_35%,rgba(10,10,10,0.80)_55%,rgba(10,10,10,0.50)_75%,rgba(10,10,10,0.20)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,1.0)_0%,rgba(10,10,10,1.0)_40%,rgba(10,10,10,0.90)_55%,rgba(10,10,10,0.70)_70%,rgba(10,10,10,0.45)_85%,rgba(10,10,10,0.20)_100%)]" />
        <div className="absolute left-0 right-0 top-0 h-20 bg-[linear-gradient(to_bottom,#0A0A0A,transparent)]" />
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-[linear-gradient(to_top,#0A0A0A,transparent)]" />
      </div>

      <div className="relative z-[1] mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-6 py-24 md:px-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.p
            {...fadeUpBase}
            transition={{ duration: 0.55, delay: 0, ease: "easeOut" }}
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B91C1C]"
          >
            WHAT WE OFFER
          </motion.p>

          <motion.h2
            {...fadeUpBase}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="mb-6 font-sans text-[clamp(32px,3.2vw,46px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
          >
            Infrastructure engineered
            <br />
            for modern compute.
          </motion.h2>

          <motion.p
            {...fadeUpBase}
            transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
            className="mb-8 max-w-[440px] font-sans text-[16px] leading-[1.65] text-[#A1A1A1]"
          >
            Dedicated GPU, cloud, and bare metal platforms built for AI workloads,
            private environments, and enterprise-scale managed operations.
          </motion.p>

          <motion.div
            {...fadeUpBase}
            transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href="/platform"
              className="inline-flex rounded-[5px] bg-[#B91C1C] px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-all duration-150 hover:-translate-y-[1px] hover:bg-[#DC2626]"
            >
              Explore Platform →
            </Link>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex rounded-[5px] border border-[rgba(255,255,255,0.2)] bg-transparent px-7 py-[11px] font-sans text-[13px] font-medium text-white transition-all duration-150 hover:bg-[rgba(255,255,255,0.04)]"
            >
              Book a Demo →
            </button>
          </motion.div>

          <motion.div
            {...fadeUpBase}
            transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-wrap gap-6"
          >
            {[
              { icon: <Server size={14} color="#B91C1C" />, text: "Dedicated Bare Metal" },
              { icon: <Cpu size={14} color="#B91C1C" />, text: "AI GPU Infrastructure" },
              { icon: <Cloud size={14} color="#B91C1C" />, text: "Private Cloud" },
              { icon: <Shield size={14} color="#B91C1C" />, text: "Managed Operations" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                {item.icon}
                <span className="font-sans text-[13px] text-[#6B6B6B]">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative h-[340px] md:h-[500px]">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            viewBox="0 0 360 420"
            preserveAspectRatio="none"
          >
            <line
              x1="210"
              y1="60"
              x2="280"
              y2="120"
              stroke="rgba(185,28,28,0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="300"
              y1="200"
              x2="200"
              y2="360"
              stroke="rgba(185,28,28,0.2)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            {[{ cx: 210, cy: 60 }, { cx: 280, cy: 120 }, { cx: 300, cy: 200 }, { cx: 200, cy: 360 }].map(
              (dot) => (
                <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r="3" fill="rgba(185,28,28,0.5)" />
              )
            )}
          </svg>

          <motion.div
            initial={{ opacity: 0, y: -30, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1, type: "spring" }}
            className="absolute left-0 top-0 w-[200px] rounded-[10px] border border-[rgba(255,255,255,0.1)] bg-[rgba(15,15,15,0.85)] p-4 backdrop-blur-[16px] [backdrop-filter:blur(16px)] md:w-[230px] md:p-6"
          >
            <CardTop number="01" />
            <IconBox icon={<Database size={20} color="#B91C1C" />} />
            <h3 className="mb-2 font-sans text-[18px] font-bold text-white">Bare Metal</h3>
            <p className="font-sans text-[13px] leading-[1.5] text-[#6B6B6B]">
              High performance dedicated servers with zero virtualisation overhead.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -30, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.25, type: "spring" }}
            className="absolute right-0 top-[20px] w-[200px] rounded-[10px] border border-[rgba(255,255,255,0.1)] bg-[rgba(15,15,15,0.85)] p-4 backdrop-blur-[16px] [backdrop-filter:blur(16px)] md:right-[30px] md:w-[230px] md:p-6"
          >
            <CardTop number="02" />
            <IconBox icon={<Cpu size={20} color="#B91C1C" />} />
            <h3 className="mb-2 font-sans text-[18px] font-bold text-white">GPU Infrastructure</h3>
            <p className="font-sans text-[13px] leading-[1.5] text-[#6B6B6B]">
              Optimised GPU clusters for AI training, inference, and high performance workloads.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 1 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
            className="absolute bottom-0 left-[50px] w-[200px] rounded-[10px] border border-[rgba(255,255,255,0.1)] bg-[rgba(15,15,15,0.85)] p-4 backdrop-blur-[16px] [backdrop-filter:blur(16px)] md:w-[230px] md:p-6"
          >
            <CardTop number="03" />
            <IconBox icon={<Cloud size={20} color="#B91C1C" />} />
            <h3 className="mb-2 font-sans text-[18px] font-bold text-white">Private Cloud</h3>
            <p className="font-sans text-[13px] leading-[1.5] text-[#6B6B6B]">
              Isolated cloud environments built for security, compliance and control.
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
        className="relative z-[1] border-t border-[rgba(255,255,255,0.08)] bg-[rgba(10,10,10,0.9)] px-6 py-5 md:px-16"
      >
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-4 md:flex md:items-center">
          {[
            { icon: <Clock size={15} color="#B91C1C" />, value: "24/7", label: "Expert Operations" },
            { icon: <Shield size={15} color="#B91C1C" />, value: "99.99%", label: "Uptime SLA" },
            { icon: <Zap size={15} color="#B91C1C" />, value: "AI Ready", label: "Optimised Compute" },
            { icon: <Globe size={15} color="#B91C1C" />, value: "India", label: "Data Centres" },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex items-center gap-3 md:px-10 ${idx === 0 ? "md:pl-0" : ""} ${idx < 3 ? "md:border-r md:border-[rgba(255,255,255,0.08)]" : ""}`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(185,28,28,0.35)] bg-[rgba(185,28,28,0.15)]">
                {stat.icon}
              </span>
              <div>
                <p className="font-sans text-[20px] font-extrabold text-white">{stat.value}</p>
                <p className="font-sans text-[12px] text-[#6B6B6B]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function CardTop({ number }: { number: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-mono text-[10px] text-[#B91C1C]">{number}</span>
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[4px] border border-[rgba(185,28,28,0.25)] bg-[rgba(185,28,28,0.15)] font-sans text-[14px] text-[#B91C1C]">
        +
      </span>
    </div>
  );
}

function IconBox({ icon }: { icon: ReactNode }) {
  return (
    <div className="mb-[14px] mt-[14px] flex h-10 w-10 items-center justify-center rounded-[8px] border border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.1)]">
      {icon}
    </div>
  );
}
