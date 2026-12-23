import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SchoolOverview from '@/components/SchoolOverview';
import Features from '@/components/Features';
import WhyChoose from '@/components/WhyChoose';
import Teachers from '@/components/Teachers';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { LanguageProvider } from '@/contexts/LanguageContext';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <SchoolOverview />
        <Features />
        <WhyChoose />
        <Teachers />
        <About />
        <Gallery />
        <Contact />
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
