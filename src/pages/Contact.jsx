import { PageLayout } from "../components/layout/PageLayout";
import { ContactForm } from "../components/sections/ContactForm";
export const Contact = () => (
  <PageLayout heading="CONTACT" cta={false}>
    <ContactForm />
  </PageLayout>
);
