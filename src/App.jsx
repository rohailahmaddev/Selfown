import { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { NavBar } from "./components/layout/NavBar";
import { Footer } from "./components/layout/Footer";

function App() {
  const [scroll, setScroll] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress-bar" style={{ scaleX }} />
      <header className={`h-15 md:h-17 top-0 sticky z-50 transition-all duration-300 bg-white ${scroll ? "md:bg-white" : "md:bg-transparent"}`}>
        <NavBar scroll={scroll} />
      </header>
      <main><Outlet /></main>
      <footer className="container"><Footer /></footer>
    </MotionConfig>
  );
}

export default App;
