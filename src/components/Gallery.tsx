import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const Gallery = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
      caption: t('আমাদের প্রধান ভবন', 'Our Main Building'),
    },
    {
      url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80',
      caption: t('শ্রেণিকক্ষ', 'Classrooms'),
    },
    {
      url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
      caption: t('লাইব্রেরি', 'Library'),
    },
    {
      url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
      caption: t('কম্পিউটার ল্যাব', 'Computer Lab'),
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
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
            {t('আমাদের বিদ্যালয় এক নজরে', 'School Overview')}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'আমাদের সুবিধা এবং পরিবেশ দেখুন',
              'Explore our facilities and environment'
            )}
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main Carousel */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-glow">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={images[currentIndex].url}
                  alt={images[currentIndex].caption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p
                    className={`text-white text-2xl font-semibold ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {images[currentIndex].caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Thumbnails */}
          <div className="flex justify-center gap-4 mt-8">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                  index === currentIndex
                    ? 'ring-4 ring-primary scale-110'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
