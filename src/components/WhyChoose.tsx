import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  GraduationCap, 
  ClipboardCheck, 
  Trophy, 
  BookOpen, 
  FileText, 
  Camera, 
  ShirtIcon, 
  Users, 
  UserPlus, 
  Monitor 
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

const WhyChoose = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const features = [
    {
      icon: GraduationCap,
      title: t(
        'ইসলামী শরীয়াহ অনুসারী জীবন যাপনের প্রশিক্ষণ ও অনুশীলন',
        'Training and practice of living life according to Islamic Shariah principles'
      ),
    },
    {
      icon: ClipboardCheck,
      title: t('মাসিক পরীক্ষার ব্যবস্থা', 'Monthly examination system for consistent progress'),
    },
    {
      icon: Trophy,
      title: t('বার্ষিক পরীক্ষার ধারা অব্যাহত সাফল্য', 'Proven success in annual examinations'),
    },
    {
      icon: BookOpen,
      title: t(
        'কুরআনের শিক্ষার পাশাপাশি নাজেরা, নূরানী ও হিফজের ব্যবস্থা',
        'Separate sections for Nazera, Noorani, and Hifz alongside general education'
      ),
    },
    {
      icon: FileText,
      title: t(
        'প্রতিটি সেশনের পূর্বে মোট ছয়টি সি.টি. পরীক্ষা',
        'Six class tests (C.T.) conducted before every final exam'
      ),
    },
    {
      icon: Camera,
      title: t(
        'ক্লাসরুম সহ সম্পূর্ণ মাদ্রাসা সিসিটিভি দ্বারা নিয়ন্ত্রিত',
        'Entire campus and classrooms monitored by CCTV'
      ),
    },
    {
      icon: ShirtIcon,
      title: t(
        'ছাত্রছাত্রীদের জন্য নির্ধারিত পোশাকের ব্যবস্থা',
        'Prescribed uniform system for all students'
      ),
    },
    {
      icon: Users,
      title: t('অভিজ্ঞ ও প্রশিক্ষিত শিক্ষক মণ্ডলী', 'Experienced and well-trained teachers'),
    },
    {
      icon: UserPlus,
      title: t('দুর্বল ছাত্রদের জন্য বিশেষ কোচিং', 'Special coaching facilities for weaker students'),
    },
    {
      icon: Monitor,
      title: t('আধুনিক প্রযুক্তিনির্ভর শিক্ষাব্যবস্থা', 'Technology-integrated modern education system'),
    },
  ];

  return (
    <section id="why-choose" className="py-20 gradient-subtle relative overflow-hidden">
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
            {t(
              'কেন বেছে নেবেন মাদ্রাসাতুল আনসার আল-আরাবিয়্যাহ',
              'Why Choose Madrasatul Ansar Al-Arabia'
            )}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-3xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'আমাদের শিক্ষা প্রতিষ্ঠানের বিশেষ সুবিধাসমূহ',
              'Our institution\'s unique features and advantages'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
            >
              <Card className="h-full border-2 hover:border-primary/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-3 bg-card group shadow-glow">
                <CardContent className="p-6 flex flex-col items-start">
                  <div className="mb-4 p-4 rounded-2xl gradient-primary shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <p
                    className={`text-foreground leading-relaxed ${
                      language === 'bn' ? 'font-bangla text-base' : 'font-english text-sm'
                    }`}
                  >
                    {feature.title}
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

export default WhyChoose;
