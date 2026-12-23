import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import hifzTeacher from '@/assets/hifz_teacher.jpg';
import rahatulTeacher from '@/assets/rahatul_teacher.jpg';
import zahirTeacher from '@/assets/zahir_teacher.jpg';
import sakhawatTeacher from '@/assets/sakhawat_teacher.jpg';
import placeholderTeacher from '@/assets/placeholder_teacher.jpeg';

const Teachers = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const teachers = [
    {
      name: t('মাওলানা নজরুল ইসলাম আজহারী', 'Mawlana Nazrul Islam Azhari'),
      subject: t('প্রশাসক, প্রধান শিক্ষক', 'Administrator, Headmaster'),
      bio: t(
        'আমাদের প্রতিষ্ঠানের প্রশাসক ও প্রধান শিক্ষক। দীর্ঘ অভিজ্ঞতাসম্পন্ন।',
        'Administrator and Headmaster of our institution with extensive experience.'
      ),
      image: placeholderTeacher,
    },
    {
      name: t('মোঃ রাহাতুল ইসলাম', 'MD. Rahatul Islam'),
      subject: t('সিনিয়র ইংরেজি শিক্ষক', 'Senior English Teacher'),
      bio: t(
        'অভিজ্ঞ ইংরেজি শিক্ষক। ছাত্রদের ইংরেজি ভাষা দক্ষতা উন্নয়নে বিশেষজ্ঞ।',
        'Experienced English teacher. Expert in developing students\' English language skills.'
      ),
      image: rahatulTeacher,
    },
    {
      name: t('মোঃ আমিনুল ইসলাম', 'MD. Aminul Islam'),
      subject: t('সিনিয়র গণিত শিক্ষক', 'Senior Math Teacher'),
      bio: t(
        'অভিজ্ঞ গণিত শিক্ষক। শিক্ষার্থীদের গণিতে দক্ষতা বৃদ্ধিতে নিবেদিত।',
        'Experienced Math teacher. Dedicated to improving students\' mathematical skills.'
      ),
      image: placeholderTeacher,
    },
    {
      name: t('মুহাম্মাদ সিরাজুল ইসলাম', 'Muhammad Sirajul Islam'),
      subject: t('হিফজ শিক্ষক', 'Hifz Teacher'),
      bio: t(
        'অভিজ্ঞ ইংরেজি শিক্ষক। ছাত্রদের ইংরেজি ভাষা দক্ষতা উন্নয়নে বিশেষজ্ঞ।',
        'Experienced English teacher. Expert in developing students\' English language skills.'
      ),
      image: hifzTeacher,
    },
    {
      name: t('জাহিরুল ইসলাম জাহির', 'Zahirul Islam Zahir'),
      subject: t('সহকারী পরিচালক ও শিক্ষক', 'Assistant Director & Teacher'),
      bio: t(
        'মাদ্রাসাতুল আনসার আল-আরাবিয়্যাহ এর সহকারী পরিচালক এবং অভিজ্ঞ শিক্ষক।',
        'Assistant Director at Madrasatul Ansar Al-Arabiah and experienced teacher.'
      ),
      image: zahirTeacher,
    },
    {
      name: t('সাকাওয়াত হোসেন', 'Sakawat Hossain'),
      subject: t('শিক্ষক', 'Teacher'),
      bio: t(
        'শিক্ষাদানে নিবেদিত এবং শিক্ষার্থীদের সর্বাঙ্গীণ উন্নয়নে প্রতিশ্রুতিবদ্ধ।',
        'Dedicated to teaching and committed to students\' holistic development.'
      ),
      image: sakhawatTeacher,
    },
  ];

  return (
    <section id="teachers" className="py-20 bg-background">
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
            {t('আমাদের শিক্ষকবৃন্দ', 'Our Teachers')}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'অভিজ্ঞ ও দক্ষ শিক্ষকদের মাধ্যমে মানসম্মত শিক্ষা',
              'Quality education through experienced and skilled teachers'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group hover:shadow-glow transition-all duration-300 overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3
                      className={`text-xl font-semibold mb-2 ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {teacher.name}
                    </h3>
                    <p
                      className={`text-primary font-medium mb-3 ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {teacher.subject}
                    </p>
                    <p
                      className={`text-muted-foreground text-sm ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {teacher.bio}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teachers;
