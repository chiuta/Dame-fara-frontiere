# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevipe:** 2026-11-22

**Stato:** stabilo; o dikhipe katar 2026-10-27 si pheriplo (dikh CHANGELOG.md); o jekh khelipe pe but manusha ando than si **planuime**, ama ni kerdo ajtivar · **Bi internetosko:** sasto (bi rodimata ande rjeta)

Ćhibă le interfaćosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlasi le varianturenqo le dameako/draughts le thanesqe motorurenca le khelibnaske — ande jekh HTML-file.

**Dživdo aplikacia:** https://chiuta.github.io/Dame-fara-frontiere/

![Fotografia le ekranosqi](screenshot.en.png)

## So si

Dame fără frontiere ("Dame bi granicăqe") si jekh atlasi interaktivo le familiakoro le dameqe khelibnenqo (regionale, istorikane, ortogonale, fantazie) pe tabli katar 64, 100 vaj 144 kvadrate. Sakone variantosko si leske jekh karta le regulenca thaj le sigo informacienca, thaj le variantura save šaj khelen len šaj khelen pe than premal o kompjuteri. I aplikacia phenel pe sar amal le projektosko "Șah fără frontiere" ("Šah bi granicăqo").

## Funkcii

- 25 varianturi (internacionalo, anglikano, brazilijako, rusiko, kanadako, italiano, spanjolo, portugalo, ćehiko, nemćiko, pool, o sar-sa-sa RO variantosko, tajlandiko, turćiko, frizijako, armenjako, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, anti-dame, internacionalo anti-dame, diagonalo dame) thaj 12 lekseme le leksikonosqe (regina, thabdo lipe, lipe le majbuteqe, ushardi regina, numerikano notacia, FMJD, učharipe thaj aver).
- Rodipe, rodipe pe rendo (rekomandimo rendo, anav A→Z / Z→A, zorălipe zurălo / tano), filtrurea "Numa save šaj khelen" thaj "Phuče", "O variantosko le dživesqo" (alosardo pe datum, bi sa te ovel kaj-kaj), "Čudisar man".
- Khelipe pe than "Khel pe than · premal AI": tu alosares o rang (Parne / Kale) thaj o nivelo (Lešno / Maškaral / Phuredo), le butonenca "Nevo khelipe", "Irisar o hodipe", "Ćhuvipe" thaj "Mukhlo modelo" (lipe so nane thabdo).
- **Statistike pe than** premal AI: dźipe / maškar-dźipe / našlipe, kotor-kotor pe sakone variantosko thaj pe sakone nivelo (Lešno/Maškaral/Phuredo), sikavde tale i tabla. Ankisardo numa ande `localStorage` pe kava aparato (le try/catch; i aplikacia kerel buti thaj bi leste). Le khelipen le duvenqe, online, turniri thaj le sikljovipen na si ginime.
- **O nivelurea le AI si čače (dikhle katar simulacia)**: `tools/niveluri-sim.mjs` khelel 50 khelipe AI-premal-AI pe sakone parija (anglikano/rusiko/brazilijako, rangurea ćhidime pe rendo): o Maškaral te marel o Lešno 50–0 (z=7,07), o Phuredo te marel o Lešno 49–0 le jekhe maškar-dźipesa (z=7). Kava dikhel numa kala 3 varianturen, na si garancia pe sa le varianturi.
- "⧉ Kopiisar o khelipe" thaj "⤓ Ankisar .txt" ando uko le khelipesko: jekh sar (varianto, tabla, nivelo, rezultato) thaj le hodipe ande notacia le koordinatenqi (na oficialo PDN); kerdo pe than.
- Motoruri pe than: generiko le parametrenca, le kulenqo (Bashni, Lasca), le aritmetikane punktenqo (Damath) thaj jekh hibrido šah×dame (Cheskers), le alfa-beta rodipesa. I aplikacia dikhavel le ⚠ pe varianturi kerde le približno.
- Eksporto CSV le listaqo thaj citacia BibTeX.
- Parni/kali tema, "ginibaskero" baripe le lekhipesqo.

## Neve funkcii (1.1.0) — "Khelibnaskoro astal"

Phundrenpe katar o buton "🎲 Khelipe le duvenqo · analiza · dźivesutni" (ando uko le khelipesko) vaj "🎲 Khelibnaskoro astal" (pe i sasti rig), ande jekh dialogo le pandź tabenca:

- **Khelipe le duvenqo prin FFF.p2p** — duj manuša, WebRTC direkto maškar o browseri, **bi server**: tumen ćhiden duj kodurea ando vast (kopiisar/ćhuv vaj QR-kodo), pale o khelipe džal ando režimo "lockstep": o domaćino (Parne) kontrolirinel thaj ginel sakone hodipe, o ghosto (Kale) ćhuvel les numa pale o eho katar o domaćino; kana si diferenca, i sasti pozicia bićhalel pe nevo. Kerel buti le variantenqe le dameqe save šaj khelen (o variantos alosarel pe o domaćino). Jekh bara "Online khelipe" le maškar-dźipesa / nevo khelipe (ponudi + primisar/odbijsar), predajipe thaj dikhipe katar o kontakto; kana našel o kontakto šaj džas dureder korkoro katar i aktualno pozicia. **Limiti:** o simetrike NAT (mobilne/korporativne rjeti) na šaj te dikhen bi STUN/TURN; šaj te ćhuves jekh STUN server (opcionalno, sar sa kana nane) — tegani i publikana IP-adresa jel ko kova server; o rivalura dikhen jek-avereskoro IP-adresa; jekh phagado khelipe na kerel pe nevo pale o nevo loadipe le sayfako; chati nane.
- **Analizatori pe than** — "Analizisar i pozicia" (evaluacia ande "kotora", o majšukar hodipe thaj o rendo le hodipenqo, alfa-beta rodipe le vaćeskoro limito ≈ 0,7 sek., tai o dubipe sikaldjol katar o aparato) thaj "Analizisar o khelipe" (evaluinel sakone pozicia, markinel le greshe). Pe Damath thaj Cheskers i evaluacia si numa materialno (phenado ando interfaćo). Na ćhuvel pe than jekh profesionalno motori; si dezaktivirimo ando online khelipe.
- **Dźivesutno ćhalenđi** — jekh problemi "arakh o majšukar hodipe" kerdo **pe datum, bi sa te ovel kaj-kaj** (sa jekh le sakone ando sa o dźives, bi rjeta; rodipe le fiksno dubipesa, na pe vaćeskoro); jekh sikavipe pe jekh bilačho hodipe (i diferenca le evaluaciaqi) thaj jekh seria le dźivesenqi rezolvime (pe than).
- **"❓ Sose na šaj te hodinav?"** — dines pe jekh kotor vaj pe jekh kvadrati so na si alavdo thaj i aplikacia phenel sose (na si randa pe tut, o kotor si le rivalosko, si thabdo lipe, o kotor nane hodipe, o hodipe džal pe o but lipe, thaj aver); buton thaj o tast `W`.
- **Khelipe katar i tastatura thaj gazurde sikavipe** — alosaripe thaj hodipe le tirimaskere/Enter pe tabla, o tastura `L` (o palutno hodipe), `S` (o stato), `M` (le kotora save šaj te hodin), `W` (sose na šaj te hodinav); sikavipe ande jekh zona `aria-live` thaj, opcionalno, le glasosa (Web Speech, te si ando browseri jekh glaso ande ćhib le sayfako; ke na, phenel putardo kaj nane).
- **Turniri Elo pe than** — me, o AI lešno/maškaral/phuredo thaj aver manuša pe jekh tabla, sako le sakoneha (opcionalno dvojno), le meçurea khelde pe tabla vaj simulime AI–AI le fiksno dubipesa; o klasamento thaj o Elo kerde pe nevo katar o rezultati; eksporto thaj importo JSON/CSV. I skala Elo si **interno** le turnirosqi, na šaj te pherdjol le FIDE/FMJD.

Testura: `node tests/fff-r8.test.mjs` (Playwright, rjeta phandli, 2 sayfi le P2P-eske, axe).

## Ghid le userosqo

1. Putar i sayfa thaj dikh le kartonen; filtrir le "Numa save šaj khelen" vaj "Phuče" vaj rod le `/`.
2. Putar jekh karta (rezumato, "Regule", "Sigo informacie", "Phandle").
3. Te si le variantoske jekh motori, thab "▶ Khel pe than · premal AI", alos o rang thaj o nivelo.
4. Pe tabla thab pe jekh kotor, pale pe jekh kvadrati sikavdo. Ando but lipe, džan te thabes pe le kvadrate; i sekvenca ćhuvel pe than kana si kompleto.
5. Kamlo "↶ Irisar o hodipe", "💡 Ćhuvipe" vaj "↺ Nevo khelipe"; "Mukhlo modelo" kerel o lipe so na si thabdo.
6. Skurtimata: `/` ćhuvel o fokuso pe rodipe, `R` varianto sar-sa-sa, `B` filtri le phučenqo, `T` ćhivel i tema, `A` baripe le lekhipesqo, `Esc` phandel o uko.
7. "⤓ Eksporto CSV" ćhinavel i lista; "⤓ Citisar (BibTeX)" ofrinel i citacia.
8. "Pa kava atlasi →" sikavel i tema, o motoruri thaj o limiti (didaktikane motoruri, na le profesionalo analizaqe).

## Privatnost thaj rjeta

- **Ankisaripe pe than:** `localStorage`, le čavuripe le prefiksosa `dff_` (tema, ginibaskero režimo, variantura dikhle, jekh interno markeri) thaj `dff_r8_` (preferenci le sikavipenqe/le glasosqe, turniri, dźivesutni seria, keši le dźivesutne problemoski); o kit FFF ćhuvel backup (eksporto/importo/čhingaripe) thaj o uko "Transparenca" katar o numero le versiaqo.
- **Rjeta:** ando kodo nane `fetch`, CDN vaj avera sursi (egress phenado: 0); i jekh komunikacia si o opcionalno khelipe le duvenqo, prin WebRTC direkto maškar le duj khelibnaske, le manualno signalizacia (le kodura save ćhiden) thaj, numa te ćhuves jekh, le STUN serveriha; i aplikacia phenel "0 avera sursi", bi akaunto thaj bi trackingo. Le linkura ka Buy Me a Coffee, creativecommons.org vaj alexio.tf si simple hiperlinkura, putarde numa pe klik.

## Te kerel pe than / bi internetosko

Telećhuv `index.html` thaj putar les ando browseri; na kamel internet.

## Licenca

Licenca MIT — dikh i file `LICENSE`. O sar ando `index.html` thaj o lekhipe ando interfaćo sikaven i ista licenca (jekh purano pomenisaripe "CC-BY-SA 4.0" ando interfaćo sas ankhaldo ando audito, 2026-10-11, te avel čhindo o kontradikcia).

## Istoria / Changelog

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: thanuri le dikhipesqe thaj minimo baripe le lekhipesqo
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracie, aračhipe katar clickjacking
- 1.2.3 — 2026-10-22: mobilo thaj dostupnosti: lekhipe najmanto 12 px thaj thanuri le dikhipesqe najmanto 24 px. dikhlo fokuso le tastaturaqo pe sakone kontrola.
- 1.1.0 — 2026-10-14 (runda 8, C1a): Khelibnaskoro astal — khelipe P2P le duvenqo, analizatori pe than, dźivesutno ćhalenđi, "sose na šaj te hodinav?", tastatura + gazurde sikavipe, turniri Elo pe than; kit FFF (core, label, bundle, qr, p2p, tts) le `app.json`; CSP: `script-src` le hashurenca kerde pe nevo (+ `blob:` sar sa le kitoske); testura `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: i versia thaj i data le palutne nevipasqi si sikavde ande aplikacia
- Runda 7: i tabla ando kalo tema si akana le kvadratenca vazde diferime (kontrasti ≈ 3:1) thaj le kale kotorenca le parne konturenca; ando Damath o operatori (+ − × ÷) thaj le vrednosti pe le kotora, sar thaj le lil le kotorengi ando Cheskers, sas lekhle pe ~4,5 px thaj akana barjon le baripeha le tablako (≈ 13–22 px); o titluri ando uka (Regule, Sigo informacie, Skurtimata thaj aver) si `h3` (čačo hijerarhia, axe `heading-order`); o buton "Khel premal AI" thaj o alosaribnaskero "Parne/Kale" respektirinen o kontrasti ando parni tema; i tema le sa-kana kerel pala `prefers-color-scheme` kana nane ankisardo alosaripe.
- Ćhuvdo eksporto le khelipesko akanutno (kopiisar / .txt); CSP: `script-src` le hashesa SHA-256 (5 skripturi), bi `'unsafe-inline'`. Dikhlo: o rodipe "englez" mukhel 6 karte dikhle (o ginibnaskoro sikavel "6 katar 37 ankisarde"; le karte ando garuvde raftura ačhen ando DOM, ama na si sikavde).
- O rodipe na dikhel le diakritikura, lel but alava (si trubul te ovel sa), ćhivel le rezultatura le titluha kerdo majanglal thaj garavel le raftura "Varianto le dživesqo / Esencialo / Egzotiko" so o rodipe si aktivo; o ginibnaskoro sikavel "N katar 37 ankisarde".
- I bara le rodipesqi thaj le filtrenqi si jekh orijentiri `role="search"`, thaj o widgeti le sprijinosqo si `complementary`; axe-core: 0 violacie ko 1280 thaj 360 px.
- Analiza le khelipesqi: katar 1.1.0 si jekh simplo analizatori pe than (dikh "Neve funkcii"); ačhel didaktikano, na le profesionalo analizaqe.

## Marki

O anava le khelibnenqe si komerciale anava le len barvalenqe, kamle deskriptivno; o projekti nane phandlo lenca.

## Audito

Audito: 2026-10-10 — dikhlo le Playwright thaj axe-core (WCAG 2.1 AA, duj temi); dikhlo ando kodo: nane `fetch`/CDN. Rektificime: o rang le titlurengo le kartonengo (na lelas o rang le sayfako pe sistemi le parne temaha), o kontrasti pe o aktivo buton ando parni tema, jekh dekorativno checkbox so lelas fokuso.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. I aplikacia pomenisarel Atlantykron, Editura Tornada thaj Centrul StrING.
