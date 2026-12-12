import { OtherHeroSections } from "./OtherHeroSections";
import { WaveDivider } from "./SectionDivider";
import { CtaBanner } from "../sections/CtaBanner";

export const PageLayout = ({ heading, children, cta = true }) => (
  <>
    <OtherHeroSections heading={heading} />
    <WaveDivider fill="white" />
    {children}
    {cta && <CtaBanner />}
    <WaveDivider fill="rgb(23, 45, 82)" type="footer" />
  </>
);
