import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

const GUNCELLEME = '4 Aralık 2026';

const Gizlilik = () => {
  useSeo({
    title: 'Gizlilik Politikası | Dr. İzzet Gök',
    description:
      'Dr. İzzet Gök muayenehanesinin kişisel veri işleme, saklama ve koruma esasları; KVKK kapsamındaki haklarınız ve başvuru yolları.',
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 px-4 py-16">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
          Gizlilik Politikası
        </h1>
        <p className="text-sm text-slate-500 mb-10">
          Son güncelleme: {GUNCELLEME}
        </p>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Veri sorumlusu
            </h2>
            <p>
              Bu politika, Dr. İzzet Gök muayenehanesi tarafından yürütülen web
              sitesi, sosyal medya hesapları ve mesajlaşma kanalları üzerinden
              işlenen kişisel verileri kapsar. Veri sorumlusu Dr. İzzet Gök'tür.
            </p>
            <p className="mt-3">
              Kavaklı Mahallesi Olimpiyat Caddesi No: 11/1A, Marmara Evleri No:4
              Sitesi Altı, 34540 Beylikdüzü / İstanbul · 0552 422 84 85
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Hangi veriler işleniyor
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>İletişim verileri:</strong> ad, telefon numarası ve
                yazdığınız mesajın içeriği — randevu talebinizi karşılamak ve
                sorunuzu yanıtlamak için.
              </li>
              <li>
                <strong>Mesajlaşma verileri:</strong> Instagram ve WhatsApp
                üzerinden gönderdiğiniz mesajlar, bu kanalların kendi altyapısı
                üzerinden muayenehaneye iletilir.
              </li>
              <li>
                <strong>Site kullanım verileri:</strong> hangi sayfaların
                görüntülendiği, cihaz ve tarayıcı bilgisi gibi, kimliğinizi
                doğrudan göstermeyen istatistiksel veriler.
              </li>
            </ul>
            <p className="mt-3">
              Sağlık durumunuza dair bilgileri mesaj yoluyla paylaşmanız
              gerekmez; bu tür değerlendirmeler muayenede yapılır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              İşleme amacı ve hukuki dayanak
            </h2>
            <p>
              Verileriniz yalnızca randevu süreçlerini yürütmek, sorularınızı
              yanıtlamak ve hizmet kalitesini ölçmek için işlenir. Dayanak,
              6698 sayılı Kişisel Verilerin Korunması Kanunu'nun ilgili
              maddeleri kapsamında açık rızanız ve sözleşmenin kurulması için
              gerekli olmasıdır. Verileriniz pazarlama amacıyla üçüncü
              kişilere satılmaz veya devredilmez.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Mesajların yanıtlanması
            </h2>
            <p>
              Instagram ve WhatsApp üzerinden gelen mesajlar, randevu ve genel
              bilgi sorularına hızlı dönüş yapabilmek için muayenehanenin
              yetkilendirdiği yazılım altyapısı aracılığıyla da karşılanabilir.
              Bu altyapı yalnızca mesajın metnini işler; tıbbi değerlendirme
              yapmaz, teşhis koymaz ve tedavi önermez. Her tıbbi karar hekimin
              kendisine aittir.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Saklama süresi
            </h2>
            <p>
              Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve
              ilgili mevzuatın öngördüğü yasal saklama süreleri kadar
              saklanır. Sürenin dolmasıyla birlikte silinir veya anonim hale
              getirilir.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Çerezler
            </h2>
            <p>
              Site, çalışması için gerekli temel çerezleri ve ziyaret
              istatistiklerini ölçmeye yarayan çerezleri kullanır. Tarayıcı
              ayarlarınızdan çerezleri sınırlayabilir veya silebilirsiniz; bu
              durumda sitenin bazı bölümleri beklendiği gibi çalışmayabilir.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Haklarınız
            </h2>
            <p>
              KVKK kapsamında; verilerinizin işlenip işlenmediğini öğrenme,
              işlenmişse bilgi talep etme, amacına uygun kullanılıp
              kullanılmadığını öğrenme, eksik veya yanlış işlenmişse
              düzeltilmesini isteme, silinmesini veya yok edilmesini isteme ve
              işlemeye itiraz etme haklarına sahipsiniz.
            </p>
            <p className="mt-3">
              Başvurularınızı <strong>0552 422 84 85</strong> numarası
              üzerinden veya muayenehane adresine yazılı olarak
              iletebilirsiniz. Talebiniz en geç otuz gün içinde
              sonuçlandırılır.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-800 mb-3">
              Değişiklikler
            </h2>
            <p>
              Bu politika gerektiğinde güncellenir. Güncel sürüm her zaman bu
              sayfada yayımlanır ve yukarıdaki tarih yenilenir.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium"
          >
            <Home className="w-5 h-5" />
            Ana sayfaya dön
          </Link>
        </div>
      </article>
    </main>
  );
};

export default Gizlilik;
