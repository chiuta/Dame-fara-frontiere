# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; 2026-10-27 incelemesi uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dama/draughts varyantlarının yerel oyun motorlarıyla birlikte tek bir HTML dosyasında sunulan atlası.

**Canlı uygulama:** https://chiuta.github.io/Dame-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Dame fără frontiere ("Sınırsız dama"), 64, 100 veya 144 karelik tahtalarda dama oyunları ailesinin (bölgesel, tarihî, ortogonal, fantezi) etkileşimli bir atlasıdır. Her varyantın kurallar ve kısa bilgiler içeren bir kartı vardır; oynanabilir varyantlar bilgisayara karşı yerel olarak oynanabilir. Uygulama kendisini "Șah fără frontiere" ("Sınırsız satranç") projesinin yoldaşı olarak tanıtır.

## Özellikler

- 25 varyant (uluslararası, İngiliz, Brezilya, Rus, Kanada, İtalyan, İspanyol, Portekiz, Çek, Alman, pool, olağan RO varyantı, Tayland, Türk, Frizce, Ermeni, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, anti-dama, uluslararası anti-dama, çapraz dama) ve 12 sözlük maddesi (dama taşı/şah, zorunlu alma, çoğunluk alma, uçan şah, sayısal notasyon, FMJD, terfi vb.).
- Arama, sıralama (önerilen sıra, başlık A→Z / Z→A, zorluk artan / azalan), "Yalnızca oynanabilir" ve "Yeni başlayanlar" filtreleri, "Günün varyantı" (tarihe göre belirlenimci olarak seçilir), "Şaşırt beni".
- Yerel oyun "Yerelde oyna · yapay zekâya karşı": rengi (Beyaz / Siyah) ve seviyeyi (Kolay / Orta / İleri) seçersiniz; "Yeni oyun", "Geri al", "İpucu" ve "Rahat mod" (zorunlu olmayan alma) düğmeleri vardır.
- Yapay zekâya karşı **yerel istatistikler**: galibiyet / beraberlik / mağlubiyet, varyant ve seviye (Kolay/Orta/İleri) bazında ayrı ayrı, tahtanın altında gösterilir. Yalnızca bu cihazdaki `localStorage` içinde saklanır (try/catch ile; uygulama onsuz da çalışır). İki kişilik, çevrimiçi, turnuva oyunları ve alıştırmalar sayılmaz.
- **Yapay zekâ seviyeleri gerçektir (simülasyonla doğrulanmıştır)**: `tools/niveluri-sim.mjs`, her eşleşme için 50 yapay zekâ–yapay zekâ oyunu oynatır (İngiliz/Rus/Brezilya, renkler dönüşümlü): Orta, Kolay'ı 50–0 yener (z=7,07), İleri, Kolay'ı 1 beraberlikle 49–0 yener (z=7). Bu yalnızca o 3 varyantla ilgilidir, tüm varyantlar için bir garanti değildir.
- Oyun penceresinde "⧉ Oyunu kopyala" ve "⤓ .txt olarak kaydet": bir başlık (varyant, tahta, seviye, sonuç) ve koordinat notasyonunda hamleler (resmî PDN değil); yerel olarak üretilir.
- Yerel motorlar: genel parametreli, kule tabanlı (Bashni, Lasca), aritmetik puanlı (Damath) ve bir satranç×dama melezi (Cheskers); alfa-beta aramasıyla. Uygulama, yaklaşık olarak gerçeklenen varyantlar için ⚠ ile uyarır.
- Listenin CSV dışa aktarımı ve BibTeX atfı.
- Açık/koyu tema, "okunaklı" metin boyutu.

## Yeni özellikler (1.1.0) — "Oyun masası"

"🎲 İki kişilik oyun · analiz · günlük" düğmesinden (oyun penceresinde) veya "🎲 Oyun masası" düğmesinden (ana sayfada), beş sekmeli bir iletişim kutusunda açılırlar:

- **FFF.p2p ile iki kişilik oyun** — iki kişi, tarayıcılar arasında doğrudan WebRTC, **sunucu yok**: iki kodu elle değiş tokuş edersiniz (kopyala/yapıştır veya QR kodu), ardından oyun "lockstep" (adım adım eşgüdümlü) biçimde işler: ev sahibi (Beyaz) her hamleyi doğrular ve numaralandırır, konuk (Siyah) onu yalnızca ev sahibinin yankısından sonra uygular; herhangi bir ayrışmada tam durum yeniden gönderilir. Oynanabilir dama varyantları için çalışır (varyantı ev sahibinde seçersiniz). Beraberlik / yeni oyun (teklif + kabul/ret), terk ve bağlantı kesme içeren bir "Çevrimiçi oyun" çubuğu vardır; bağlantı kesildiğinde mevcut konumdan tek başınıza devam edebilirsiniz. **Sınırlar:** simetrik NAT'lar (mobil/kurumsal ağlar) STUN/TURN olmadan aşılamaz; bir STUN sunucusu girilebilir (isteğe bağlı, varsayılan olarak boş) — o zaman genel IP adresi o sunucuya ulaşır; rakipler birbirinin IP adresini görür; kesintiye uğrayan bir oyun sayfa yenilendikten sonra devam etmez; sohbet yoktur.
- **Yerel çözümleyici** — "Konumu analiz et" ("taş" cinsinden değerlendirme, en iyi hamle ve hamle sıralaması, ≈ 0,7 sn zaman sınırlı alfa-beta araması, dolayısıyla derinlik cihaza bağlıdır) ve "Oyunu analiz et" (her konumu değerlendirir, hataları işaretler). Damath ve Cheskers için değerlendirme yalnızca maddîdir (arayüzde belirtilmiştir). Profesyonel bir motorun yerini tutmaz; çevrimiçi oyunda devre dışıdır.
- **Günlük meydan okuma** — **tarihten belirlenimci olarak** üretilen bir "en iyi hamleyi bul" problemi (aynı gün herkes için aynı, ağ olmadan; sabit derinlikli arama, zamana dayalı değil); yanlış hamle için bir açıklama (değerlendirme farkı) ve çözülen günlerin bir serisi (yerel).
- **"❓ Neden hamle yapamıyorum?"** — bir taşa veya izin verilmeyen bir kareye dokunursunuz ve uygulama nedenini söyler (sıra sizde değil, taş rakibin, zorunlu alma var, taşın hamlesi yok, hamle çoklu almayı sürdürüyor vb.); düğme ve `W` tuşu.
- **Klavyeyle oyun ve sesli duyurular** — tahtada oklar/Enter ile seçim ve hamleler, `L` (son hamle), `S` (durum), `M` (hamle yapabilen taşlar), `W` (neden hamle yapamıyorum) tuşları; `aria-live` bölgesinde ve isteğe bağlı olarak sesle (Web Speech, tarayıcıda sayfanın dilinde bir ses varsa; yoksa bunun mevcut olmadığını açıkça söyler) duyurular.
- **Yerel Elo turnuvası** — Ben, kolay/orta/ileri yapay zekâ ve aynı tahta başındaki diğer kişiler, herkes herkesle (isteğe bağlı olarak iç saha–deplasman); maçlar tahtada oynanır veya sabit derinlikte yapay zekâ–yapay zekâ olarak simüle edilir; sıralama ve Elo sonuçlardan yeniden hesaplanır; JSON/CSV dışa ve içe aktarma. Elo ölçeği turnuvaya **özgüdür**, FIDE/FMJD ile karşılaştırılamaz.

Testler: `node tests/fff-r8.test.mjs` (Playwright, ağ engelli, P2P için 2 sayfa, axe).

## Kullanım kılavuzu

1. Sayfayı açın ve kartlara göz atın; "Yalnızca oynanabilir" veya "Yeni başlayanlar" ile filtreleyin ya da `/` ile arayın.
2. Bir kartı açın (özet, "Temel kurallar", "Kısa bilgiler", "İlgili").
3. Varyantın bir motoru varsa "▶ Yerelde oyna · yapay zekâya karşı" düğmesine basın, rengi ve seviyeyi seçin.
4. Tahtada bir taşa, ardından vurgulanan bir kareye basın. Çoklu almalarda karelere basmaya devam edin; dizi tamamlandığında uygulanır.
5. "↶ Geri al", "💡 İpucu" veya "↺ Yeni oyun" kullanın; "Rahat mod" almayı zorunlu olmaktan çıkarır.
6. Kısayollar: `/` aramaya odaklanır, `R` rastgele varyant, `B` yeni başlayanlar filtresi, `T` temayı değiştirir, `A` metin boyutu, `Esc` pencereyi kapatır.
7. "⤓ CSV dışa aktar" listeyi indirir; "⤓ Alıntıla (BibTeX)" atıfı sunar.
8. "Bu atlas hakkında →" temayı, motorları ve sınırları açıklar (didaktik motorlar, profesyonel analiz için değil).

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, `dff_` önekli (tema, okunaklı mod, keşfedilen varyantlar, dahili bir işaretçi) ve `dff_r8_` önekli (duyuru/ses tercihleri, turnuva, günlük seri, günlük problemin önbelleği) anahtarlarla; FFF kiti, sürüm numarasından yedekleme (dışa aktarma/içe aktarma/silme) ve "Şeffaflık" penceresi ekler.
- **Ağ:** kodda `fetch`, CDN veya harici kaynak yoktur (bildirilen çıkış: 0); tek iletişim, isteğe bağlı iki kişilik oyundur: iki oyuncu arasında doğrudan WebRTC ile, elle sinyalleşmeyle (değiş tokuş ettiğiniz kodlar) ve yalnızca bir tane girerseniz bir STUN sunucusuyla; uygulama "0 harici kaynak", hesapsız ve izlemesiz olduğunu belirtir. Buy Me a Coffee, creativecommons.org veya alexio.tf bağlantıları yalnızca tıklandığında açılan düz köprülerdir.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerektirmez.

## Lisans

MIT Lisansı — bkz. `LICENSE` dosyası. `index.html` içindeki üst bilgi ve arayüzdeki metin aynı lisansı belirtir (arayüzdeki önceki "CC-BY-SA 4.0" ifadesi, çelişkiyi gidermek için 2026-10-11 tarihli denetim sırasında kaldırılmıştır).

## Geçmiş / Değişiklik günlüğü

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama gaspına (clickjacking) karşı koruma
- 1.2.3 — 2026-10-22: mobil ve erişilebilirlik cilası: metin en az 12 px ve dokunma hedefleri en az 24 px. her denetimde görünür klavye odağı.
- 1.1.0 — 2026-10-14 (tur 8, C1a): Oyun masası — iki kişilik P2P oyun, yerel çözümleyici, günlük meydan okuma, "neden hamle yapamıyorum?", klavye + sesli duyurular, yerel Elo turnuvası; `app.json` ile FFF kiti (core, label, bundle, qr, p2p, tts); CSP: yeniden hesaplanmış karmalarla `script-src` (+ kit için her zamanki gibi `blob:`); `tests/fff-r8.test.mjs` testleri.
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Tur 7: koyu temadaki tahta artık belirgin biçimde ayrışan karelere (karşıtlık ≈ 3:1) ve açık renkli çerçeveli siyah taşlara sahip; Damath'ta taşlar üzerindeki işleçler (+ − × ÷) ve değerler ile Cheskers'taki taş harfleri ~4,5 px ile yazılmıştı ve artık tahta boyutuyla ölçekleniyor (≈ 13–22 px); pencerelerdeki başlıklar (Temel kurallar, Kısa bilgiler, Kısayollar vb.) `h3` (doğru hiyerarşi, axe `heading-order`); "Yapay zekâya karşı oyna" düğmesi ve "Beyaz/Siyah" seçici açık temada karşıtlığa uyar; kayıtlı bir seçim olmadığında varsayılan tema `prefers-color-scheme` değerini izler.
- Geçerli oyunun dışa aktarımı eklendi (kopyala / .txt); CSP: SHA-256 karmasıyla `script-src` (5 betik), `'unsafe-inline'` olmadan. Doğrulandı: "englez" araması 6 kartı görünür bırakır (sayaç "37 kayıttan 6" gösterir; gizli raflardaki kartlar DOM'da kalır ama görüntülenmez).
- Arama diyakritikleri yok sayar, birden çok sözcüğü kabul eder (hepsi bulunmalıdır), başlık eşleşmelerini öne alarak sıralar ve arama etkinken "Günün varyantı / Temel / Egzotik" raflarını gizler; sayaç "37 kayıttan N" gösterir.
- Arama ve filtre çubuğu bir `role="search"` işaret noktasıdır, destek parçacığı ise `complementary`'dir; axe-core: 1280 ve 360 px'te 0 ihlal.
- Oyun analizi: 1.1.0'dan beri basit bir yerel çözümleyici vardır ("Yeni özellikler" bölümüne bakın); didaktik kalır, profesyonel analiz için değildir.

## Ticari markalar

Oyun adları, sahiplerinin ticari adlarıdır ve betimleyici olarak kullanılmıştır; proje onlarla ilişkili değildir.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile kontrol edildi (WCAG 2.1 AA, her iki tema); kodda doğrulandı: `fetch`/CDN yok. Düzeltilenler: kart başlıklarının rengi (açık temalı sistemlerde sayfa rengini miras almıyordu), açık temada etkin düğmedeki karşıtlık, odaklanılabilir dekoratif bir onay kutusu.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulamada Atlantykron, Editura Tornada ve Centrul StrING anılır.
