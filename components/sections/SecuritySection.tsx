"use client";

import Link from "next/link";

const checklist = [
  "Compliance-ready operating model",
  "Data handling & sovereignty controls",
  "Audit support & evidence collection",
  "Policy guardrails across all layers",
  "Regional data sovereignty controls",
];

const securityPoints = [
  "Environment segmentation and data placement governance",
  "Role-based access with full audit trail across every layer",
  "Cross-environment observability and anomaly detection",
  "Redundancy architecture and operational continuity planning",
];

type SecuritySectionProps = {
  id?: string;
  fullDetail?: boolean;
};

export default function SecuritySection({
  id,
  fullDetail = false,
}: SecuritySectionProps) {
  return (
    <section
      id={id}
      className="bg-bg-950 pb-[56px] pt-20 md:pb-[72px] xl:pb-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-12 px-6 lg:gap-20 xl:px-8">
        <div>
          <p
            className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-crimson-500"
          >
            SECURITY & GOVERNANCE
          </p>
          <h2 className="mt-3 max-w-[620px] font-sans text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-bg-50 md:text-[44px]">
            Confidence in how infrastructure is built, run, and controlled.
          </h2>
          <p className="mb-6 mt-6 max-w-[560px] text-base font-normal leading-[1.7] text-bg-400">
            Policy-first architecture. Audit-ready by default.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex-shrink-0 font-mono text-[12px] text-[#B91C1C]">
                {">"}
              </span>
              <span className="font-sans text-[14px] leading-[1.6] text-[#A1A1A1]">
                Environment segmentation and data placement governance across
                every workload boundary.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex-shrink-0 font-mono text-[12px] text-[#B91C1C]">
                {">"}
              </span>
              <span className="font-sans text-[14px] leading-[1.6] text-[#A1A1A1]">
                Role-based access with full audit trail across every
                infrastructure layer.
              </span>
            </div>
          </div>
          {fullDetail ? (
            <div className="space-y-4">
              {securityPoints.map((item) => (
                <p key={item} className="flex gap-3 text-[15px] leading-[1.6] text-bg-200">
                  <span className="font-mono shrink-0 font-medium text-bg-500">
                    &gt;
                  </span>
                  <span>{item}</span>
                </p>
              ))}
            </div>
          ) : (
            <Link
              href="#security"
              className="font-mono text-[13px] text-[#6B6B6B] transition-colors duration-150 hover:text-white"
            >
              Explore security & governance →
            </Link>
          )}
        </div>

        <div className="rounded-[6px] border border-border bg-bg-800 p-9">
          <p
            className="font-mono mb-7 text-[10px] font-medium uppercase tracking-[0.1em] text-bg-500"
          >
            GOVERNANCE CHECKLIST
          </p>

          <div>
            {checklist.map((item, idx) => (
              <div
                key={item}
                className={`flex items-center justify-between py-[14px] ${
                  idx < checklist.length - 1
                    ? "border-b border-[rgba(255,255,255,0.08)]"
                    : ""
                }`}
              >
                <p className="pr-4 text-[13px] text-[#A1A1A1]">{item}</p>
                <span className="font-sans text-[16px] text-crimson-500">✓</span>
              </div>
            ))}
          </div>

          <p className="font-mono mt-6 text-[10px] font-medium text-bg-500">
            SOC 2 Type II readiness assessment available on request.
          </p>
        </div>
      </div>
    </section>
  );
}
