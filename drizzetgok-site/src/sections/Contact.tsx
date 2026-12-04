import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Instagram,
  Facebook,
  Mail,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Adres',
      content: 'Kavaklı Mahallesi Olimpiyat Caddesi Marmara Evleri-4 Sitesi Altı No: 11/1A, 34540 Beylikdüzü/İstanbul',
      href: 'https://maps.app.goo.gl/RfHDaLXdCgXaqbvo8'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Telefon',
      content: '+90 552 422 84 85',
      href: 'tel:+905524228485'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'WhatsApp',
      content: '+90 552 422 84 85',
      href: 'https://wa.me/905524228485'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Çalışma Saatleri',
      content: 'Pazartesi-Cumartesi: 08:30 - 20:00',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: <Instagram className="w-6 h-6" />,
      label: 'Instagram',
      href: 'https://instagram.com/dr.izzetgok',
      color: 'hover:bg-pink-500 hover:text-white'
    },
    {
      icon: <Facebook className="w-6 h-6" />,
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61577506800890',
      color: 'hover:bg-blue-600 hover:text-white'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'E-posta',
      href: 'mailto:info@drizzetgok.com',
      color: 'hover:bg-red-500 hover:text-white'
    }
  ];

  return (
    <section id="iletisim" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-base font-medium mb-4">
            İletişim
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
            Bizimle <span className="text-emerald-500">İletişime</span> Geçin
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Sorularınız için bize ulaşabilir, randevu alabilir veya kliniğimizi ziyaret edebilirsiniz.
          </p>
        </div>

        {/* Clinic Gallery */}
        <div className="mb-16 grid md:grid-cols-2 gap-6">
          <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden shadow-xl group">
            <picture>
              <source srcSet="/images/dr-fullbody.webp" type="image/webp" />
              <img
                src="/images/dr-fullbody.jpg"
                alt="Dr. İzzet Gök kliniğinde — etik ve doğal yaklaşım, 17 yıllık deneyim"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                width="800"
                height="1000"
                loading="lazy"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-base font-medium mb-1 opacity-90 uppercase tracking-wide">Uzman Hekim</p>
              <p className="text-xl font-bold">17 Yıllık Deneyim</p>
            </div>
          </div>

          <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-3xl overflow-hidden shadow-xl group">
            <picture>
              <source srcSet="/images/dr-clinic-2.webp" type="image/webp" />
              <img
                src="/images/dr-clinic-2.jpg"
                alt="Dr. İzzet Gök muayene odası — modern ve steril ortam"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                width="800"
                height="1000"
                loading="lazy"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-base font-medium mb-1 opacity-90 uppercase tracking-wide">Modern Klinik</p>
              <p className="text-xl font-bold">Steril & Profesyonel</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">İletişim Bilgileri</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-base text-slate-500 mb-1">{item.title}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-slate-800 font-medium hover:text-emerald-600 transition-colors flex items-center gap-2"
                      >
                        {item.content}
                        {item.href.startsWith('http') && <ExternalLink className="w-4 h-4" />}
                      </a>
                    ) : (
                      <p className="text-slate-800 font-medium">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4 className="text-lg font-bold text-slate-800 mb-4">Sosyal Medya</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center transition-all ${social.color}`}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Hızlı İşlemler</h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/905524228485"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-green-50 hover:bg-green-100 rounded-2xl transition-colors group"
              >
                <div className="w-14 h-14 bg-green-500 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800">WhatsApp'tan Yazın</p>
                  <p className="text-slate-600">Hızlı yanıt için WhatsApp üzerinden ulaşın</p>
                </div>
              </a>

              <a
                href="tel:+905524228485"
                className="flex items-center gap-4 p-6 bg-blue-50 hover:bg-blue-100 rounded-2xl transition-colors group"
              >
                <div className="w-14 h-14 bg-blue-500 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800">Hemen Ara</p>
                  <p className="text-slate-600">Telefon ile doğrudan iletişime geçin</p>
                </div>
              </a>

              <a
                href="https://maps.app.goo.gl/RfHDaLXdCgXaqbvo8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-red-50 hover:bg-red-100 rounded-2xl transition-colors group"
              >
                <div className="w-14 h-14 bg-red-500 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-800">Yol Tarifi Al</p>
                  <p className="text-slate-600">Kliniğimize kolayca ulaşın</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Map */}
        <div className="mt-16">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100">
            <iframe
              src="https://www.google.com/maps?q=40.986762,28.6622249&hl=tr&z=16&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dr. İzzet Gök Kliniği — Konum"
              aria-label="Klinik konumu Google Maps'te"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">İG</span>
              </div>
              <div>
                <p className="font-bold text-slate-800">Dr. İzzet Gök</p>
                <p className="text-base text-slate-500">Medikal Estetik</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/" className="text-slate-600 hover:text-emerald-600 transition-colors">Ana Sayfa</Link>
              <Link to="/hakkimda" className="text-slate-600 hover:text-emerald-600 transition-colors">Hakkımda</Link>
              <Link to="/hizmetler" className="text-slate-600 hover:text-emerald-600 transition-colors">Hizmetler</Link>
              <Link to="/iletisim" className="text-slate-600 hover:text-emerald-600 transition-colors">İletişim</Link>
              <Link to="/pages/bio" className="text-slate-600 hover:text-emerald-600 transition-colors">Linkler</Link>
              <Link to="/gizlilik" className="text-slate-600 hover:text-emerald-600 transition-colors">Gizlilik</Link>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-slate-500 text-base">© 2026 Dr. İzzet Gök</p>
              <p className="text-slate-400 text-base">Tüm hakları saklıdır.</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
