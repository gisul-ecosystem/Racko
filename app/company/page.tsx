import BottomCTA from "@/components/sections/BottomCTA";
import Button from "@/components/ui/Button";
import BookDemoTriggerButton from "@/components/ui/BookDemoTriggerButton";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata = {
  title: "Company — Racko",
  description:
    "Racko is an enterprise infrastructure company built around the workload, not around a single cloud ideology.",
};

const beliefs = [
  {
    label: "BELIEF 01",
    title: "Workload first",
    desc: "Infrastructure decisions should start with what the workload needs — not with a vendor's pricing model.",
  },
  {
    label: "BELIEF 02",
    title: "Governance by design",
    desc: "Security and compliance are not features you add. They are properties of how infrastructure is architected and operated.",
  },
  {
    label: "BELIEF 03",
    title: "Operations as a product",
    desc: "Managed infrastructure should feel like a product — not a professional services engagement.",
  },
];

const partnerBadges = [
  { name: "AWS", status: "Authorized Partner" },
  { name: "Azure", status: "Authorized Partner" },
  { name: "GCP", status: "Partner" },
  { name: "Oracle Cloud", status: "Partner" },
];

const ecosystem = [
  {
    label: "RACKO",
    title: "Enterprise Infrastructure Platform",
    desc: "Private, hybrid, and AI-ready infrastructure — governed and managed.",
    active: true,
  },
  {
    label: "KANONKODE",
    title: "B2C EdTech Platform",
    desc: "Developer and data skills training for individual learners.",
  },
  {
    label: "GISUL ENTERPRISE",
    title: "Corporate AI Training",
    desc: "Enterprise AI upskilling and training programs at scale.",
  },
  {
    label: "AAPTOR",
    title: "AI Interview & Assessment",
    desc: "AI-powered interviewing, proctoring, and competency assessment.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <section className="bg-[#0A0A0A] pb-[100px] pt-[160px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
          <Eyebrow label="COMPANY" />
          <h1 className="mt-4 font-sans text-[48px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white md:text-[72px]">
            We believe infrastructure
            <br />
            should serve the workload.
          </h1>
          <p className="mt-7 max-w-[600px] text-[20px] font-normal leading-[1.7] text-[#6B6B6B]">
            Not the other way around. Racko was built because enterprises
            deserved a better answer than &quot;all-in on cloud&quot; or
            &quot;manage it yourself.&quot;
          </p>
        </div>
      </section>

      <section className="bg-[#0E0E0E] py-[120px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <div className="mb-4 font-sans text-[80px] leading-[0.5] text-crimson-500">
              &quot;
            </div>
            <p className="font-sans text-[26px] font-semibold leading-[1.4] text-white md:text-[32px]">
              For too long, enterprises were forced to choose between control and
              simplicity. We built Racko to close that gap — private infrastructure
              with the operational model of cloud.
            </p>

            <div className="mt-12 border-t border-[rgba(255,255,255,0.08)] pt-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-16">
                {beliefs.map((item) => (
                  <div key={item.label} className="text-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-crimson-500">
                      {item.label}
                    </p>
                    <p className="mt-2 font-sans text-base font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#6B6B6B]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0A0A0A] py-[120px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:gap-20 xl:px-8">
          <div>
            <Eyebrow label="WHAT WE DO" />
            <h2 className="mt-4 font-sans text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[52px]">
              Gisul Software Services — the team behind Racko.
            </h2>
            <p className="mt-6 text-base leading-[1.7] text-[#6B6B6B]">
              Racko is built by Gisul Software Services Pvt. Ltd., an enterprise AI
              and infrastructure training and services company headquartered in
              Bengaluru, India. Founded in 2020, Gisul has delivered infrastructure
              programs and AI upskilling to enterprise clients across India and
              Southeast Asia.
            </p>
            <p className="mt-5 text-base leading-[1.7] text-[#6B6B6B]">
              Racko is our infrastructure platform arm — built on authorized
              partnerships with AWS, Azure, GCP, and Oracle Cloud, and backed by
              our Webyne data centre partnership for private and co-location
              infrastructure delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {partnerBadges.map((badge) => (
              <div
                key={badge.name}
                className="rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-6 py-7 text-center"
              >
                <p className="font-sans text-[20px] font-bold text-white">
                  {badge.name}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#3D3D3D]">
                  {badge.status}
                </p>
              </div>
            ))}
            <div className="rounded-[4px] border border-[rgba(255,255,255,0.08)] bg-[#1A1A1A] px-6 py-7 text-center sm:col-span-2">
              <p className="font-sans text-sm font-semibold text-white">
                Webyne Data Centre
              </p>
              <p className="mt-2 text-[13px] text-[#6B6B6B]">
                Infrastructure Partner
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.06)] bg-[#0E0E0E] py-[100px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 xl:px-8">
          <div className="mx-auto mb-12 max-w-[760px] text-center">
            <Eyebrow label="ECOSYSTEM" centered />
            <h2 className="mt-4 font-sans text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white md:text-[44px]">
              Part of the Gisul ecosystem.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#6B6B6B]">
              Racko is the infrastructure platform within Gisul&apos;s four-product
              ecosystem — built alongside Kanonkode, Gisul Enterprise, and Aaptor.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[1px] bg-[rgba(255,255,255,0.08)] lg:grid-cols-4">
            {ecosystem.map((item) => (
              <article
                key={item.label}
                className={`border bg-[#1A1A1A] px-7 py-8 ${
                  item.active
                    ? "border-[rgba(185,28,28,0.3)]"
                    : "border-[rgba(255,255,255,0.08)]"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-crimson-500">
                  {item.label}
                </p>
                <h3 className="mt-3 font-sans text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#6B6B6B]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.06)] bg-[#0A0A0A] py-[100px]">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:gap-20 xl:px-8">
          <div>
            <Eyebrow label="LOCATION" />
            <h3 className="mt-4 font-sans text-2xl font-bold text-white">
              Bengaluru, India
            </h3>
            <p className="mt-4 text-sm leading-[1.7] text-[#6B6B6B]">
              HSR Layout, Bengaluru — Karnataka, India
              <br />
              Serving enterprise clients across India and Southeast Asia.
            </p>
            <p className="mt-6 font-mono text-[11px] text-[#3D3D3D]">
              infrastructure@gisul.com
            </p>
          </div>

          <div>
            <Eyebrow label="GET IN TOUCH" />
            <h3 className="mt-4 font-sans text-2xl font-bold text-white">
              Let&apos;s start a conversation.
            </h3>
            <p className="mt-4 text-sm leading-[1.7] text-[#6B6B6B]">
              Whether you have a specific workload challenge, an RFP to discuss,
              or just want to understand if Racko is the right fit — we&apos;ll
              respond within one business day.
            </p>
            <div className="mt-7 flex max-w-[280px] flex-col gap-2.5">
              <BookDemoTriggerButton variant="primary" size="md" />
              <Button type="button" variant="secondary" size="md">
                Talk to an Expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      <BottomCTA />
    </>
  );
}
