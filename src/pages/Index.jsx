import Navbar from '@/components/Navbar.jsx';
import HeroSection from '@/components/HeroSection.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import SkillsSection from '@/components/SkillsSection.jsx';
import ProjectsSection from '@/components/ProjectsSection.jsx';
import EducationSection from '@/components/EducationSection.jsx';
import ExperienceSection from '@/components/ExperienceSection.jsx';
import ContactSection from '@/components/ContactSection.jsx';
import Footer from '@/components/Footer.jsx';

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
