import type { Metadata } from "next";

import { ContactActions } from "@/components/common/ContactActions";
import { Container } from "@/components/common/Container";
import { Heading } from "@/components/common/Heading";
import { Reveal } from "@/components/common/Reveal";
import { SubHeading } from "@/components/common/SubHeading";
import { Separator } from "@/components/ui/separator";
import { heroConfig } from "@/config/hero";
import { generateContentMetadata } from "@/lib/stats/seo";

export function generateMetadata(): Metadata {
  return generateContentMetadata({
    title: "Resume - Professional Experience",
    description: `View and download ${heroConfig.name}'s resume: experience, projects, skills and education.`,
    image: "/meta/resume.png",
    path: "/resume",
    type: "website",
  });
}

export default function ResumePage() {
  return (
    <Container className="mt-5 px-4 md:px-6 lg:px-0">
      <Reveal>
        <Heading as="h1">Resume</Heading>
        <SubHeading>View and download my resume.</SubHeading>

        <ContactActions className="mt-6" />

        <Separator className="my-5 mt-8" />
      </Reveal>

      <Reveal delay={0.1}>
        <div className="border-border bg-muted/30 my-6 overflow-hidden rounded-lg border">
          <iframe
            src={`${heroConfig.resume}#view=FitH`}
            title={`${heroConfig.name} resume`}
            className="h-125 w-full md:min-h-200"
          />
        </div>
      </Reveal>
    </Container>
  );
}
