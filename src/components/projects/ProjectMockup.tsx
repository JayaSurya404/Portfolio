"use client";

import { VoiceNexusMockup } from "./VoiceNexusMockup";
import { ClassMateAIMockup } from "./ClassMateAIMockup";
import { LegalBridgeMockup } from "./LegalBridgeMockup";
import { LeadNexusMockup } from "./LeadNexusMockup";
import { SkyNavMockup } from "./SkyNavMockup";
import { SuryaTexMockup } from "./SuryaTexMockup";

interface ProjectMockupProps {
  previewType: "voicenexus" | "classmate" | "legalbridge" | "leadnexus" | "skynav" | "suryatex";
}

export function ProjectMockup({ previewType }: ProjectMockupProps) {
  switch (previewType) {
    case "voicenexus":
      return <VoiceNexusMockup />;
    case "classmate":
      return <ClassMateAIMockup />;
    case "legalbridge":
      return <LegalBridgeMockup />;
    case "leadnexus":
      return <LeadNexusMockup />;
    case "skynav":
      return <SkyNavMockup />;
    case "suryatex":
      return <SuryaTexMockup />;
    default:
      return null;
  }
}
