const PATH = "M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z";

export const WaveDivider = ({ fill = "white", type = "header" }) => (
  <section className={`${type === "footer" ? "container" : "hero_container"} relative`} aria-hidden="true">
    <div className="overflow-hidden absolute -top-2 md:-top-5 left-0 -bottom-15 w-full bg-transparent">
      <svg viewBox="0 0 2880 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: "scale(2)", height: "auto", width: "100%", transformOrigin: "top center" }}>
        <path d={PATH} fill={fill} />
      </svg>
    </div>
  </section>
);
