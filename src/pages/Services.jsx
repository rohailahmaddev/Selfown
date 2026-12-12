import { PageLayout } from "../components/layout/PageLayout";
import { ServicesCard } from "../components/sections/ServicesCard";
import { Partnership } from "../components/sections/Partnership";
export const Services = () => (
  <PageLayout heading="SERVICES">
    <ServicesCard display={false} bg="bg-white pb-25" />
    <Partnership showServices={false} />
  </PageLayout>
);
