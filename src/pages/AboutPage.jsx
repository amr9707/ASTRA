import PageLayout from "../components/layout/PageLayout.jsx";
import {
  AboutHeader,
  MissionAndStack,
} from "../components/about/AboutIntro.jsx";
import TeamSection from "../components/about/TeamSection.jsx";
import ContactForm from "../components/about/ContactForm.jsx";
import AboutSidebar from "../components/about/AboutSidebar.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function AboutPage() {
  useDocumentTitle("من نحن وتواصل معنا | أسترا");

  return (
    <PageLayout theme="about" footer="bar">
      <AboutHeader />
      <MissionAndStack />
      <TeamSection />

      <section className="mt-14 md:mt-20 grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-6 items-start">
        <ContactForm />
        <AboutSidebar />
      </section>

      <div className="h-[60px] xl:h-[90px]" />
    </PageLayout>
  );
}
