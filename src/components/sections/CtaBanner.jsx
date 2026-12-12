import { Link } from "react-router-dom";
import image from "../../assets/images/testi-pet.png";

export const CtaBanner = () => (
  <section
    className="container section flex items-center justify-center bg-right bg-no-repeat bg-size-[200px] md:bg-size-[350px] py-14"
    style={{ backgroundImage: `url(${image})` }}
  >
    <div className="w-[90%] flex flex-col gap-4 md:w-[90%]">
      <div className="w-full md:w-[55%] flex flex-col gap-3">
        <h2 className="text-2xl font-semibold md:text-3xl herotext_color">Need additional development capacity?</h2>
        <p className="herotext_color text-[18px]">
          I am available to support agencies with reliable white-label web development. Let's discuss your next project.
        </p>
      </div>
      <Link to="/contact" className="self-start btn-shine rounded px-6 py-3 text-white font-medium bg-blue-950 transition hover:-translate-y-0.5">
        Discuss a Project
      </Link>
    </div>
  </section>
);
