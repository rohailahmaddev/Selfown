import { PageLayout } from "../components/layout/PageLayout";
import { AboutPersonalDetail } from "../components/sections/AboutPersonalDetail";
import { Skill } from "../components/sections/Skill";
import { EducationTimeline } from "../components/sections/EducationTimeline";
export const About = () => (
  <PageLayout heading="ABOUT ME">
    <AboutPersonalDetail />
    <Skill />
    <EducationTimeline />
  </PageLayout>
);
