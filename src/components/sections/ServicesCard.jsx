import { motion } from "framer-motion";
import { TfiWorld } from "react-icons/tfi";
import { IoServer } from "react-icons/io5";
import { MdDashboard } from "react-icons/md";
import { SectionHeading } from "../ui/SectionHeading";

const services = [
  {
    icon: <TfiWorld />, iconBg: "bg-teal-100", iconColor: "text-teal-600",
    label: "Websites & Web Apps", title: "Websites and Applications for Your Clients",
    desc: "Responsive, maintainable front ends built to your design, delivered under your agency's brand.",
    items: ["Custom business websites", "React.js and Next.js applications", "Booking and appointment systems", "Responsive interfaces with Tailwind CSS"],
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: <MdDashboard />, iconBg: "bg-blue-100", iconColor: "text-blue-600",
    label: "Dashboards & Portals", title: "Admin Dashboards and Management Portals",
    desc: "Role-based dashboards and internal tools that give your clients control over their data and content.",
    items: ["Admin dashboards and management portals", "Role-based access and authentication", "Content and data management screens", "Reporting and listing views"],
    tags: ["React", "Node.js", "JWT", "REST"],
  },
  {
    icon: <IoServer />, iconBg: "bg-purple-100", iconColor: "text-purple-600",
    label: "Backend & Data", title: "APIs, Databases and Existing App Improvements",
    desc: "Reliable backend services, clean database design, and careful improvements to applications that already exist.",
    items: ["Backend APIs and integrations", "Database design and development", "Existing application improvements", "Validation, error handling and security basics"],
    tags: ["Node.js", "Express", "MySQL", "PostgreSQL", "MongoDB", "Prisma"],
  },
];

export const ServicesCard = ({ display = true, bg = "gradient_bg" }) => (
  <section className={`container flex items-center justify-center ${bg} ${display ? "pt-25" : "pt-0"}`}>
    <div className="w-[90%] flex items-center justify-center flex-col">
      {display && (
        <SectionHeading btn_text="EXPERTISE" heading="Development Services" para="Technical delivery for agencies that want dependable development capacity without growing their in-house team." />
      )}
      <div className="pt-25 flex items-stretch flex-col md:flex-row gap-10">
        {services.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.15 }} className="bg-white shadow-sm flex-col rounded-xl p-6 flex gap-4 md:w-1/3 card-lift">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${s.iconBg} ${s.iconColor}`}>{s.icon}</div>
            <div>
              <p className="text-[13px] uppercase tracking-widest text-gray-500 font-medium">{s.label}</p>
              <h3 className="text-lg font-semibold herotext_color leading-snug mt-1">{s.title}</h3>
            </div>
            <p className="text-sm text-black leading-relaxed">{s.desc}</p>
            <ul className="flex flex-col gap-2">
              {s.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] text-gray-900 leading-snug"><span className="text-green-500 mt-0.5">✓</span>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-auto pt-1">
              {s.tags.map((t) => <span key={t} className="text-[11px] font-medium bg-blue-100 px-2.5 py-1 rounded-md text-gray-900">{t}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
