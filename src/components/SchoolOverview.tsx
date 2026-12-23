import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, BookOpen, Users, Award, Lightbulb } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const SchoolOverview = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: BookOpen,
      title: t('মানসম্পন্ন শিক্ষা', 'Quality Education'),
      description: t(
        'ইসলামী শিক্ষা ও আধুনিক জ্ঞানের সমন্বয়ে একটি আদর্শ শিক্ষা প্রতিষ্ঠান। আমরা প্রতিটি শিক্ষার্থীর সর্বোত্তম বিকাশের জন্য প্রতিশ্রুতিবদ্ধ।',
        'A modern Islamic educational institution blending faith and knowledge. We are committed to the best development of every student.'
      ),
      gradient: 'from-blue-500/20 to-purple-500/20',
    },
    {
      icon: Users,
      title: t('অভিজ্ঞ শিক্ষকবৃন্দ', 'Experienced Teachers'),
      description: t(
        'দক্ষ ও অভিজ্ঞ শিক্ষকদের তত্ত্বাবধানে শিক্ষার্থীদের সার্বিক বিকাশ নিশ্চিত করা হয়। প্রতিটি শিক্ষার্থীর প্রতি বিশেষ যত্ন নেওয়া হয়।',
        'Overall development of students is ensured under the supervision of skilled and experienced teachers. Special care is taken for each student.'
      ),
      gradient: 'from-green-500/20 to-teal-500/20',
    },
    {
      icon: Award,
      title: t('সাফল্যের ধারাবাহিকতা', 'Continuous Success'),
      description: t(
        'আমাদের শিক্ষার্থীরা প্রতি বছর বিভিন্ন পরীক্ষায় অসাধারণ ফলাফল অর্জন করে। আমরা তাদের সফলতার জন্য গর্বিত।',
        'Our students achieve excellent results in various examinations every year. We are proud of their success.'
      ),
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      icon: Lightbulb,
      title: t('আধুনিক সুবিধা', 'Modern Facilities'),
      description: t(
        'সিসিটিভি নিরাপত্তা, আধুনিক ক্লাসরুম, লাইব্রেরি এবং খেলার মাঠ সহ সকল আধুনিক সুবিধা রয়েছে আমাদের প্রতিষ্ঠানে।',
        'Our institution has all modern facilities including CCTV security, modern classrooms, library and playground.'
      ),
      gradient: 'from-pink-500/20 to-red-500/20',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="overview" className="py-20 bg-background relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold text-foreground mb-4 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t('প্রতিষ্ঠান পরিচিতি', 'School Overview')}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'আমাদের শিক্ষা প্রতিষ্ঠানের বিশেষত্ব ও সুবিধাসমূহ',
              'Discover our institution\'s specialties and facilities'
            )}
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Slideshow Container */}
            <div className="relative min-h-[400px] rounded-3xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    duration: 0.5
                  }}
                  className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient} backdrop-blur-sm p-12 flex flex-col items-center justify-center text-center`}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="mb-8 p-6 rounded-full bg-primary/10 backdrop-blur-md shadow-lg"
                  >
                    {(() => {
                      const Icon = slides[currentSlide].icon;
                      return <Icon className="h-16 w-16 text-primary" />;
                    })()}
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className={`text-3xl md:text-4xl font-bold text-foreground mb-6 ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {slides[currentSlide].title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className={`text-lg text-muted-foreground max-w-3xl leading-relaxed ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {slides[currentSlide].description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background shadow-lg"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background shadow-lg"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-3 mt-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentSlide
                      ? 'w-12 h-3 bg-primary'
                      : 'w-3 h-3 bg-muted hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SchoolOverview;
