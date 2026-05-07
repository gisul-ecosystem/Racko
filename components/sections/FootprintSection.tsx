"use client";

import { motion } from "framer-motion";

const cities = [
  { name: "Mumbai", x: "28%", y: "62%" },
  { name: "Noida", x: "52%", y: "34%" },
  { name: "Chennai", x: "66%", y: "74%" },
];

const partners = ["AWS", "GCP", "Azure", "Oracle", "OpenAI", "Anthropic"];

export default function FootprintSection() {
  return (
    <section className="min-h-[600px] bg-[#0A0A0A] py-0">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20 xl:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-crimson-500">
            INFRASTRUCTURE FOOTPRINT
          </p>
          <h2 className="mt-5 font-sans text-[clamp(36px,3.5vw,52px)] font-extrabold leading-[1.1] text-white">
            A controlled infrastructure backbone
            <br />
            across India.
          </h2>
          <p className="mt-5 max-w-[620px] font-sans text-[16px] font-normal leading-[1.7] text-[#6B6B6B]">
            Racko operates controlled infrastructure environments across Mumbai,
            Noida, and Chennai — giving enterprises low-latency,
            data-sovereign infrastructure inside Indian jurisdiction, backed by
            authorized cloud partnerships for hybrid and AI-ready deployments.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((city) => (
              <div
                key={city.name}
                className="group cursor-pointer rounded-[4px] border border-[rgba(255,255,255,0.1)] bg-[#1A1A1A] px-5 py-2.5 transition-all duration-150 hover:border-[#B91C1C]"
              >
                <p className="font-sans text-[13px] font-semibold text-white transition-colors duration-150 group-hover:text-white">
                  {city.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#6B6B6B]">
                  Data Centre
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#6B6B6B]">
              CLOUD & AI PARTNERS
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-6">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="cursor-default font-sans text-[14px] font-semibold text-[rgba(255,255,255,0.45)] transition-colors duration-200 hover:text-[rgba(255,255,255,0.6)]"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative flex h-full min-h-[500px] w-full items-center justify-center lg:-mr-16 xl:-mr-20"
        >
          <div className="relative flex min-h-[500px] h-full w-full items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/india-map.png"
              alt="Racko India infrastructure network — Mumbai, Noida, Chennai data centres"
              className="block h-full min-h-[500px] w-full object-contain object-right"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
