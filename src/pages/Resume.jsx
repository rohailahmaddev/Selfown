import { PageLayout } from "../components/layout/PageLayout";
import { EducationTimeline } from "../components/sections/EducationTimeline";
export const Resume = () => (
  <PageLayout heading="RESUME">
    <EducationTimeline display={false} />
  </PageLayout>
);
