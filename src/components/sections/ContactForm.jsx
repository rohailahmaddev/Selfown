import { useContext, useState } from "react";
import { LuPhone } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
import contactSvg from "../../assets/icons/contact.svg";
import image from "../../assets/images/testi-pet.png";
import { Data } from "../../context/Data";
import { SITE } from "../../data/site";

const input = "p-2 outline-none rounded border border-gray-200 focus:border-blue-300";
const messages = {
  sent: "Thanks! Your message was sent. I'll get back to you soon.",
  error: `Something went wrong. Please email me directly at ${SITE.email}.`,
  mailto: "Your email app should open with the message ready to send.",
};

export const ContactForm = () => {
  const { btnColor } = useContext(Data);
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (SITE.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(SITE.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!res.ok) throw new Error("failed");
        form.reset();
        setStatus("sent");
      } catch {
        setStatus("error");
      }
    } else {
      const body = `Name: ${d.name}\nAgency / company: ${d.company || "-"}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\n\n${d.message}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
    }
  };

  const links = [
    { icon: <LuPhone />, text: SITE.phone, sub: "9:00am to 7:00pm", href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { icon: <MdOutlineMailOutline />, text: SITE.email, sub: "Monday to Saturday", href: `mailto:${SITE.email}` },
    { icon: <FaWhatsapp />, text: "WhatsApp", sub: "Optional quick chat", href: SITE.whatsapp },
    { icon: <FaLinkedin />, text: "LinkedIn", sub: "Connect with me", href: SITE.linkedin },
    { icon: <FaGithub />, text: "GitHub", sub: "Code and projects", href: SITE.github },
  ];

  return (
    <section className="container flex items-center justify-center pt-25 pb-40 section" id="contact">
      <div className="w-[90%] bg-white md:shadow-md rounded flex flex-col md:flex-row">
        <div className="w-full md:w-[65%] flex flex-col gap-6 p-5">
          <div className="flex flex-col gap-3 p-2">
            <h2 className="herotext_color text-4xl">Let's discuss your project</h2>
            <p className="herotext_color text-[19px] md:w-[85%]">
              Running an agency and need development capacity? Tell me about the project, the timeline and what you need delivered.
            </p>
          </div>
          <form onSubmit={submit} className="flex flex-col w-full gap-6 px-2">
            <div className="flex gap-6 flex-col md:flex-row">
              <label className="flex flex-col w-full gap-2">Name
                <input name="name" autoComplete="name" className={input} placeholder="Your name" required />
              </label>
              <label className="flex flex-col w-full gap-2">Email
                <input name="email" type="email" autoComplete="email" className={input} placeholder="Your email" required />
              </label>
            </div>
            <div className="flex gap-6 flex-col md:flex-row">
              <label className="flex flex-col w-full gap-2">Agency / company
                <input name="company" autoComplete="organization" className={input} placeholder="Optional" />
              </label>
              <label className="flex flex-col w-full gap-2">Phone / WhatsApp
                <input name="phone" type="tel" autoComplete="tel" className={input} placeholder="Optional" />
              </label>
            </div>
            <label className="flex flex-col gap-2">Subject
              <input name="subject" className={input} placeholder="e.g. Dashboard for a client project" required />
            </label>
            <label className="flex flex-col gap-2">Message
              <textarea name="message" className={`${input} h-32`} placeholder="Scope, timeline, tech stack, anything useful..." required></textarea>
            </label>
            <div className="flex items-center gap-4 flex-wrap">
              <button type="submit" disabled={status === "sending"} className="text-lg px-6 py-3 text-white cursor-pointer rounded disabled:opacity-60" style={{ backgroundColor: btnColor }}>
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
              {messages[status] && <p role="status" className={status === "error" ? "text-red-600" : "text-green-700"}>{messages[status]}</p>}
            </div>
          </form>
        </div>
        <div className="w-full md:w-[35%] bg-bottom-right bg-no-repeat bg-size-[200px]" style={{ backgroundImage: `url(${image})` }}>
          <div className="flex flex-col gap-5 p-5">
            <img src={contactSvg} alt="" className="w-35" />
            <ul className="flex flex-col gap-4">
              {links.map((l) => (
                <li key={l.text}>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#00bbd4]">
                    <span className="p-3 bg-gray-300 rounded">{l.icon}</span>
                    <span className="flex flex-col"><span>{l.text}</span><span className="text-gray-500 text-sm">{l.sub}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
