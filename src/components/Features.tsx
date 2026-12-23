import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BookOpen, GraduationCap, Heart, Sparkles, Users, Book } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

const Features = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const features = [
    {
      icon: BookOpen,
      title: t('প্লে থেকে ক্লাস ৮', 'Play to Class 8'),
      description: t(
        'আধুনিক পদ্ধতিতে প্লে থেকে অষ্টম শ্রেণি পর্যন্ত সাধারণ শিক্ষা',
        'Modern general education from Play to Class 8'
      ),
    },
    {
      icon: Book,
      title: t('হিফজ বিভাগ', 'Hifz Department'),
      description: t(
        'পবিত্র কুরআন মুখস্থকরণের জন্য বিশেষ হিফজ বিভাগ',
        'Special Hifz department for Quran memorization'
      ),
    },
    {
      icon: GraduationCap,
      title: t('নাজেরা বিভাগ', 'Najera Department'),
      description: t(
        'কুরআন সহিহভাবে তিলাওয়াত শিক্ষার জন্য নাজেরা বিভাগ',
        'Najera department for proper Quran recitation'
      ),
    },
    {
      icon: Heart,
      title: t('কিতাব বিভাগ', 'Kitab Department'),
      description: t(
        'ইসলামী কিতাব ও শাস্ত্র অধ্যয়নের জন্য কিতাব বিভাগ',
        'Kitab department for Islamic texts and sciences'
      ),
    },
    {
      icon: Sparkles,
      title: t('কিন্ডারগার্টেন', 'Kindergarten'),
      description: t(
        'ছোট শিশুদের জন্য আধুনিক কিন্ডারগার্টেন শিক্ষা',
        'Modern kindergarten education for young children'
      ),
    },
    {
      icon: Users,
      title: t('নূরানী বিভাগ', 'Noorani Department'),
      description: t(
        'কুরআন পড়া শেখার প্রাথমিক পর্যায়ের জন্য নূরানী বিভাগ',
        'Noorani department for foundational Quran reading'
      ),
    },
  ];

  return (
    <section id="features" className="py-20 gradient-subtle">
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
            {t('একাডেমিক প্রোগ্রাম', 'Academic Programs')}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'বিভিন্ন বিভাগে বিস্তৃত আমাদের শিক্ষা কার্যক্রম',
              'Our comprehensive educational programs across multiple departments'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-card group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 flex flex-col items-center text-center relative z-10">
                  <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <feature.icon className="h-12 w-12 text-white" />
                  </div>
                  <h3
                    className={`text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300 ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`text-muted-foreground leading-relaxed ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
