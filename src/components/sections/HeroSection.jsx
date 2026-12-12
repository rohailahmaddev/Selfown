import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import authorImage from "../../assets/images/author.png";
import HeroText from "./HeroSkillAnimation";
import { SITE } from "../../data/site";

export const HeroSection = () => (
  <section className="hero_container bg_overlay overflow-hidden relative">
    <div className="blob blob-a" />
    <div className="blob blob-b" />
    <div className="relative z-10 container w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 pt-10 md:pt-0 md:min-h-[640px]">
      <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex flex-col gap-4 w-full md:w-[58%] text-center md:text-left">
        <span className="text-[20px] heroSmallText">Hi, I'm Rohail Ahmad.</span>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Full-Stack Developer</h1>
        <p className="text-2xl md:text-3xl font-semibold herotext_color min-h-[3.5rem] md:min-h-0">
          <HeroText />
        </p>
        <p className="text-lg herotext_color">
          I help digital agencies deliver reliable websites and web applications through white-label development partnerships.
        </p>
        <p className="text-base text-gray-500">
          I work with React.js, Next.js, Node.js, Express, MongoDB and PostgreSQL to build modern, scalable web solutions.
        </p>
        <p className="text-base herotext_color font-medium">Let's discuss your next development project.</p>
        <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
          <Link to="/contact" className="btn-shine rounded px-6 py-3 text-white font-medium transition hover:-translate-y-0.5" style={{ backgroundColor: "#00bbd4" }}>
            Discuss a Project
          </Link>
          <Link to="/projects" className="rounded px-6 py-3 font-medium border border-[#00bbd4] text-[#00bbd4] bg-white transition hover:-translate-y-0.5">
            View My Work
          </Link>
          {SITE.cvUrl && (
            <a href={SITE.cvUrl} download className="rounded px-6 py-3 font-medium herotext_color underline">Download CV</a>
          )}
        </div>
      </motion.div>
      <motion.img initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }} transition={{ opacity: { duration: 0.8 }, scale: { duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }} src={authorImage} alt="Rohail Ahmad" width="420" height="620" fetchPriority="high" className="h-[360px] md:h-[600px] w-auto object-contain self-end" />
    </div>
  </section>
);
