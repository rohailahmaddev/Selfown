import { FiGithub } from "react-icons/fi";
import { CiLinkedin } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FooterCol } from "./FooterCol";
import { FooterStrip } from "./FooterStrip";
import { SITE } from "../../data/site";

// { name: "Blogs", path: "/blogs" }
const company = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Services", path: "/services" }];
const information = [{ name: "Projects", path: "/projects" }, { name: "Resume", path: "/resume" }];
const connect = [
  { name: "Contact", path: "/contact" },
  { name: "Email", href: `mailto:${SITE.email}` },
  { name: "WhatsApp", href: SITE.whatsapp },
];
const icon = "text-2xl hover:text-white cursor-pointer text-gray-400";

export const Footer = () => (
  <>
    <section className="container footer_bg flex items-center justify-center border-b border-b-gray-400 pt-10 pb-6" id="footer">
      <div className="w-[85%] flex md:justify-center flex-col md:flex-row gap-10">
        <div className="flex flex-col w-full md:w-[45%] gap-7">
          <h2 className="font-bold text-2xl text-white pt-6">{SITE.name}</h2>
          <p className="text-gray-400 text-[20px]">White-label full-stack development partner for digital agencies.</p>
          <div className="flex items-center gap-3">
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><CiLinkedin className={icon} /></a>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub className={icon} /></a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp className={icon} /></a>
            <a href={`mailto:${SITE.email}`} aria-label="Email"><MdOutlineMailOutline className={icon} /></a>
          </div>
        </div>
        <FooterCol heading="Company" array={company} />
        <FooterCol heading="Explore" array={information} />
        <FooterCol heading="Connect" array={connect} />
      </div>
    </section>
    <FooterStrip />
  </>
);
