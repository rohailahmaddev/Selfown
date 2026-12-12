import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowRoundForward } from "react-icons/io";
import { ApiFetch } from "../../api/GetBlogs";
import Avatar from "../ui/Avatar";

export const LatestNews = () => {
  const [blogs, setBlogs] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    ApiFetch()
      .then((res) => { if (active) { setBlogs(res.data || []); setStatus("ready"); } })
      .catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, []);

  const message = status === "loading" ? "Loading articles..." : status === "error" || !blogs.length ? "No articles to show right now. Please check back soon." : "";

  return (
    <section className="container flex items-center justify-center pt-20 pb-25">
      <div className="w-[90%] flex flex-col items-center">
        {message ? (
          <p className="text-gray-500 py-20">{message}</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
            {blogs.map((ele) => (
              <li key={ele.id} className="rounded flex flex-col gap-5 shadow-md pb-5">
                <Link to={`/blogs/${ele.id}`} className="flex flex-col gap-5">
                  <img src={ele.image_url} alt={ele.title} loading="lazy" className="rounded-t" />
                  <h2 className="text-xl font-medium h-20 mx-5">{ele.title}</h2>
                </Link>
                <div className="flex items-center justify-between px-5 border-t border-dashed border-blue-100 pt-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={ele.author_name} />
                    <div className="flex flex-col text-[15px]">
                      <span>{ele.author_name}</span>
                      <span className="text-gray-500">{ele.created_at ? new Date(ele.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""}</span>
                    </div>
                  </div>
                  <Link to={`/blogs/${ele.id}`} className="flex items-center text-[15px]">Read more <IoIosArrowRoundForward className="text-[20px]" /></Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
