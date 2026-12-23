import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

const Contact = () => {
  const { language, t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: t('বার্তা পাঠানো হয়েছে!', 'Message Sent!'),
      description: t(
        'আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।',
        'We will contact you soon.'
      ),
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('ঠিকানা', 'Address'),
      content: t('ঢাকা, বাংলাদেশ', 'Dhaka, Bangladesh'),
    },
    {
      icon: Phone,
      title: t('ফোন', 'Phone'),
      content: '01916-957982',
    },
    {
      icon: Mail,
      title: t('ইমেইল', 'Email'),
      content: 'madrasatulansar2010@gmail.com',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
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
            {t('আমাদের সাথে যোগাযোগ করুন', 'Contact Us')}
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-2xl mx-auto ${
              language === 'bn' ? 'font-bangla' : 'font-english'
            }`}
          >
            {t(
              'আপনার যেকোনো প্রশ্ন বা তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন',
              'Get in touch with us for any questions or information'
            )}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-2 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="p-3 rounded-full bg-primary/10">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3
                        className={`font-semibold mb-1 ${
                          language === 'bn' ? 'font-bangla' : 'font-english'
                        }`}
                      >
                        {info.title}
                      </h3>
                      <p
                        className={`text-muted-foreground ${
                          language === 'bn' ? 'font-bangla' : 'font-english'
                        }`}
                      >
                        {info.content}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Google Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg h-[300px] border-2 border-border">
              <iframe
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=mudga%20manda&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Card className="border-2 border-border">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className={`block text-sm font-medium mb-2 ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {t('নাম', 'Name')}
                    </label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder={t('আপনার নাম লিখুন', 'Enter your name')}
                      required
                      className="border-2"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className={`block text-sm font-medium mb-2 ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {t('ইমেইল', 'Email')}
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder={t('আপনার ইমেইল লিখুন', 'Enter your email')}
                      required
                      className="border-2"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className={`block text-sm font-medium mb-2 ${
                        language === 'bn' ? 'font-bangla' : 'font-english'
                      }`}
                    >
                      {t('বার্তা', 'Message')}
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder={t('আপনার বার্তা লিখুন', 'Enter your message')}
                      required
                      rows={5}
                      className="border-2 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full gradient-primary text-white font-semibold"
                  >
                    <span className={language === 'bn' ? 'font-bangla' : 'font-english'}>
                      {t('বার্তা পাঠান', 'Send Message')}
                    </span>
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
