import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';
import Home from './pages/Home';
import Bio from './pages/Bio';
import Service from './pages/Service';
import Guide from './pages/Guide';
import GuideList from './pages/GuideList';
import BeylikduzuDudakDolgusu from './pages/BeylikduzuDudakDolgusu';
import BeylikduzuBotoks from './pages/BeylikduzuBotoks';
import BeylikduzuSiviYuzGerme from './pages/BeylikduzuSiviYuzGerme';
import Gizlilik from './pages/Gizlilik';
import NotFound from './pages/NotFound';

// gtag global (Google Ads gtag.js index.html'de yüklenir).
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Anasayfa bölüm route'ları kendi scroll'unu (scrollIntoView) Home içinde yönetir.
const SECTION_PATHS = new Set(['/anasayfa', '/hakkimda', '/hizmetler', '/sss', '/iletisim']);

// Her route değişiminde sayfayı en üste al (Service/Guide/GuideList vb. için).
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (SECTION_PATHS.has(pathname)) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

// İLETİŞİM TIKLAMALARI — Google Ads dönüşümü + GA4 olayı.
//
// Tek global dinleyici 25'ten fazla butonu kapsar; yeni bir WhatsApp/telefon
// linki eklendiğinde kendiliğinden sayılır. Capture aşamasında yakalanır,
// böylece yeni sekme açılmadan önce çalışır.
//
// NEDEN GA4 DE EKLENDİ (4 Aralık 2026): GA4 bağlandığında gelen tek olay
// page_view'dı. Yani site "kaç kişi geldi"yi biliyor, "kaç kişi iletişime
// geçti"yi bilmiyordu. Reklam parasının karşılığı tam olarak o ikinci sayıdır:
// hangi sayfanın hasta getirdiğini onsuz ölçmek imkânsız. Başlık düzeltmesi
// tıklamayı artırır, ama tıklama hastaya dönüşüyor mu — ancak burası söyler.
//
// Ads dönüşümü yalnız WhatsApp'ta kalıyor: kampanya o eylem üzerine kurulu ve
// dönüşüm tanımını genişletmek reklam optimizasyonunu bozar. Telefon ve konum
// GA4'te ayrı olay olarak durur, oradan okunur.
//
// Doktortakvimi 4 Aralık 2026'da kaldırıldı (kurucu kararı) — hem bu listeden
// hem Bio sayfasından. Randevu artık WhatsApp ve telefon üzerinden gider.
const ILETISIM_KANALLARI: { sec: string; olay: string }[] = [
  { sec: 'a[href*="wa.me/"]', olay: 'whatsapp_tikla' },
  { sec: 'a[href^="tel:"]', olay: 'telefon_tikla' },
  { sec: 'a[href*="maps.app.goo.gl"], a[href*="google.com/maps"]', olay: 'konum_tikla' },
];

function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest) return;

      for (const { sec, olay } of ILETISIM_KANALLARI) {
        const link = target.closest(sec) as HTMLAnchorElement | null;
        if (!link) continue;

        if (typeof window.gtag === 'function') {
          // GA4: hangi sayfadan tıklandığı da gider — "hangi sayfa hasta
          // getiriyor" sorusunun cevabı bu alanda.
          window.gtag('event', olay, {
            sayfa: window.location.pathname,
            baglanti_metni: (link.textContent || '').trim().slice(0, 60),
          });
          // Google Ads dönüşümü: yalnız WhatsApp (kampanya bunun üzerine kurulu).
          if (olay === 'whatsapp_tikla') {
            window.gtag('event', 'conversion', { send_to: 'AW-18433594915/AOtYCJGmzvAcEKOs6dVE' });
          }
        }
        return; // bir tıklama tek kanala sayılır
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <ConversionTracker />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/anasayfa" element={<Home section="anasayfa" />} />
        <Route path="/hakkimda" element={<Home section="hakkimda" />} />
        <Route path="/hizmetler" element={<Home section="hizmetler" />} />
        <Route path="/sss" element={<Home section="sss" />} />
        <Route path="/iletisim" element={<Home section="iletisim" />} />
        <Route path="/pages/bio" element={<Bio />} />
        <Route path="/hizmetlerimiz/:slug" element={<Service />} />
        <Route path="/rehber" element={<GuideList />} />
        <Route path="/rehber/:slug" element={<Guide />} />
        <Route path="/beylikduzu-dudak-dolgusu" element={<BeylikduzuDudakDolgusu />} />
        <Route path="/beylikduzu-botoks" element={<BeylikduzuBotoks />} />
        <Route path="/beylikduzu-sivi-yuz-germe" element={<BeylikduzuSiviYuzGerme />} />
        <Route path="/gizlilik" element={<Gizlilik />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
    </Router>
  );
}

export default App;
