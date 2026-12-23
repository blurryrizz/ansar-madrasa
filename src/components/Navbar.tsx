import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import schoolLogo from '@/assets/school-logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: t('হোম', 'Home') },
    { id: 'features', label: t('শিক্ষা কার্যক্রম', 'Programs') },
    { id: 'teachers', label: t('শিক্ষকবৃন্দ', 'Teachers') },
    { id: 'about', label: t('আমাদের সম্পর্কে', 'About Us') },
    { id: 'gallery', label: t('গ্যালারি', 'Gallery') },
    { id: 'contact', label: t('যোগাযোগ', 'Contact') },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src={schoolLogo} alt="School Logo" className="h-12 w-12 object-contain" />
            <div className="flex flex-col">
              <span className={`font-bold text-sm ${language === 'bn' ? 'font-bangla' : 'font-english'} ${!isScrolled ? 'text-white' : ''}`}>
                {t('মাদ্রাসাতুল আনসার', 'Madrasatul Ansar')}
              </span>
              <span className={`text-xs ${!isScrolled ? 'text-white/80' : 'text-muted-foreground'}`}>
                {t('আল-আরাবিয়্যাহ', 'Al-Arabia')}
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-all duration-300 hover:text-primary hover:scale-105 ${
                  language === 'bn' ? 'font-bangla' : 'font-english'
                } ${!isScrolled ? 'text-white hover:text-white/80' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className={`gap-2 ${!isScrolled ? 'text-white hover:text-white/80' : ''}`}
            >
              <Globe className="h-4 w-4" />
              {language === 'bn' ? 'EN' : 'বাং'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className={`gap-1 ${!isScrolled ? 'text-white hover:text-white/80' : ''}`}
            >
              <Globe className="h-4 w-4" />
              {language === 'bn' ? 'EN' : 'বাং'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className={!isScrolled ? 'text-white hover:text-white/80' : ''}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-left px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors ${
                  language === 'bn' ? 'font-bangla' : 'font-english'
                } ${!isScrolled ? 'text-white' : ''}`}
              >
                {item.label}
              </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
