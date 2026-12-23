import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { User, Users, BookOpen, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import aboutuslogo from '@/assets/aboutuslogo.png';

const About = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    {
      icon: User,
      value: '15+',
      label: t('বছরের শ্রেষ্ঠত্ব', 'Years of Excellence'),
      color: 'gradient-primary',
    },
    {
      icon: Users,
      value: '500+',
      label: t('ভর্তিকৃত শিক্ষার্থী', 'Students Enrolled'),
      color: 'gradient-primary',
    },
    {
      icon: BookOpen,
      value: '6',
      label: t('বিভাগসমূহ', 'Departments'),
      color: 'gradient-primary',
    },
    {
      icon: Heart,
      value: '100%',
      label: t('নিবেদিত স্টাফ', 'Dedicated Staff'),
      color: 'gradient-primary',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className={`text-5xl md:text-6xl font-bold text-primary mb-4 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t('আমাদের সম্পর্কে', 'About Us')}
          </h2>
          <p
            className={`text-xl text-gray-600 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t('আগামীর নেতা গড়ছি আজ', 'Building Tomorrow\'s Leaders Today')}
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Side - Blue Gradient Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] gradient-primary">
              {/* Decorative Circles */}
              <div className="absolute top-10 left-10 w-40 h-40 bg-primary-glow/20 rounded-full blur-2xl" />
              <div className="absolute bottom-10 right-10 w-60 h-60 bg-primary-light/20 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full blur-xl" />
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="mb-6"
                >
                  <img src={aboutuslogo} alt="About Us" className="h-24 w-24" />
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className={`text-3xl md:text-4xl font-bold text-center px-8 ${
                    language === 'bn' ? 'font-bangla' : 'font-english'
                  }`}
                >
                  {t('শ্রেষ্ঠত্বের সাথে শিক্ষা', 'Education with Excellence')}
                </motion.h3>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <p
              className={`text-lg text-gray-700 leading-relaxed mb-8 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t(
                'মাদ্রাসাতুল আনসার আল-আরাবিয়্যাহ ২০১০ সালে প্রতিষ্ঠিত হয়েছিল ব্যাপক ইসলামী শিক্ষা এবং আধুনিক একাডেমিক শ্রেষ্ঠত্বের সমন্বয়ে একটি দৃষ্টিভঙ্গি নিয়ে। আমরা প্লে থেকে ক্লাস ৮ পর্যন্ত শিক্ষার্থীদের লালন করি, হিফজ, নাজেরা, কিতাব, কিন্ডারগার্টেন এবং নূরানীতে বিশেষায়িত প্রোগ্রাম প্রদান করি।',
                'Madrasatul Ansar Al-Arabia was established in 2010 with a vision to provide comprehensive Islamic education combined with modern academic excellence. We nurture students from Play to Class 8, offering specialized programs in Hifz, Najera, Kitab, Kindergarten, and Nurani.'
              )}
            </p>

            <Button
              size="lg"
              className="gradient-primary hover:opacity-90 text-white font-semibold rounded-full px-10 py-6 text-lg transition-all duration-300"
            >
              <span className={language === 'bn' ? 'font-bangla' : 'font-english'}>
                {t('আরও পড়ুন', 'Read More')}
              </span>
            </Button>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center">
                <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div
                  className={`text-gray-600 ${
                    language === 'bn' ? 'font-bangla' : 'font-english'
                  }`}
                >
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
