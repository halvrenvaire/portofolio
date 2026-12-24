import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { isPlaceholder } from "@/lib/utils";
import { ScrollMarquee } from "@/components/motion/ScrollMotion";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: isPlaceholder(profile.fullName) ? profile.shortName : profile.fullName,
    jobTitle: profile.role,
    url: profile.siteUrl,
    sameAs: socials.filter((s) => s.href && s.key !== "email").map((s) => s.href),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <ScrollMarquee words={["AI", "RAG", "Chatbot", "Full-stack", "Next.js", "FastAPI", "Amazon Bedrock"]} />
      <Skills />
      <Achievements />
      <Contact />
    </>
  );
}
