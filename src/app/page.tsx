import { Hero } from "@/components/sections/Hero";
import { AchievementStrip } from "@/components/sections/AchievementStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Research } from "@/components/sections/Research";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AchievementStrip />
      <SelectedWork />
      <Research />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
