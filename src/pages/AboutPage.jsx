import PageLayout from '../components/layout/PageLayout.jsx';
import { AboutHero, AboutStats } from '../components/about/AboutHero.jsx';
import TeamSection from '../components/about/TeamSection.jsx';
import ContactForm from '../components/about/ContactForm.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function AboutPage() {
  useDocumentTitle('من نحن وتواصل معنا | أسترا');

  return (
    <PageLayout theme="about" footer="bar">
      <AboutHero />
      <AboutStats />
      <TeamSection />
      <ContactForm />
      <div className="h-16 md:h-24" />
    </PageLayout>
  );
}
