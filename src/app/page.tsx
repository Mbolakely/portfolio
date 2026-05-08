import HeaderPortfolio from '@/components/HeaderPortfolio';
import Hero from '@/components/Hero';
import AboutMe from '@/components/AboutMe';
import Skills from '@/components/Skills';
import ExperienceEducation from '@/components/ExperienceEducation';
import Projects from '@/components/Projects';
import CTABanner from '@/components/CTABanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <HeaderPortfolio />
      <main>
        <Hero />
        <AboutMe />
        <Skills />
        <ExperienceEducation />
        <Projects />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
