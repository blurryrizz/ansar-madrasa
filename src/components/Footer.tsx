import { Facebook, MessageCircle, Mail } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3
              className={`text-2xl font-bold mb-4 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t('মাদ্রাসাতুল আনসার আল-আরাবিয়্যাহ', 'Madrasatul Ansar Al-Arabia')}
            </h3>
            <p
              className={`text-white/80 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t(
                'ইসলামী শিক্ষা ও আধুনিক জ্ঞানের সমন্বয়ে একটি আদর্শ শিক্ষা প্রতিষ্ঠান। ২০১০ সাল থেকে মানসম্মত শিক্ষা প্রদান করছি।',
                'A modern Islamic educational institution blending faith and knowledge. Providing quality education since 2010.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className={`text-xl font-bold mb-4 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t('দ্রুত লিংক', 'Quick Links')}
            </h3>
            <ul className="space-y-2">
              {[
                { id: 'home', label: t('হোম', 'Home') },
                { id: 'features', label: t('শিক্ষা কার্যক্রম', 'Programs') },
                { id: 'teachers', label: t('শিক্ষকবৃন্দ', 'Teachers') },
                { id: 'about', label: t('আমাদের সম্পর্কে', 'About') },
                { id: 'contact', label: t('যোগাযোগ', 'Contact') },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`text-white/80 hover:text-white transition-colors ${
                      language === 'bn' ? 'font-bangla' : 'font-english'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3
              className={`text-xl font-bold mb-4 ${
                language === 'bn' ? 'font-bangla' : 'font-english'
              }`}
            >
              {t('যোগাযোগ করুন', 'Get in Touch')}
            </h3>
            <div className="space-y-2 mb-4">
              <p
                className={`text-white/80 ${
                  language === 'bn' ? 'font-bangla' : 'font-english'
                }`}
              >
                {t('ফোন:', 'Phone:')} 01916-957982
              </p>
              <p
                className={`text-white/80 ${
                  language === 'bn' ? 'font-bangla' : 'font-english'
                }`}
              >
                {t('ইমেইল:', 'Email:')} madrasatulansar2010@gmail.com
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/madrasatulansaralarabiah"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/8801686547743"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="mailto:madrasatulansar2010@gmail.com"
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p
            className={`text-white/80 ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              '© 2025-26 মাদ্রাসাতুল আনসার আল-আরাবিয়্যাহ। সর্বস্বত্ব সংরক্ষিত।',
              '© 2025-26 Madrasatul Ansar Al-Arabia. All rights reserved.'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
