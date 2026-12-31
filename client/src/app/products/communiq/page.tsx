import type { Metadata } from "next";
import React from "react";
import { CommuniQHero } from "@/components/communiq/CommuniQHero";
import { CommuniQOverview } from "@/components/communiq/CommuniQOverview";
import { CommuniQProblemSolution } from "@/components/communiq/CommuniQProblemSolution";
import { CommuniQHowItWorks } from "@/components/communiq/CommuniQHowItWorks";
import { CommuniQFeatures } from "@/components/communiq/CommuniQFeatures";
import { CommuniQAssessment } from "@/components/communiq/CommuniQAssessment";
import { CommuniQPatentSection } from "@/components/communiq/CommuniQPatentSection";
import { CommuniQLearning } from "@/components/communiq/CommuniQLearning";
import { CommuniQShowcase } from "@/components/communiq/CommuniQShowcase";
import { CommuniQUseCases } from "@/components/communiq/CommuniQUseCases";
import { CommuniQResearchRoadmap } from "@/components/communiq/CommuniQResearchRoadmap";
import { CommuniQFAQ } from "@/components/communiq/CommuniQFAQ";
import { CommuniQCTA } from "@/components/communiq/CommuniQCTA";

export const metadata: Metadata = {
  title: "CommuniQ | AI-Powered Communication Practice",
  description:
    "Practise realistic professional conversations, understand your communication performance and improve through AI-powered roleplay and structured feedback.",
};

export default function CommuniQPage() {
  return (
    <>
      <CommuniQHero />
      <CommuniQOverview />
      <CommuniQProblemSolution />
      <CommuniQHowItWorks />
      <CommuniQFeatures />
      <CommuniQAssessment />
      <CommuniQPatentSection />
      <CommuniQLearning />
      <CommuniQShowcase />
      <CommuniQUseCases />
      <CommuniQResearchRoadmap />
      <CommuniQFAQ />
      <CommuniQCTA />
    </>
  );
}
