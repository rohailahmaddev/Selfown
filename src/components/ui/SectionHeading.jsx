import { Reveal } from "./Reveal";

export const SectionHeading = ({ btn_text, heading, para }) => (
  <Reveal className="flex items-center flex-col w-full md:w-[55%] gap-5">
    <span className="bg-cyan-50 text-cyan-600 font-semibold tracking-widest text-sm py-1 px-3 rounded-full">{btn_text}</span>
    <h2 className="gradient-text text-3xl md:text-4xl font-bold text-center">{heading}</h2>
    <p className="herotext_color text-xl w-full text-center">{para}</p>
  </Reveal>
);
