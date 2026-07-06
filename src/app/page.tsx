import { Background } from "@/components/Background";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Metrics } from "@/components/Metrics";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact, Footer } from "@/components/Contact";
import { profile } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Digital Marketing Manager, Full-Stack Developer & Product Designer",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  url: "https://ianodundo.com",
  sameAs: [
    profile.socials.linkedin,
    profile.socials.github,
    profile.socials.tiktok,
    profile.socials.instagram,
  ],
  worksFor: { "@type": "Organization", name: "House of Maji" },
  founder: { "@type": "Organization", name: "WinWil" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Metrics />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
