"use client";

import Link from "next/link";

const footerColumns = [
  {
    title: "Solutions",
    links: [
      { label: "Bare Metal", href: "/solutions/bare-metal" },
      { label: "VPS", href: "/solutions/vps" },
      { label: "Private Cloud", href: "/solutions/private-cloud" },
      { label: "GPU Infrastructure", href: "/solutions/gpu" },
      { label: "Hybrid Cloud", href: "/solutions/hybrid" },
      { label: "Managed Ops", href: "/solutions/managed-ops" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "EdTech", href: "/industries/edtech" },
      { label: "AI-Native", href: "/industries/ai-native" },
      { label: "BPO/KPO", href: "/industries/bpo-kpo" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
  },
  {
    title: "Migration",
    links: [
      { label: "Cloud to Racko", href: "/migration#cloud-to-racko" },
      { label: "Local to Cloud", href: "/migration#local-to-cloud" },
      { label: "Cloud to Cloud", href: "/migration#cloud-to-cloud" },
      { label: "VM to Racko", href: "/migration#vm-to-racko" },
      { label: "AI Workload", href: "/migration#ai-workload" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Footprint", href: "/platform#footprint" },
      { label: "Workload Placement", href: "/platform#placement" },
      { label: "Security", href: "/platform#security" },
      { label: "Observability", href: "/platform#observability" },
      { label: "Managed Ops", href: "/platform#managed-ops" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: "/resources#guides" },
      { label: "Checklists", href: "/resources#checklists" },
      { label: "Architecture Briefs", href: "/resources#briefs" },
      { label: "Case Studies", href: "/resources#case-studies" },
      { label: "Blog", href: "/resources#blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Resources", href: "/resources" },
      { label: "Case Studies", href: "/resources#case-studies" },
      { label: "Partners", href: "/company#partners" },
      { label: "Contact", href: "/company#contact" },
    ],
  },
];

const socialItems = ["in", "tw", "gh"];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.08)] bg-bg-900 pb-10 pt-20">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[220px_repeat(6,minmax(0,1fr))]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Racko"
                fetchPriority="high"
                width="160"
                height="42"
                decoding="async"
                data-nimg="1"
                className="h-10 w-auto"
                src="/images/racko-logo.png"
                style={{ color: "transparent" }}
              />
            </Link>

            <p className="mt-5 text-[13px] leading-[1.8] text-text-muted">
              Enterprise infrastructure designed around the workload - not
              around a single cloud ideology. Private, hybrid, and AI-ready,
              governed and managed for production scale.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {socialItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[rgba(255,255,255,0.15)] text-xs text-text-muted transition-colors duration-200 ease-out hover:border-[rgba(255,255,255,0.15)] hover:bg-bg-700 hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-white">
                {column.title}
              </p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-text-muted no-underline transition-colors duration-300 ease-out hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8 text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs">
            © 2025 Racko. All rights reserved. · Privacy Policy · Terms
          </p>
          <p className="text-[11px]">
            AWS Partner · Azure Authorized · GCP Partner
          </p>
        </div>
      </div>
    </footer>
  );
}
