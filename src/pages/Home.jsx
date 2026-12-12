import { HeroSection } from "../components/sections/HeroSection";
import { Skill } from "../components/sections/Skill";
import { Partnership } from "../components/sections/Partnership";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { Education } from "../components/sections/Education";
import { ContactForm } from "../components/sections/ContactForm";
import { WaveDivider } from "../components/layout/SectionDivider";

export const Home = () => (
  <>
    <HeroSection />
    <Skill />
    <Partnership />
    <ProjectsSection />
    <Education />
    <ContactForm />
    <WaveDivider fill="rgb(23, 45, 82)" type="footer" />
  </>
);
