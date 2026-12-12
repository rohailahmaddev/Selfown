import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const shots = import.meta.glob("../../assets/projects/*/*.{png,jpg,jpeg,webp}", { eager: true, query: "?url", import: "default" });
const shotsFor = (slug) =>
  Object.entries(shots).filter(([p]) => p.includes(`/projects/${slug}/`)).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url);

const badge = { amber: "bg-amber-100 text-amber-800", blue: "bg-blue-100 text-blue-800" };
const dot = { green: "text-green-500", amber: "text-amber-500", blue: "text-blue-500", gray: "text-gray-400" };

export const ProjectCard = ({ project: p }) => {
  const images = shotsFor(p.slug);
  const [active, setActive] = useState(0);
  return (
    <article className="card-lift flex flex-col h-full rounded-2xl shadow-md bg-white border border-gray-100 overflow-hidden">
      <div className="bg-gray-100">
        {images.length ? (
          <>
            <img src={images[active]} alt={`${p.title} screenshot ${active + 1}`} loading="lazy" className="w-full aspect-video object-cover object-top" />
            {images.length > 1 && (
              <div className="flex gap-2 p-2 overflow-x-auto">
                {images.map((src, i) => (
                  <button key={src} onClick={() => setActive(i)} aria-label={`Show screenshot ${i + 1}`} className={`shrink-0 w-16 h-10 rounded overflow-hidden border-2 ${i === active ? "border-[#00bbd4]" : "border-transparent"}`}>
                    <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="aspect-video flex items-center justify-center text-gray-400 text-sm">Screenshots coming soon</div>
        )}
      </div>
      <div className="flex flex-col gap-4 p-6 grow">
        <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full ${badge[p.tone]}`}>{p.status}</span>
        <h3 className="text-xl font-semibold herotext_color">{p.title}</h3>
        <p className="text-[15px] text-gray-700">{p.description}</p>
        {p.sections.map((s) => (
          <div key={s.label}>
            <h4 className="text-sm font-semibold herotext_color mb-1">{s.label}</h4>
            <ul className="flex flex-col gap-1">
              {s.items.map((it) => (
                <li key={it} className="flex gap-2 text-[14px] text-gray-800"><span className={dot[s.tone]}>●</span>{it}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-[14px] text-gray-700"><strong className="herotext_color">My role:</strong> {p.role}</p>
        <ul className="flex flex-wrap gap-2">
          {p.stack.map((t) => <li key={t} className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[13px] font-medium">{t}</li>)}
        </ul>
        {(p.repo || p.demo) && (
          <div className="flex gap-4 mt-auto pt-2 text-sm font-medium">
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[#00bbd4]"><FaGithub /> Source code</a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[#00bbd4]"><FiExternalLink /> Live demo</a>}
          </div>
        )}
      </div>
    </article>
  );
};
