import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const { language, t } = useLanguage();

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(1, 9, 168, 0.9), rgba(1, 9, 168, 0.7)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary-glow/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1
              className={`text-5xl md:text-7xl font-bold text-white mb-4 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t('মাদ্রাসাতুল আনসার', 'Madrasatul Ansar')}
            </h1>
            <h2
              className={`text-3xl md:text-5xl font-semibold text-white/90 mb-6 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t('আল-আরাবিয়্যাহ', 'Al-Arabia')}
            </h2>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`text-lg md:text-2xl text-white/90 mb-4 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'ইসলামী শিক্ষা ও আধুনিক জ্ঞানের সমন্বয়ে একটি আদর্শ শিক্ষা প্রতিষ্ঠান',
              'A Modern Islamic Educational Institution Blending Faith and Knowledge'
            )}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={`text-base md:text-lg text-white/80 mb-10 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t('২০১০ সাল থেকে মানসম্মত ইসলামী শিক্ষা প্রদান করছি', 'Providing Quality Islamic Education Since 2010')}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Button
              onClick={scrollToFeatures}
              size="lg"
              className="gradient-primary text-white font-semibold px-8 py-6 text-lg rounded-full shadow-glow hover:scale-105 transition-transform duration-300"
            >
              <span className={language === 'bn' ? 'font-bangla' : 'font-english'}>
                {t('আরও জানুন', 'Learn More')}
              </span>
              <ChevronDown className="ml-2 h-5 w-5 animate-bounce" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="h-8 w-8 text-white/60" />
      </motion.div>
    </section>
  );
};

export default Hero;
