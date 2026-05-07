import type { Metadata } from "next";
import AssessmentPageContent from "./AssessmentPageContent";

export const metadata: Metadata = {
  title: "Infrastructure Assessment — Racko",
  description:
    "Tell us about one priority workload. Racko will assess your current infrastructure and define the right target model.",
};

export default function AssessmentPage() {
  return <AssessmentPageContent />;
}
