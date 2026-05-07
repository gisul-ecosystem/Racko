"use client";

import Button from "@/components/ui/Button";

type BottomCTAProps = {
  headline?: string;
  subline?: string;
};

export default function BottomCTA({
  headline = "Modernise your infrastructure.",
  subline = "Get cloud-native performance.",
}: BottomCTAProps) {
  return (
    <section className="relative overflow-hidden bg-bg-900 pb-20 pt-[56px] md:pt-[72px] xl:pt-[140px] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_600px_400px_at_50%_50%,rgba(185,28,28,0.06)_0%,transparent_70%)] before:content-['']">
      <div className="relative z-10 mx-auto max-w-[680px] px-6 text-center xl:px-8">
        <p
          className="font-mono mb-7 text-[10px] font-medium uppercase tracking-[0.1em] text-crimson-500"
        >
          GET STARTED
        </p>
        <h2 className="mb-6 font-sans text-[36px] font-extrabold leading-[1.05] tracking-[-0.03em] text-bg-50 md:text-[44px] xl:text-[56px]">
          {headline}
          <br />
          <span className="text-[rgba(255,255,255,0.55)]">{subline}</span>
        </h2>
        <p className="mx-auto mb-[52px] max-w-[520px] text-[18px] font-normal leading-[1.75] text-bg-400">
          We start where you are. Assessment, deployment, or full managed
          operations - the engagement model fits your team.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button type="button" variant="primary" size="lg">
            Contact us
          </Button>
          <Button type="button" variant="secondary" size="lg">
            Try a demo
          </Button>
        </div>

        <p className="font-mono mt-10 text-[10px] font-medium text-bg-600">
          No commitment. No sales deck. Just infrastructure.
        </p>
      </div>
    </section>
  );
}
