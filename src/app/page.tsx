import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Experience } from "@/components/home/Experience";
import { Github } from "@/components/home/Github";
import { Hero } from "@/components/home/Hero";
import { LeetCodeActivity } from "@/components/home/LeetCodeActivity";
import { Projects } from "@/components/home/Projects";
import { ProofOfWork } from "@/components/home/ProofOfWork";
import { SkillsCarousel } from "@/components/home/SkillsCarousel";
import { Tools } from "@/components/home/Tools";
import { heroConfig } from "@/config/hero";
import { pageMetaData, siteConfig } from "@/config/meta";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: heroConfig.name,
  url: siteConfig.url,
  email: `mailto:${heroConfig.email}`,
  jobTitle: heroConfig.primaryRole,
  description: pageMetaData["/"].description,
  sameAs: heroConfig.socialLinks
    .filter((item) => item.value.startsWith("https://"))
    .map((item) => item.value),
};

const Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Container className="mt-5 px-4 md:px-6 lg:px-0">
        <Hero />

        <Reveal delay={0.6}>
          <SkillsCarousel />
        </Reveal>

        <Projects />

        <Reveal delay={0.1}>
          <Experience />
        </Reveal>

        <Reveal delay={0.1}>
          <Github />
        </Reveal>

        <Reveal delay={0.1}>
          <LeetCodeActivity />
        </Reveal>

        <Reveal delay={0.1}>
          <ProofOfWork />
        </Reveal>

        <Tools />
      </Container>
    </>
  );
};

export default Page;
