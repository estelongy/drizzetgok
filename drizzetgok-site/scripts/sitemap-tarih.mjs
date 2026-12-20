/**
 * SİTE HARİTASI TARİHLERİ — elle değil, sayfanın kendi içeriğinden.
 *
 * NEDEN VAR: sitemap.xml elle yazılıyordu ve <lastmod> değerleri dört ay
 * eskimişti (20 sayfa 2026-08-08'de kalmış). Google lastmod'a bakıp yeniden
 * tarayıp taramayacağına karar verir; eski tarih "burada yeni bir şey yok"
 * demektir. 4 Aralık 2026'da altı sayfanın başlığı düzeltildi ve haritada
 * bunun hiçbir izi yoktu — düzeltme Google'a haftalarca ulaşmayabilirdi.
 *
 * NEDEN GIT TARİHİ DEĞİL: ilk denemede rota → kaynak dosya eşlemesi yapıp
 * git'in son commit tarihini yazdım. Yanlış çıktı: guides-data.ts gibi
 * PAYLAŞILAN dosyalar var, biri değişince 27 sayfanın hepsi "bugün değişti"
 * göründü. Google'a her seferinde "her şey yenilendi" demek sinyali
 * değersizleştirir — bir süre sonra lastmod'a hiç bakmaz.
 *
 * NASIL ÖLÇER: derlenmiş HTML'in ANLAMLI kısmının özeti alınır (başlık,
 * açıklama, gövde metni; hash'li asset adları ve betikler dışarıda — onlar
 * her derlemede değişir ve sayfanın içeriğiyle ilgisi yoktur). Özet önceki
 * derlemedekiyle aynıysa tarih DOKUNULMAZ; farklıysa bugüne çekilir.
 * Yani tarih, sayfanın gerçekten değiştiği günü gösterir.
 *
 * Özetler .sitemap-ozet.json'da tutulur ve git'e girer — yoksa her temiz
 * derlemede her şey "değişti" sanılır.
 *
 * ÇALIŞTIRMA: prerender'dan SONRA (dist/ hazır olmalı).
 * ÜCRETSİZ: yalnız dosya okuma.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const HARITA = resolve(ROOT, 'public/sitemap.xml');
const OZETLER = resolve(ROOT, '.sitemap-ozet.json');
const DIST = resolve(ROOT, 'dist');
const SITE = 'https://www.drizzetgok.com';
const BUGUN = new Date().toISOString().slice(0, 10);

/** Rota → derlenmiş dosya. Prerender'ın yazdığı düzen. */
function distDosyasi(rota) {
  const temiz = rota.replace(/^\/|\/$/g, '');
  return temiz ? resolve(DIST, temiz, 'index.html') : resolve(DIST, 'index.html');
}

/**
 * Sayfanın ANLAMLI özeti.
 *
 * İÇERİDE: başlık, meta etiketleri (description/robots/og), görünür metin,
 * YAPISAL VERİ (JSON-LD) ve anlamlı <link> etiketleri (canonical vb.).
 * DIŞARIDA: kod ve derlemeye özgü adresler — bunlar içerik değişmeden de
 * her derlemede değişir:
 *   - <script> blokları (JSON-LD HARİÇ, aşağıya bak)
 *   - <style> blokları
 *   - hash'li asset yolları (index-CNCma_ww.js gibi)
 *
 * JSON-LD NEDEN İÇERİDE (4 Aralık 2026): ilk sürüm bütün <script> bloklarını
 * siliyordu ve yapısal veri de onların içinde. O gün doktortakvimi kaldırıldı,
 * 27 sayfanın sameAs alanından çıktı ve betik "içerik değişmemiş" dedi —
 * Google'a "bu doktorun resmi profili" diye bildirilen bir alan değişmişti,
 * ölçüm körlemesine kaçırdı. Yapısal veri Google için görünür metin kadar
 * önemlidir; artık özete giriyor.
 */
function sayfaOzeti(dosya) {
  if (!existsSync(dosya)) return null;
  const ham = readFileSync(dosya, 'utf8');

  // Yapısal veriyi ÖNCE ayır — script temizliğinde kaybolmasın.
  const jsonld = [...ham.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1].replace(/\s+/g, ' ').trim())
    .join(' ');

  // <link> etiketlerinin rel+href'i de anlamlı (canonical, dns-prefetch,
  // alternate). Asset linkleri hash taşır, onlar aşağıda elenir.
  const linkler = [...ham.matchAll(/<link[^>]*>/gi)]
    .map((m) => m[0])
    .filter((x) => !/\.(js|css|png|jpe?g|svg|webp|ico|woff2?)/i.test(x))
    .join(' ');

  // <meta> ETİKETLERİ (4 Aralık 2026, ikinci kör nokta): description ve
  // robots bir ETİKET İÇİNDE durur, görünür metinde değil. Aşağıdaki
  // `<[^>]+>` temizliği onları da siliyordu — dokuz hizmet sayfasının meta
  // açıklaması kısaldı ve betik yine "içerik değişmemiş" dedi. Arama
  // sonucunda insanın okuduğu iki satırdan biri o açıklamadır.
  const metalar = [...ham.matchAll(/<meta[^>]*>/gi)]
    .map((m) => m[0])
    .filter((x) => /name=["'](description|robots|keywords)["']|property=["']og:/i.test(x))
    .join(' ');

  let h = ham;
  h = h.replace(/<script[\s\S]*?<\/script>/gi, '');
  h = h.replace(/<style[\s\S]*?<\/style>/gi, '');
  h = h.replace(/(href|src)="[^"]*"/gi, '');   // hash'li asset adları
  h = h.replace(/<[^>]+>/g, ' ');               // etiketleri at, metni tut
  h = `${h} ${jsonld} ${linkler} ${metalar}`.replace(/\s+/g, ' ').trim();

  return createHash('sha1').update(h).digest('hex').slice(0, 16);
}

const onceki = existsSync(OZETLER) ? JSON.parse(readFileSync(OZETLER, 'utf8')) : {};
const simdiki = {};

let s = readFileSync(HARITA, 'utf8');
let blokSayisi = 0, degisen = 0, bulunamayan = 0;

s = s.replace(/[ \t]*<url>[\s\S]*?<\/url>/g, (blok) => {
  blokSayisi++;
  const m = blok.match(new RegExp(`<loc>${SITE}([^<]*)</loc>`));
  if (!m) return blok;
  const rota = m[1] || '/';

  const ozet = sayfaOzeti(distDosyasi(rota));
  if (!ozet) { bulunamayan++; return blok; }   // prerender edilmemiş sayfa: dokunma
  simdiki[rota] = ozet;

  if (onceki[rota] === ozet) return blok;       // içerik aynı: tarih durur

  degisen++;
  console.log(`[sitemap] değişti: ${rota}`);
  return blok.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${BUGUN}</lastmod>`);
});

// KAPANIŞ KONTROLÜ — haritada url var ama hiçbiri okunamadıysa betik bozuktur
// ve sessizce "güncel" demesi yanıltıcı olur. İlk sürümde tam bu oldu: desen
// CRLF satır sonlarına takıldı, sıfır blok eşleşti, betik "tarihler güncel"
// diye yalan söyledi.
const haritadakiUrl = (s.match(/<url>/g) ?? []).length;
if (haritadakiUrl > 0 && blokSayisi === 0) {
  console.error(`[sitemap] HATA: haritada ${haritadakiUrl} url var, hiçbiri okunamadı — desen bozuk.`);
  process.exit(1);
}

// İlk koşuda özet dosyası yoktur ve her sayfa "değişti" görünür. Bu doğrudur:
// o güne kadarki tarihler zaten elle yazılmış ve güvenilmezdi.
writeFileSync(OZETLER, JSON.stringify(simdiki, null, 2) + '\n', 'utf8');

if (degisen) {
  writeFileSync(HARITA, s, 'utf8');
  // dist/'e DE yaz. public/sitemap.xml derlemenin BAŞINDA dist/'e kopyalanır;
  // bu betik prerender'dan SONRA koştuğu için yalnız public/ güncellenseydi
  // o derlemenin çıktısı bir tur eski haritayı taşırdı — yani yayına giden
  // dosya hep bir derleme geriden gelirdi.
  const distHarita = resolve(DIST, 'sitemap.xml');
  if (existsSync(distHarita)) writeFileSync(distHarita, s, 'utf8');
  console.log(`[sitemap] ${degisen}/${blokSayisi} sayfanın tarihi ${BUGUN} oldu` +
    (bulunamayan ? ` (${bulunamayan} sayfa dist'te yok, dokunulmadı)` : ''));
} else {
  console.log(`[sitemap] ${blokSayisi} sayfa kontrol edildi, içerik değişmemiş`);
}
