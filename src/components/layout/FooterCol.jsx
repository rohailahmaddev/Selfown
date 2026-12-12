import { Link } from "react-router-dom";

const linkClass = "text-gray-400 font-medium hover:text-white transition duration-300";

export const FooterCol = ({ heading, array }) => (
  <div className="w-full md:w-[15%]">
    <ul className="flex flex-col gap-5 w-full">
      <li className="text-white">{heading}</li>
      {array.map((ele) => (
        <li key={ele.name}>
          {ele.path ? (
            <Link to={ele.path} className={linkClass}>{ele.name}</Link>
          ) : (
            <a href={ele.href} target={ele.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={linkClass}>{ele.name}</a>
          )}
        </li>
      ))}
    </ul>
  </div>
);
