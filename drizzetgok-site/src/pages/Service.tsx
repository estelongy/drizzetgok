import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Syringe, Droplets, Sparkles, Zap, FlaskConical, ScanFace,
  Smile, Star, Wand2, Clock, Calendar, CheckCircle, ArrowRight,
  ChevronRight, MessageCircle, Home as HomeIcon, BookOpen, MapPin
} from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../lib/services-data';
import { GUIDES } from '../lib/guides-data';
import { useSeo } from '../hooks/useSeo';
import Navigation from '../sections/Navigation';
import NotFound from './NotFound';

const ICONS = { Syringe, Droplets, Sparkles, Zap, FlaskConical, ScanFace, Smile, Star, Wand2 };

// Hizmet slug'ı → ilgili Beylikdüzü yerel-niyet landing sayfası (varsa).
const LOCAL_LANDING: Record<string, { to: string; title: string }> = {
  'dudak-dolgusu': { to: '/beylikduzu-dudak-dolgusu', title: 'Beylikdüzü Dudak Dolgusu — konum, süreç ve randevu' },
  'botoks': { to: '/beylikduzu-botoks', title: 'Beylikdüzü Botoks — konum, süreç ve randevu' },
  'sivi-yuz-germe': { to: '/beylikduzu-sivi-yuz-germe', title: 'Beylikdüzü Sıvı Yüz Germe — konum, süreç ve randevu' },
};

// ARAMA VERİSİNDEN GELEN ÖZEL BAŞLIKLAR.
//
// Bazı sayfalar Google'da BEKLENMEDİK bir aramayla çıkıyor ve başlık o aramaya
// cevap vermediği için tıklanmıyor. Genel kalıp bunu göremez — ancak ölçüm
// gösterir. Burası o ölçümün sayfaya döndüğü yer; her satırın yanında hangi
// aramadan geldiği yazılı, böylece ileride "bu niye böyle" sorusu cevapsız kalmaz.
const ARAMA_OZEL: Record<string, { title: string; description: string; keywords?: string[] }> = {
  // "beylikdüzü dolgu" — 91 gösterim, SIFIR tık, sıra 10-12 (90 gün, 12 Ara 2026).
  // Başlık yalnız "Dolgu" diyordu: arayan hangi dolgu olduğunu anlamıyor, tıklamıyor.
  // Yüz/dudak ayrımı ve kalıcılık sorusu başlığa taşındı.
  dolgu: {
    title: 'Yüz Dolgusu Beylikdüzü: Hangi Bölge, Kaç Ay Kalır',
    description: 'Elmacık, çene, dudak ve nazolabial dolgu. Hyalüronik asit, geri dönüşümlü, 9-18 ay kalıcı. Beylikdüzü Kavaklı’da Dr. İzzet Gök ile.',
    keywords: ['yüz dolgusu beylikdüzü', 'beylikdüzü dolgu', 'elmacık dolgusu', 'çene dolgusu',
               'nazolabial dolgu', 'hyalüronik asit dolgu', 'dr izzet gök'],
  },

  // "beylikdüzü botoks" — 287 gösterim, 1 tık, sıra 10 (90 gün, 12 Ara 2026).
  // En çok görünüp en az tıklanan hizmet sayfası. Yerel landing ayrı duruyor
  // (LOCAL_LANDING), bu sayfa bilgi niyetine cevap verir: "donuk yapar mı",
  // "kaç ay gider" — ölçümde bu iki soru arama kuyruğunda tekrarlıyor.
  botoks: {
    title: 'Botoks: Kaç Ay Gider, Donuk Yapar mı?',
    description: 'Alın, kaş arası ve kaz ayağı botoksu. Kişiye özel doz, 4-6 ay etki, ifadeyi dondurmadan. 18 yıllık hekim deneyimiyle Beylikdüzü’nde.',
    keywords: ['botoks nedir', 'botoks kaç ay gider', 'botoks donuk yapar mı', 'alın botoksu',
               'kaz ayağı botoksu', 'masseter botoks', 'dr izzet gök'],
  },

  // "beylikdüzü saç mezoterapi" — 279 gösterim, SIFIR tık, sıra 12 (28 gün, 4 Ara 2026).
  // Sitenin en çok görünen ikinci araması. Sayfa saç mezoterapisini İÇERİYOR
  // (features listesinde) ama başlık/açıklama hiç saçtan söz etmiyordu: insan
  // "saç" arayıp başlıkta "Mezoterapi" görünce kendi derdiyle ilgisiz sanıyor.
  mezoterapi: {
    title: 'Saç ve Cilt Mezoterapisi Beylikdüzü',
    description: 'Saç dökülmesi, cilt yorgunluğu ve ince çizgiler için mezoterapi. Kişiye özel kokteyl, 4-6 seans. Beylikdüzü Kavaklı’da Dr. İzzet Gök ile.',
    keywords: ['saç mezoterapisi', 'beylikdüzü saç mezoterapi', 'saç dökülmesi tedavisi beylikdüzü',
               'cilt mezoterapisi', 'mezoterapi beylikdüzü', 'dr izzet gök'],
  },
};

/**
 * Meta açıklaması — 155 karakteri aşarsa kuyruk düşer.
 *
 * NEDEN (ölçüldü 4 Aralık 2026): kalıp `shortDescription + sabit kuyruk`
 * şeklindeydi. shortDescription ortalama 105, kuyruk 64 karakter; dokuz
 * hizmet sayfasının DOKUZU da 155 sınırını aşıyordu — yani sorun tek bir
 * sayfada değil, kalıbın kendisindeydi.
 *
 * shortDescription'ları kısaltmak yanlış olurdu: onlar sayfada GÖRÜNEN metin,
 * kırpmak içeriği bozar. Düşmesi gereken, yalnız arama sonucunda yer kaplayan
 * kuyruk. Sığıyorsa eklenir, sığmıyorsa eklenmez — bölge bilgisi zaten
 * JSON-LD'deki areaServed alanında yazılı.
 */
const META_SINIRI = 155;

function metaAciklama(govde: string, kuyruk: string): string {
  const tam = `${govde}${kuyruk}`;
  if (tam.length <= META_SINIRI) return tam;
  if (govde.length <= META_SINIRI) return govde;
  // Gövde tek başına bile uzunsa kelime sınırında kes — yarım kelime bırakma.
  const kirp = govde.slice(0, META_SINIRI - 1);
  const son = kirp.lastIndexOf(' ');
  return `${son > META_SINIRI * 0.6 ? kirp.slice(0, son) : kirp}…`;
}

const Service = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  // NİYET AYRIMI — kanibalizasyon düzeltmesi (ölçüldü 4 Aralık 2026).
  //
  // Eskiden hizmet sayfası başlığına da "Beylikdüzü" konuyordu. Niyet doğruydu
  // (yerel arama yüksek), ama aynı kelimeyi hedefleyen KONUM sayfaları da vardı
  // ve ikisi çarpıştı: Google "beylikdüzü botoks" için iki sayfa birden
  // gösterdi, hiçbiri yeterince güçlenemedi — /hizmetlerimiz/botoks sıra 10.9,
  // /beylikduzu-botoks sıra 8.9, ikisi toplam 129 gösterim ve SIFIR tık.
  // Aynı desen dudak dolgusunda ve (landing'i olmadan) mezoterapide.
  //
  // Ayrım artık SORUYA göre: hizmet sayfası "bu işlem nedir, bana uygun mu"
  // sorusuna, konum sayfası "Beylikdüzü'nde nereye gideyim" sorusuna cevap
  // verir. Konum kelimesi yalnızca konum sayfasında kalır.
  //
  // Landing'i OLMAYAN hizmetlerde yarış yok, orada yerel kelime hizmet
  // sayfasının hakkıdır — tek aday odur.
  const yerelLanding = Boolean(service && LOCAL_LANDING[service.slug]);
  const ozel = service ? ARAMA_OZEL[service.slug] : undefined;

  useSeo({
    title: service
      ? ozel
        ? ozel.title
      : yerelLanding
        // Yarış var: konum kelimesi konum sayfasına bırakılır, burada işlemin
        // kendisi öne çıkar. "nedir" bilgi niyetini açıkça işaretler.
        ? `${service.title}: Nedir, Kime Uygun${service.synonyms.length ? ' (' + service.synonyms[0] + ')' : ''}`
        : `${service.title} Beylikdüzü ${service.synonyms.length ? '(' + service.synonyms[0] + ')' : ''} | Dr. İzzet Gök`
      : 'Hizmet bulunamadı',
    description: service
      ? ozel
        ? ozel.description
      : metaAciklama(
          service.shortDescription,
          yerelLanding
            ? ' Süreç, kimlere uygun, ne kadar kalıcı — Dr. İzzet Gök anlatıyor.'
            : ' Beylikdüzü, Bahçeşehir ve Avcılar bölgesinde Dr. İzzet Gök ile.',
        )
      : undefined,
    canonical: service ? `https://www.drizzetgok.com/hizmetlerimiz/${service.slug}` : undefined,
    // Sayfaya özel keywords: index.html'deki genel (botoks içeren) keywords'ü ezer.
    // Google Ads reklam politikası sayfa HTML'indeki "kısıtlı ilaç terimleri"ni tarar;
    // hizmet sayfası kendi terimlerini verir (botoks hizmeti hariç, o kendi terimini korur).
    keywords: service
      ? (ozel?.keywords ? ozel.keywords
        : yerelLanding
          // Yarış varsa yerel kelimeler burada tekrarlanmaz — konum sayfasının işi.
          ? [service.title, ...service.synonyms, `${service.title.toLowerCase()} nedir`,
             `${service.title.toLowerCase()} nasıl yapılır`, 'dr izzet gök']
          : [service.title, ...service.synonyms, `${service.title.toLowerCase()} beylikdüzü`,
             'medikal estetik beylikdüzü', 'medikal estetik bahçeşehir', 'dr izzet gök',
             'estetik doktoru beylikdüzü']).join(', ')
      : undefined,
  });

  useEffect(() => {
    if (!service) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'service-jsonld';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MedicalProcedure',
      name: service.title,
      alternateName: service.synonyms,
      description: service.longDescription,
      procedureType: 'https://schema.org/NoninvasiveProcedure',
      bodyLocation: 'Yüz',
      preparation: service.process[0] || 'Konsültasyon',
      followup: service.process[service.process.length - 1] || 'Kontrol',
      url: `https://www.drizzetgok.com/hizmetlerimiz/${service.slug}`,
      image: 'https://www.drizzetgok.com/images/dr-portrait.jpg',
      provider: { '@id': 'https://www.drizzetgok.com/#clinic' },
    });
    document.head.appendChild(script);

    const breadcrumb = document.createElement('script');
    breadcrumb.type = 'application/ld+json';
    breadcrumb.id = 'service-breadcrumb';
    breadcrumb.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://www.drizzetgok.com/' },
        // /hizmetlerimiz adresi YOK — route yalniz /hizmetlerimiz/:slug.
        // Breadcrumb Google'a 404 veren bir ust sayfa gosteriyordu (olculdu 22 Aralik 2026).
        // Hizmet listesinin gercek adresi /hizmetler.
        { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: 'https://www.drizzetgok.com/hizmetler' },
        { '@type': 'ListItem', position: 3, name: service.title, item: `https://www.drizzetgok.com/hizmetlerimiz/${service.slug}` },
      ],
    });
    document.head.appendChild(breadcrumb);

    return () => {
      document.getElementById('service-jsonld')?.remove();
      document.getElementById('service-breadcrumb')?.remove();
    };
  }, [service]);

  if (!service) {
    return <NotFound />;
  }

  const Icon = ICONS[service.iconName];
  const relatedGuide = GUIDES.find((g) => g.relatedServiceSlug === service.slug);

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero — sade açık zemin; renk kimliği ikon kutusunda */}
      <section className="relative bg-gradient-to-b from-white via-slate-50 to-white pt-32 md:pt-36 pb-12 border-b border-slate-100">
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-base text-slate-400 mb-6">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-emerald-600 transition-colors">
              <HomeIcon className="w-4 h-4" /> <span>Ana Sayfa</span>
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/hizmetler" className="hover:text-emerald-600 transition-colors">Hizmetler</Link>
          </nav>
          <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
            <Icon className="w-10 h-10" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-[1.1]">{service.title}</h1>
          {service.synonyms.length > 0 && (
            <p className="text-base text-slate-500 mb-4">Diğer adları: {service.synonyms.join(' · ')}</p>
          )}
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">{service.intro}</p>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="border-b border-slate-100 bg-slate-50 py-8">
        <div className="max-w-3xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-emerald-500 flex-shrink-0" />
            <div>
              <p className="text-base text-slate-500">Süre</p>
              <p className="font-semibold text-lg text-slate-800">{service.duration}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-emerald-500 flex-shrink-0" />
            <div>
              <p className="text-base text-slate-500">Etki Süresi</p>
              <p className="font-semibold text-lg text-slate-800">{service.resultDuration}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
            <div>
              <p className="text-base text-slate-500">Hizmet Bölgeleri</p>
              <p className="font-semibold text-lg text-slate-800">Beylikdüzü, Bahçeşehir, Avcılar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mb-4">Nedir?</h2>
          <p className="text-[1.1875rem] leading-[1.8] text-slate-700 mb-6">{service.longDescription}</p>

          {relatedGuide && (
            <Link
              to={`/rehber/${relatedGuide.slug}`}
              className="group flex items-center gap-4 mb-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-5 shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.01] transition-all"
            >
              <div className="w-12 h-12 flex-shrink-0 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-white">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-bold text-white/90 mb-0.5">
                  📖 Ücretsiz Detaylı Rehber · {relatedGuide.readingMinutes} dk okuma
                </p>
                <h3 className="font-bold text-lg text-white leading-snug">{relatedGuide.title}</h3>
                <p className="text-base text-white/85 line-clamp-1">{relatedGuide.excerpt}</p>
              </div>
              <ArrowRight className="w-6 h-6 text-white flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}

          {/* Yerel-niyet iç link — ilgili hizmetin Beylikdüzü landing sayfasına */}
          {LOCAL_LANDING[service.slug] && (
            <Link
              to={LOCAL_LANDING[service.slug].to}
              className="group flex items-center gap-4 mb-12 bg-rose-50 border-2 border-rose-200 rounded-2xl p-5 hover:bg-rose-100 hover:border-rose-300 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 flex-shrink-0 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center text-white">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-rose-600 mb-0.5">Beylikdüzü’nde misiniz?</p>
                <h3 className="font-bold text-lg text-slate-900 leading-snug">{LOCAL_LANDING[service.slug].title}</h3>
                <p className="text-base text-slate-600 line-clamp-1">Kavaklı’daki kliniğimiz, hizmet bölgeleri ve sık sorulanlar</p>
              </div>
              <ArrowRight className="w-6 h-6 text-rose-500 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}

          <h2 className="font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mb-4">Hangi Bölgelere/Sorunlara Uygulanır?</h2>
          <ul className="space-y-2.5 mb-12">
            {service.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                <span className="text-lg text-slate-700">{f}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mb-4">Faydaları</h2>
          <ul className="space-y-2.5 mb-12">
            {service.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                <span className="text-lg text-slate-700">{b}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mb-4">Uygulama Süreci</h2>
          <ol className="space-y-3 mb-12">
            {service.process.map((p, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="w-9 h-9 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-lg text-slate-700 pt-1">{p}</span>
              </li>
            ))}
          </ol>

          {service.faq.length > 0 && (
            <>
              <h2 className="font-serif text-2xl md:text-[1.75rem] font-bold text-slate-900 mb-4">Sıkça Sorulan Sorular</h2>
              <div className="space-y-4 mb-12">
                {service.faq.map((f, i) => (
                  <article key={i} className="bg-slate-50 rounded-2xl p-6">
                    <h3 className="font-semibold text-lg text-slate-800 mb-2">{f.q}</h3>
                    <p className="text-base leading-relaxed text-slate-600">{f.a}</p>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* CTA */}
          <div className={`bg-gradient-to-r ${service.color} rounded-3xl p-8 md:p-12 text-center`}>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
              {service.shortTitle} için Ücretsiz Konsültasyon
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Detaylı değerlendirme ve size özel tedavi planı için WhatsApp üzerinden hemen ulaşın.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/905524228485"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-slate-800 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp ile İletişim
              </a>
              {relatedGuide && (
                <Link
                  to={`/rehber/${relatedGuide.slug}`}
                  className="inline-flex items-center gap-2 border-2 border-white/60 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/15 transition"
                >
                  <BookOpen className="w-5 h-5" />
                  Önce Rehberi Oku
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-slate-50 border-t border-slate-100" aria-labelledby="related-heading">
        <div className="max-w-5xl mx-auto px-4">
          <h2 id="related-heading" className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
            İlgili Hizmetler
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {(service.relatedSlugs
              ? service.relatedSlugs.map(sl => SERVICES.find(x => x.slug === sl)).filter((x): x is typeof SERVICES[number] => Boolean(x))
              : SERVICES.filter(s => s.slug !== service.slug).slice(0, 3)
            ).map((s) => {
              const SIcon = ICONS[s.iconName];
              return (
                <Link
                  key={s.slug}
                  to={`/hizmetlerimiz/${s.slug}`}
                  className="group bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-lg hover:border-emerald-200 transition-all"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-white mb-3`}>
                    <SIcon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-1">{s.title}</h3>
                  <p className="text-base text-slate-500 mb-2 line-clamp-2">{s.shortDescription}</p>
                  <span className="inline-flex items-center gap-1 text-base text-emerald-600 font-semibold">
                    Detaya bak <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Service;
