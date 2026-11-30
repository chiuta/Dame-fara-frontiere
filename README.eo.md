# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22-a de novembro 2026

**Stato:** stabila; la revizio de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka plurludanta ludo estas **planata**, ankoraŭ ne realigita · **Senrete:** plena (neniuj retaj petoj)

Interfacaj lingvoj: **rumana, angla, franca, itala, hispana, portugala (PT), germana, hungara**

Atlaso de damludaj variantoj, kun lokaj ludmotoroj — en unu sola HTML-dosiero.

**Vivanta apliko:** https://chiuta.github.io/Dame-fara-frontiere/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Dame fără frontiere („Damo sen limoj") estas interaga atlaso de la familio de damludoj (regionaj, historiaj, ortogonalaj, fantaziaj), sur tabuloj de 64, 100 aŭ 144 kvadratoj. Ĉiu varianto havas folion kun reguloj kaj rapidaj faktoj, kaj la ludeblaj variantoj povas esti ludataj loke kontraŭ la komputilo. La apliko deklaras sin kunulo de la projekto „Șah fără frontiere" („Ŝako sen limoj").

## Funkcioj

- 25 variantoj (internacia, angla, brazila, rusa, kanada, itala, hispana, portugala, ĉeĥa, germana, pool, la kutima rumana varianto, taja, turka, frisa, armena, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, kontraŭdamo, internacia kontraŭdamo, diagonala damo) kaj 12 vortareraj eroj (reĝo, deviga kapto, plejmulta kapto, flugpova reĝo, cifera notacio, FMJD, promocio ktp.).
- Serĉo, ordigo (rekomendita ordo, titolo A→Z / Z→A, malfacileco kreskanta / malkreskanta), filtriloj „Nur ludeblaj" kaj „Komencantoj", „Varianto de la tago" (elektita determinisme laŭ dato), „Surprizu min".
- Loka ludo „Ludi loke · kontraŭ AI": vi elektas la koloron (blankaj / nigraj) kaj la nivelon (facila / meza / altnivela), kun „Nova ludo", „Malfari", „Helpo" kaj „Trankvila reĝimo" (nedeviga kapto).
- **Lokaj statistikoj** kontraŭ AI: venkoj / remizoj / malvenkoj, aparte laŭ varianto kaj laŭ nivelo (facila/meza/altnivela), montrataj sub la tabulo. Konservitaj nur en `localStorage` de ĉi tiu aparato (kun try/catch; la apliko funkcias ankaŭ sen ĝi). Duopaj, retaj, turniraj ludoj kaj ekzercoj ne estas kalkulataj.
- **La niveloj de AI estas realaj (kontrolitaj per simulado)**: `tools/niveluri-sim.mjs` ludas 50 partiojn AI kontraŭ AI por ĉiu paro (angla/rusa/brazila, kun alternantaj koloroj): meza venkas facilan 50–0 (z=7,07), altnivela venkas facilan 49–0 kun 1 remizo (z=7). Ĉi tio koncernas nur tiujn 3 variantojn, ne estas garantio por ĉiuj variantoj.
- „⧉ Kopii la ludon" kaj „⤓ Konservi .txt" en la luda fenestro: kapo (varianto, tabulo, nivelo, rezulto) kaj la movoj en koordinata notacio (ne oficiala PDN); generitaj loke.
- Lokaj motoroj: ĝenerala parametrigita, turbaza (Bashni, Lasca), kun aritmetika poentaro (Damath) kaj hibrido ŝako×damo (Cheskers), kun alfa-beta serĉo. La apliko avertas per ⚠ pri variantoj realigitaj proksimume.
- CSV-eksporto de la listo kaj BibTeX-citaĵo.
- Hela/malhela etoso, „legebla" grandeco de teksto.

## Novaj funkcioj (1.1.0) — „Luda tablo"

Ili malfermiĝas per la butono „🎲 Duopa ludo · analizo · ĉiutaga" (en la luda fenestro) aŭ „🎲 Luda tablo" (en la ĉefa paĝo), en dialogo kun kvin langetoj:

- **Duopa ludo per FFF.p2p** — du homoj, WebRTC rekte inter retumiloj, **sen servilo**: vi permane interŝanĝas du kodojn (kopii/alglui aŭ QR-kodo), poste la ludo okazas en „lockstep": la gastiganto (blankaj) validigas kaj numeras ĉiun movon, la gasto (nigraj) aplikas ĝin nur post la eĥo de la gastiganto; ĉe ĉiu diverĝo la plena stato estas resendata. Ĝi funkcias por la ludeblaj damludaj variantoj (la varianton elektas la gastiganto). Breto „Reta ludo" kun remizo / nova ludo (propono + akcepti/malakcepti), rezigno kaj malkonekto; post malkonekto oni povas daŭrigi sola el la nuna pozicio. **Limoj:** simetriaj NAT (poŝtelefonaj/entreprenaj retoj) ne povas esti trairataj sen STUN/TURN; STUN-servilo povas esti enskribita (laŭvole, defaŭlte malplena) — tiam la publika IP-adreso atingas tiun servilon; kontraŭuloj vidas la IP-adreson unu de la alia; interrompita ludo ne rekomenciĝas post reŝargo de la paĝo; ne ekzistas babilejo.
- **Loka analizilo** — „Analizi pozicion" (takso en „pecoj", la plej bona movo kaj rangigo de la movoj, alfa-beta serĉo kun tempolimo ≈ 0,7 s, do la profundo dependas de la aparato) kaj „Analizi ludon" (taksas ĉiun pozicion, markas la erarojn). Por Damath kaj Cheskers la takso estas nur materiala (dirita en la interfaco). Ĝi ne anstataŭas profesian motoron; malŝaltita en reta ludo.
- **Ĉiutaga defio** — problemo „trovu la plej bonan movon" generita **determinisme el la dato** (sama por ĉiuj en la sama tago, sen reto; serĉo kun fiksa profundo, ne tempobazita); klarigo pri malĝusta movo (la diferenco de takso) kaj serio de solvitaj tagoj (loka).
- **„❓ Kial mi ne povas movi?"** — vi tuŝas pecon aŭ nepermesitan kvadraton kaj la apliko diras kial (ne estas via vico, la peco apartenas al la kontraŭulo, ekzistas deviga kapto, la peco ne havas movojn, la movo daŭrigas multoblan kapton ktp.); butono kaj la klavo `W`.
- **Klavara ludo kaj sonaj anoncoj** — elekto kaj movoj per sagoj/Enter sur la tabulo, la klavoj `L` (lasta movo), `S` (stato), `M` (pecoj kiuj povas moviĝi), `W` (kial mi ne povas movi); anoncoj en regiono `aria-live` kaj, laŭvole, voĉe (Web Speech, se la retumilo havas voĉon en la lingvo de la paĝo; alie ĝi eksplicite diras ke ĝi ne disponeblas).
- **Loka Elo-turniro** — mi, facila/meza/altnivela AI kaj aliaj homoj ĉe la sama tabulo, round-robin (laŭvole hejme kaj gaste); la matĉoj estas ludataj sur la tabulo aŭ simulataj AI–AI kun fiksa profundo; la klasifiko kaj la Elo estas rekalkulataj el la rezultoj; JSON/CSV-eksporto kaj importo. La Elo-skalo estas **interna** al la turniro, ne komparebla kun FIDE/FMJD.

Testoj: `node tests/fff-r8.test.mjs` (Playwright, reto blokita, 2 paĝoj por P2P, axe).

## Uzantogvido

1. Malfermu la paĝon kaj foliumu la kartojn; filtru per „Nur ludeblaj" aŭ „Komencantoj", aŭ serĉu per `/`.
2. Malfermu folion (resumo, „Ŝlosilaj reguloj", „Rapidaj faktoj", „Rilataj").
3. Se la varianto havas motoron, premu „▶ Ludi loke · kontraŭ AI", elektu la koloron kaj la nivelon.
4. Sur la tabulo premu pecon, poste elstarigitan kvadraton. Por multoblaj kaptoj daŭre premu la kvadratojn; la sinsekvo estas aplikata kiam kompleta.
5. Uzu „↶ Malfari", „💡 Helpo" aŭ „↺ Nova ludo"; „Trankvila reĝimo" faras la kapton nedeviga.
6. Fulmklavoj: `/` fokusas la serĉon, `R` hazarda varianto, `B` filtrilo por komencantoj, `T` ŝanĝas la etoson, `A` grandeco de teksto, `Esc` fermas la fenestron.
7. „⤓ Eksporti CSV" elŝutas la liston; „⤓ Citi (BibTeX)" proponas la citaĵon.
8. „Pri ĉi tiu atlaso →" klarigas la temon, la motorojn kaj la limojn (didaktikaj motoroj, ne por profesia analizo).

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosiloj kun prefikso `dff_` (etoso, legebla reĝimo, esploritaj variantoj, interna marko) kaj `dff_r8_` (preferoj pri anoncoj/voĉo, turniro, ĉiutaga serio, kaŝmemoro de la ĉiutaga problemo); la FFF-ilaro aldonas sekurkopion (eksporto/importo/forigo) kaj la fenestron „Travidebleco" ekde la versionumero.
- **Reto:** en la kodo ne ekzistas `fetch`, CDN aŭ ekstera rimedo (deklarita elira trafiko: 0); la sola komunikado estas la laŭvola duopa ludo, per WebRTC rekte inter la du ludantoj, kun permana signalado (kodoj kiujn vi interŝanĝas) kaj, nur se vi enskribas ĝin, STUN-servilo; la apliko deklaras „0 eksteraj rimedoj", neniu konto kaj neniu spurado. La ligiloj al Buy Me a Coffee, creativecommons.org aŭ alexio.tf estas simplaj hiperligoj, malfermataj nur per klako.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi ne postulas interreton.

## Licenco

MIT-licenco — vidu la dosieron `LICENSE`. La kapo en `index.html` kaj la teksto en la interfaco indikas la saman licencon (pli frua mencio de „CC-BY-SA 4.0" en la interfaco estis forigita dum la revizio, 2026-10-11, por forigi la kontraŭdiron).

## Historio / Changelog

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: tuŝceloj kaj minimuma grandeco de teksto
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.2.3 — 2026-10-22: poluro pri poŝtelefona uzo kaj alirebleco: teksto almenaŭ 12 px kaj tuŝceloj almenaŭ 24 px. videbla klavara fokuso sur ĉiu kontrolilo.
- 1.1.0 — 2026-10-14 (raŭndo 8, C1a): Luda tablo — duopa P2P-ludo, loka analizilo, ĉiutaga defio, „kial mi ne povas movi?", klavaro + sonaj anoncoj, loka Elo-turniro; FFF-ilaro (core, label, bundle, qr, p2p, tts) kun `app.json`; CSP: `script-src` kun rekalkulitaj haŝoj (+ `blob:` kiel kutime por la ilaro); testoj `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apliko
- Raŭndo 7: la tabulo en la malhela etoso nun havas klare distingeblajn kvadratojn (kontrasto ≈ 3:1) kaj nigrajn pecojn kun hela konturo; en Damath la operatoroj (+ − × ÷) kaj la valoroj sur la pecoj, same kiel la literoj de la pecoj en Cheskers, estis skribitaj per ~4,5 px kaj nun skaliĝas kun la grandeco de la tabulo (≈ 13–22 px); la titoloj en la fenestroj (Ŝlosilaj reguloj, Rapidaj faktoj, Fulmklavoj ktp.) estas `h3` (ĝusta hierarkio, axe `heading-order`); la butono „Ludi kontraŭ AI" kaj la elektilo „Blankaj/Nigraj" respektas kontraston en la hela etoso; la defaŭlta etoso sekvas `prefers-color-scheme` kiam ne ekzistas konservita elekto.
- Aldonita eksporto de la nuna ludo (kopii / .txt); CSP: `script-src` per SHA-256-haŝo (5 skriptoj), sen `'unsafe-inline'`. Kontrolite: serĉo de „englez" lasas 6 kartojn videblaj (la nombrilo montras „6 el 37 eroj"; la kartoj en la kaŝitaj bretoj restas en la DOM, sed ne estas montrataj).
- La serĉo ignoras diakritojn, akceptas plurajn vortojn (ĉiuj devas aperi), ordigas la rezultojn kun titolaj kongruoj unue kaj kaŝas la bretojn „Varianto de la tago / Esencaj / Ekzotaj" dum la serĉo estas aktiva; la nombrilo montras „N el 37 eroj".
- La serĉa kaj filtrila breto estas orientilo `role="search"`, kaj la subtena fenestraĵo estas `complementary`; axe-core: 0 malrespektoj ĉe 1280 kaj 360 px.
- Ludanalizo: ekde 1.1.0 ekzistas simpla loka analizilo (vidu „Novaj funkcioj"); ĝi restas didaktika, ne por profesia analizo.

## Varmarkoj

La nomoj de la ludoj estas komercaj nomoj de iliaj posedantoj, uzataj priskribe; la projekto ne estas rilata al ili.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core (WCAG 2.1 AA, ambaŭ etosoj); kontrolite en la kodo: neniu `fetch`/CDN. Korektita: la koloro de la kartaj titoloj (ĝi ne heredis la koloron de la paĝo en sistemoj kun hela etoso), kontrasto sur la aktiva butono en la hela etoso, dekora fokusebla checkbox.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. La apliko mencias Atlantykron, Editura Tornada kaj Centrul StrING.
