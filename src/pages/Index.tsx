import { useState } from 'react';
import NetflixLoader from '@/components/NetflixLoader';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import CertificateSection from '@/components/CertificateSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <NetflixLoader onLoadComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <CertificateSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
};

export default Index;

<div className="flex gap-4">
  <a
    href="/resume/tharneesh_resume.pdf"
    download="Tharneesh_Raja_Resume.pdf"
    className="inline-block px-6 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/80 transition-colors font-semibold"
  >
    Download Resume
  </a>
</div>
