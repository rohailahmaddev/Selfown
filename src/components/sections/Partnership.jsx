import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { SectionHeading } from "../ui/SectionHeading";

const fade = (d = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, delay: d } });
const services = [
  "Custom business websites",
  "React.js and Next.js applications",
  "Admin dashboards and management portals",
  "Booking and appointment systems",
  "Backend APIs and integrations",
  "Database design and development",
  "Existing application improvements",
];

const steps = [
  "You share the client's requirements.",
  "We agree on the scope and deliverables.",
  "I develop under your agency's brand.",
  "You review the work and deliver it to your client.",
];

export const Partnership = ({ showServices = true }) => (
  <section className="container flex items-center justify-center gradient_bg pt-25 pb-25" id="partnership">
    <div className="w-[90%] flex flex-col items-center gap-12">
      <SectionHeading
        btn_text="FOR AGENCIES"
        heading="Your Development Partner Behind the Scenes"
        para="Your agency handles the client relationship. I handle the development."
      />
      <p className="herotext_color text-lg text-center max-w-3xl">
        I work with digital agencies as a white-label development partner, helping them deliver technical projects without having to expand their in-house development team.
      </p>
      <div className={`grid gap-8 w-full ${showServices ? "md:grid-cols-2" : "max-w-2xl"}`}>
        {showServices && (
          <motion.div {...fade()} className="bg-white rounded-xl shadow-sm p-6 card-lift">
            <h3 className="text-lg font-semibold herotext_color mb-4">Development Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s} className="flex gap-2 text-[15px] text-gray-900"><span className="text-green-500">✓</span>{s}</li>
              ))}
            </ul>
          </motion.div>
        )}
        <motion.div {...fade(0.15)} className="bg-white rounded-xl shadow-sm p-6 card-lift">
          <h3 className="text-lg font-semibold herotext_color mb-4">How We Work</h3>
          <ol className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3 items-start text-[15px] text-gray-900">
                <span className="shrink-0 w-7 h-7 rounded-full text-white text-sm flex items-center justify-center" style={{ backgroundColor: "#00bbd4" }}>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
      <motion.div {...fade(0.1)} className="w-full max-w-3xl bg-white rounded-xl shadow-md p-8 card-lift text-center flex flex-col items-center gap-4">
        <h3 className="text-2xl font-semibold herotext_color">Start With a Small Paid Project</h3>
        <p className="herotext_color">Need help with a landing page, dashboard, API integration or an existing application? Let's discuss a small, clearly scoped development project.</p>
        <Link to="/contact" className="btn-shine rounded px-6 py-3 text-white font-medium bg-blue-950 transition hover:-translate-y-0.5">Discuss a Project</Link>
      </motion.div>
    </div>
  </section>
);
