import { useEffect } from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Reviews from '../sections/Reviews';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';
import Navigation from '../sections/Navigation';
import { useSeo } from '../hooks/useSeo';

interface HomeProps {
  section?: string;
}

// Breadcrumb'da görünecek bölüm adı. /sss burada YOK: canonical'ı ana sayfaya
// bakıyor (kopya sayılmasın diye), kendi zinciri olmamalı.
const SECTION_BREADCRUMB_ADI: Record<string, string> = {
  hakkimda: 'Hakkımda',
  hizmetler: 'Hizmetler',
  iletisim: 'İletişim',
};

const SECTION_SEO: Record<string, { title: string; description: string; canonical: string }> = {
  hakkimda: {
    title: 'Hakkımda — Dr. İzzet Gök | Beylikdüzü Medikal Estetik Hekimi',
    description: 'Etik ve doğal yaklaşımıyla Beylikdüzü\'nde hizmet veren Dr. İzzet Gök hakkında detaylı bilgi. Felsefemiz ve uzmanlık alanlarımız.',
    canonical: 'https://www.drizzetgok.com/hakkimda',
  },
  hizmetler: {
    title: 'Hizmetler: Botoks, Dolgu, Mezoterapi',
    description: 'Beylikdüzü\'nde botoks (botox / Btx), yüz dolgu (filler), dudak dolgusu, sıvı yüz germe, full face estetik, mezoterapi, PRP ve cilt bakımı uygulamaları. Tüm medikal estetik hizmetlerin detayı.',
    canonical: 'https://www.drizzetgok.com/hizmetler',
  },
  iletisim: {
    title: 'İletişim ve Randevu | Dr. İzzet Gök Beylikdüzü',
    description: 'Dr. İzzet Gök kliniğine WhatsApp, telefon veya kliniğe gelerek ulaşabilir, ücretsiz konsültasyon randevusu alabilirsiniz. Beylikdüzü, İstanbul. Pazartesi-Cumartesi 08:30-20:00.',
    canonical: 'https://www.drizzetgok.com/iletisim',
  },
  sss: {
    title: 'Sıkça Sorulan Sorular',
    description: 'Botoks etki süresi, dolgu ağrılı mı, konsültasyon ücretli mi gibi medikal estetik hakkında sıkça sorulan soruların cevapları. Dr. İzzet Gök Beylikdüzü.',
    // /sss ayrı sayfa DEĞİL: <Home section="sss" />, yani ana sayfanın kendisi.
    // Ölçüldü 14 Aralık: /sss 168.699 karakter, / 167.027 — fark %1. Google kopya
    // sayıp dizine almıyordu ("URL is unknown to Google"). Canonical ana sayfaya
    // çevrildi ve sitemap'ten çıkarıldı; adres çalışmaya devam eder, menüden
    // SSS bölümüne gidilir, ama dizinde tek sayfa olarak ana sayfa kalır.
    canonical: 'https://www.drizzetgok.com/',
  },
};

// ANA SAYFA METASI — ölçüldü 4 Aralık 2026.
//
// Eski başlık 96, açıklaması 230 karakterdi; Google ikisini de kesiyordu.
// Kesilen yer tam da tıklatan yerdi: insan "18 yıllık deneyim" ve "ücretsiz
// konsültasyon"u hiç görmüyordu, onun yerine ilçe listesinin ilk yarısını
// görüyordu.
//
// İlçe listesi (12 ilçe) kaldırıldı. Kelime doldurma Google'da yıllardır
// işe yaramıyor, ama vitrinin tamamını yiyordu. Hizmet bölgesi zaten
// JSON-LD'deki areaServed alanında yazılı — Google oradan okur, insanın
// vitrinini işgal etmeden.
const DEFAULT_SEO = {
  title: 'Dr. İzzet Gök | Beylikdüzü Medikal Estetik Hekimi',
  description: 'Botoks, dolgu, dudak dolgusu ve mezoterapi. Doğal sonuç, kişiye özel plan. Beylikdüzü Kavaklı’da ücretsiz ön görüşme.',
  canonical: 'https://www.drizzetgok.com/',
};

function Home({ section }: HomeProps) {
  const seo = section && SECTION_SEO[section] ? SECTION_SEO[section] : DEFAULT_SEO;
  // anaSayfa: index.html'deki genel FAQPage bloğu bu bileşende geçerli — /hakkimda,
  // /hizmetler, /iletisim ayrı sayfa değil, ana sayfanın bölümleri (aynı DOM).
  useSeo({ ...seo, anaSayfa: true });

  // BÖLÜM BREADCRUMB'I — ölçüldü 22 Aralık 2026.
  // index.html'deki genel breadcrumb bir zincir değil, ÜST MENÜ listesi
  // (Ana Sayfa > Hakkımda > Hizmetler > İletişim). /iletisim'de Google'a "bu sayfa
  // Hizmetler'in altında" diyordu — yanlış. Burada her bölüm kendi iki adımlı
  // zincirini yazar; ana sayfada (section yok) genel blok olduğu gibi kalır.
  useEffect(() => {
    if (!section || !SECTION_SEO[section]) return;
    const ad = SECTION_BREADCRUMB_ADI[section];
    if (!ad) return;
    const genel = document.getElementById('genel-breadcrumb');
    const gizlendi = genel?.parentNode ? (genel.remove(), true) : false;
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'bolum-breadcrumb';
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://www.drizzetgok.com/' },
        { '@type': 'ListItem', position: 2, name: ad, item: SECTION_SEO[section].canonical },
      ],
    });
    document.head.appendChild(el);
    return () => {
      el.remove();
      if (gizlendi && genel) document.head.appendChild(genel);
    };
  }, [section]);

  // Path-based section scroll (clean URLs without #)
  useEffect(() => {
    if (!section) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const el = document.getElementById(section);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [section]);

  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Reviews />
      <FAQ />
      <Contact />
    </main>
  );
}

export default Home;
