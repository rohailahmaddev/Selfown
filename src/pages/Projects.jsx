import { PageLayout } from "../components/layout/PageLayout";
import { ProjectsSection } from "../components/sections/ProjectsSection";
export const Projects = () => (
  <PageLayout heading="PROJECTS">
    <ProjectsSection showHeading={false} />
  </PageLayout>
);
