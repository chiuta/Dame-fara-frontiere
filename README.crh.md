# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit; 2026-10-27 teşkerüvi tatbiq etildi (CHANGELOG.md’ğa baqıñız); birleşken yerli çoq oyunjılı rejim **planlaştırılğan**, amma daa tatbiq etilmegen · **Oflayn:** tam (şebeke talapları yoq)

İnterfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dama/draughts variantlarınıñ yerli oyun motorları ile atlası — bir HTML-dosyada.

**Canlı ilâve:** https://chiuta.github.io/Dame-fara-frontiere/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Dame fără frontiere ("Serhatsız dama") — 64, 100 yaki 144 kârelik tahtalarda dama oyunları ailesiniñ (mıntaqa, tarihiy, ortogonal, hayalî) interaktiv atlasıdır. Er variantnıñ qaideler ve qısqa malümatlar ile kartı bar, oynalma mümkün variantlar ise kompyuterge qarşı yerli oynalıp ola. İlâve özüni "Șah fără frontiere" ("Serhatsız şahmat") layihasınıñ yoldaşı dep ilân eter.

## İmkânlar

- 25 variant (halqara, ingliz, brazil, rus, kanada, italyan, ispan, portugal, çeh, alman, pool, adetiy RO varianti, tay, türk, fris, ermeni, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, anti-dama, halqara anti-dama, diagonal dama) ve 12 luğat maddesi (şah/dama, mecburiy alma, çoqlıq alması, uçqan şah, sayı notasiyası, FMJD, terfi ve ilâhre).
- Qıdırma, tizmek (tevsiye etilgen sıra, ad A→Z / Z→A, zorluq artqan / azalğan), "Faqat oynalıp olğan" ve "Yañı başlağanlar" süzgüçleri, "Künüñ varianti" (tarihke köre belgilengen şekilde saylanır), "Meni şaşırt".
- Yerli oyun "Yerde oyna · AI'ge qarşı": reñni (Aq / Qara) ve seviyeni (Kolay / Orta / İlerlegen) saylaysıñız; "Yañı oyun", "Keri al", "İpucu" ve "Rahat rejim" (mecburiy olmağan alma) tüğmeleri bar.
- AI'ge qarşı **yerli statistika**: ğalebeler / beraberlikler / yeñilgiler, er variant ve er seviye (Kolay/Orta/İlerlegen) içün ayrı, tahta astında kösterilir. Faqat bu cihazdaki `localStorage` içinde saqlanır (try/catch ile; ilâve onsız da işler). Eki kişilik, onlayn, turnir oyunları ve talimler sayılmay.
- **AI seviyeleri aqiqiy (simulâsiya ile tekşerilgen)**: `tools/niveluri-sim.mjs` er jüft içün 50 AI-AI oyunını oynata (ingliz/rus/brazil, reñler deñiştirilerek): Orta Kolay’nı 50–0 yeñer (z=7,07), İlerlegen Kolay’nı 1 beraberlik ile 49–0 yeñer (z=7). Bu faqat şu 3 variantqa ait, barlıq variantlar içün kefalet degil.
- Oyun penceresinde "⧉ Oyunnı kopiyala" ve "⤓ .txt olaraq saqla": bir serlev (variant, tahta, seviye, netice) ve koordinat notasiyasında oyunlar (resmiy PDN degil); yerli olaraq yaratıla.
- Yerli motorlar: umumiy parametrli, qule esaslı (Bashni, Lasca), aritmetik ballı (Damath) ve şahmat×dama melezi (Cheskers); alfa-beta qıdırması ile. İlâve yaqınlaştırılğan şekilde tatbiq etilgen variantlar içün ⚠ ile haberdar eter.
- Tizmeniñ CSV ihracı ve BibTeX atfı.
- Açıq/qaranğı tema, "oqulışlı" metin ölçüsi.

## Yañı imkânlar (1.1.0) — "Oyun stolu"

"🎲 Eki kişilik oyun · tahlil · künlük" tüğmesinden (oyun penceresinde) yaki "🎲 Oyun stolu" tüğmesinden (baş sayfada) beş sekmeli diyalogda açılalar:

- **FFF.p2p ile eki kişilik oyun** — eki kişi, brauzerler arasında doğrudan WebRTC, **serversiz**: eki kodnı qolnen almaştırasıñız (kopiyala/yapıştır yaki QR-kod), soñra oyun "lockstep" tarzında kete: ev saibi (Aq) er oyunnı tasdıqlay ve nomeralay, misafir (Qara) onı faqat ev saibiniñ aks-sadasından soñ tatbiq eter; er añlaşılmazlıqta tam vaziyet yañıdan yollanır. Oynalıp olğan dama variantları içün işler (variantnı ev saibinde saylaysıñız). Beraberlik / yañı oyun (teklif + qabul/ret), teslim olma ve ayrılma ile "Onlayn oyun" çubuğı bar; ayrılğanda cari vaziyetten yalñız devam etip olasıñız. **Çeklemeler:** simmetrik NAT’lar (mobil/korporativ şebekeler) STUN/TURN olmadan keçilip olmay; STUN serveri kirsetilip ola (ihtiyariy, qaldırılğan boş) — o vaqıt umumiy IP-adres o servergeçe yetişir; raqipler bir-biriniñ IP-adresini kören; üzülgen oyun sayfa yañıdan yüklengennen soñ devam etmey; sohbet yoq.
- **Yerli tahlilci** — "Vaziyetni tahlil et" ("taş" olaraq baalama, eñ yahşı oyun ve oyunlar sırası, ≈ 0,7 san. vaqıt çeklemeli alfa-beta qıdırması, onıñ içün çuqurlıq cihazğa bağlı) ve "Oyunnı tahlil et" (er vaziyetni baalay, hataları işaretley). Damath ve Cheskers içün baalama faqat maddiydir (interfeyste köstergen). Peşekâr motornıñ yerini tutmay; onlayn oyunda ğayrıfaal.
- **Künlük meydan oqıma** — **tarihten belgilengen şekilde** yaratılğan "eñ yahşı oyunnı tap" meselesi (bir künde er kes içün aynı, şebekesiz; sabit çuqurlıqlı qıdırma, vaqıtqa esaslı degil); yañlış oyun içün izahat (baalama farqı) ve çözülgen künler seriyası (yerli).
- **"❓ Neden yürip olmayım?"** — taşqa yaki izin berilmegen kâreğe tiyersiñiz ve ilâve sebebini ayta (sıra sizde degil, taş raqipniki, mecburiy alma bar, taşnıñ oyunı yoq, oyun çoqlu almanı devam ettire ve ilâhre); tüğme ve `W` tuşı.
- **Klaviatura ile oyun ve sesli haberler** — tahtada oqlar/Enter ile saylav ve oyunlar, `L` (soñki oyun), `S` (vaziyet), `M` (yürip olğan taşlar), `W` (neden yürip olmayım) tuşları; `aria-live` mıntaqasında ve ihtiyariy olaraq ses ile (Web Speech, brauzerde sayfa tilinde ses olsa; aksi alda onıñ mevcut olmağanını açıq aytır) haberler.
- **Yerli Elo turniri** — Men, kolay/orta/ilerlegen AI ve bir tahta yanındaki diger insanlar, er kes er kes ile (ihtiyariy olaraq ev–qonaq); oyunlar tahtada oynalır yaki sabit çuqurlıqta AI–AI olaraq simulâsiya etile; cedvel ve Elo neticelerden yañıdan esaplanır; JSON/CSV ihracı ve idhalı. Elo şkalası turnirge **ait**, FIDE/FMJD ile tenqıtlanmay.

Testler: `node tests/fff-r8.test.mjs` (Playwright, şebeke bloklanğan, P2P içün 2 sayfa, axe).

## Qullanıcı rehberi

1. Sayfanı açıñız ve kartlarğa baqıñız; "Faqat oynalıp olğan" yaki "Yañı başlağanlar" ile süzıñız yaki `/` ile qıdırıñız.
2. Kartnı açıñız (hulâsa, "Esas qaideler", "Qısqa malümatlar", "Aqrabalı").
3. Variantnıñ motorı olsa "▶ Yerde oyna · AI'ge qarşı" tüğmesine basıñız, reñni ve seviyeni saylañız.
4. Tahtada taşqa, soñra ayırılğan kâreğe basıñız. Çoqlu almalarda kârelerge basmağa devam etiñiz; ketişlik tamamlanğanda tatbiq etile.
5. "↶ Keri al", "💡 İpucu" yaki "↺ Yañı oyun" qullanıñız; "Rahat rejim" almanı mecburiy olmaqtan çıqara.
6. Qısqa yollar: `/` qıdırmağa odaqlana, `R` tesadüfiy variant, `B` yañı başlağanlar süzgüçi, `T` temanı deñiştire, `A` metin ölçüsi, `Esc` pencerenı yapa.
7. "⤓ CSV ihraç et" tizmeni endire; "⤓ Misal ketir (BibTeX)" atıfnı teklif eter.
8. "Bu atlas aqqında →" temanı, motorlarnı ve çeklemelerni añlata (didaktik motorlar, peşekâr tahlil içün degil).

## Hususiyet ve şebeke

- **Yerli saqlav:** `localStorage`, `dff_` ög eklemeli (tema, oqulışlı rejim, keşf etilgen variantlar, içki işaret) ve `dff_r8_` ög eklemeli (haber/ses tercihleri, turnir, künlük seriya, künlük mesele keşi) açarlar ile; FFF kiti versiya nomerinden zapas kopiyalama (ihraç/idhal/silme) ve "Şeffaflıq" penceresini ekley.
- **Şebeke:** kodda `fetch`, CDN yaki haricî resurs yoq (beyan etilgen çıqış: 0); yegane aloqa — ihtiyariy eki kişilik oyun, eki oyunjı arasında doğrudan WebRTC ile, qol sinyalizasiyası (almaştırğan kodlarıñız) ile ve faqat birini kirsetseñiz STUN serveri ile; ilâve "0 haricî resurs", hesapsız ve izlemesiz olğanını beyan eter. Buy Me a Coffee, creativecommons.org yaki alexio.tf bağlantıları faqat basılğanda açılğan adiy giperbağlantılardır.

## Yerde / oflayn çalıştırma

`index.html` dosyasını endiriñiz ve brauzerde açıñız; internet talap etmey.

## Lisenziya

MIT Lisenziyası — `LICENSE` dosyasına baqıñız. `index.html` içindeki serlev ve interfeysteki metin aynı lisenziyanı köstere (interfeysteki evelki "CC-BY-SA 4.0" zikri, zıddiyetni ortadan qaldırmaq içün 2026-10-11 tarihli teşkerüv vaqtında çıqarıldı).

## Tarih / Deñişiklikler jurnalı

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: tiyüv maqsatları ve eñ az metin ölçüsi
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlav, clickjacking’ge qarşı qorçalav
- 1.2.3 — 2026-10-22: mobil ve erişilebilirlik cilası: metin eñ az 12 px ve tiyüv maqsatları eñ az 24 px. er kontrolda körünür klaviatura odağı.
- 1.1.0 — 2026-10-14 (devir 8, C1a): Oyun stolu — eki kişilik P2P oyun, yerli tahlilci, künlük meydan oqıma, "neden yürip olmayım?", klaviatura + sesli haberler, yerli Elo turniri; `app.json` ile FFF kiti (core, label, bundle, qr, p2p, tts); CSP: yañıdan esaplanğan hashlerle `script-src` (+ kit içün adettegi kibi `blob:`); `tests/fff-r8.test.mjs` testleri.
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilâvede kösterile
- Devir 7: qaranğı temadaki tahta endi açıq farqlanğan kârelerge (qontrast ≈ 3:1) ve açıq çerçevelı qara taşlarğa saip; Damath’ta taşlardaki operatorlar (+ − × ÷) ve qıymetler, hem de Cheskers’teki taş arifleri ~4,5 px ile yazılğan edi ve endi tahta ölçüsi ile ölçeklene (≈ 13–22 px); pencerelerdeki serlevalar (Esas qaideler, Qısqa malümatlar, Qısqa yollar ve ilâhre) `h3` (doğru iyerarhiya, axe `heading-order`); "AI'ge qarşı oyna" tüğmesi ve "Aq/Qara" saylağıcı açıq temada qontrastqa riayet eter; saqlanğan saylav olmağanda temelli tema `prefers-color-scheme` qıymetini taqip ete.
- Cari oyunnıñ ihracı ilâve etildi (kopiyala / .txt); CSP: SHA-256 hash ile `script-src` (5 skript), `'unsafe-inline'` olmadan. Tekşerildi: "englez" qıdırması 6 kartnı körünür qaldıra (sayğıç "37 yazıdan 6" köstere; gizli raflardaki kartlar DOM’da qala, amma kösterilmey).
- Qıdırma diakritikalarnı itibarğa almay, bir qaç sözni qabul eter (ep olmalı), serleva tüşmelerini evel qoyıp neticelerni tizer ve qıdırma faal olğanda "Künüñ varianti / Esaslar / Egzotik" raflarını gizley; sayğıç "37 yazıdan N" köstere.
- Qıdırma ve süzgüç çubuğı `role="search"` orientiridir, destek vidjeti ise `complementary`; axe-core: 1280 ve 360 px’te 0 bozuv.
- Oyun tahlili: 1.1.0’dan berli basit yerli tahlilci bar ("Yañı imkânlar"ğa baqıñız); o didaktik qala, peşekâr tahlil içün degil.

## Ticaret markaları

Oyun adları olarnıñ saiplerniñ ticaret adlarıdır, tasvir maqsadında qullanılğan; layiha olar ile bağlı degil.

## Teşkerüv

Teşkerüv: 2026-10-10 — Playwright ve axe-core ile tekşerildi (WCAG 2.1 AA, eki tema de); kodda tekşerildi: `fetch`/CDN yoq. Düzeltildi: kart serlevalarınıñ reñi (açıq temalı sistemlerde sayfa reñini miras almay edi), açıq temada faal tüğmedeki qontrast, odaqlanıp olğan bezek bayraqçığı.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf. İlâvede Atlantykron, Editura Tornada ve Centrul StrING zikr etile.
