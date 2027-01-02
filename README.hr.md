# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna; pregled od 2026-10-27 primijenjen (vidi CHANGELOG.md); jedinstvena lokalna igra za više igrača je **planirana**, još nije implementirana · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas varijanti dame, s lokalnim igraćim programima — u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/Dame-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

## Što je to

Dame fără frontiere („Dama bez granica“) interaktivni je atlas obitelji igara dame (regionalne, povijesne, ortogonalne, fantastične), na pločama od 64, 100 ili 144 polja. Svaka varijanta ima karticu s pravilima i kratkim podacima, a varijante koje se mogu igrati igraju se lokalno protiv računala. Aplikacija se predstavlja kao pratitelj projekta „Șah fără frontiere“ („Šah bez granica“).

## Značajke

- 25 varijanti (međunarodna, engleska, brazilska, ruska, kanadska, talijanska, španjolska, portugalska, češka, njemačka, pool, uobičajena rumunjska varijanta, tajlandska, turska, frizijska, armenska, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, anti-dama, međunarodna anti-dama, dijagonalna dama) i 12 natuknica leksikona (kralj, obvezno uzimanje, uzimanje većine, leteći kralj, numerička notacija, FMJD, promaknuće itd.).
- Pretraživanje, sortiranje (preporučeni redoslijed, naslov A→Ž / Ž→A, težina uzlazno / silazno), filtri „Samo igrive“ i „Početnici“, „Varijanta dana“ (bira se determinističkim putem prema datumu), „Iznenadi me“.
- Lokalna igra „Igraj lokalno · protiv UI-ja“: birate boju (bijeli / crni) i razinu (lako / srednje / napredno), uz „Nova igra“, „Poništi potez“, „Savjet“ i „Opušteni način“ (neobvezno uzimanje).
- **Lokalna statistika** protiv UI-ja: pobjede / remiji / porazi, zasebno po varijanti i po razini (lako/srednje/napredno), prikazana ispod ploče. Pohranjuje se samo u `localStorage` na ovom uređaju (s try/catch; aplikacija radi i bez toga). Igre za dva igrača, online igre, turnirske igre i vježbe se ne broje.
- **Razine UI-ja su stvarne (provjereno simulacijom)**: `tools/niveluri-sim.mjs` igra 50 partija UI protiv UI-ja po paru (engleska/ruska/brazilska, izmjenične boje): srednja razina pobjeđuje laku 50–0 (z=7.07), napredna pobjeđuje laku 49–0 uz 1 remi (z=7). To se odnosi samo na te 3 varijante, a nije jamstvo za sve varijante.
- „⧉ Kopiraj partiju“ i „⤓ Spremi .txt“ u prozoru igre: zaglavlje (varijanta, ploča, razina, rezultat) i potezi u koordinatnoj notaciji (nije službeni PDN); generira se lokalno.
- Lokalni programi: opći parametrizirani, kulski (Bashni, Lasca), s aritmetičkim bodovanjem (Damath) i hibrid šaha i dame (Cheskers), s alfa-beta pretraživanjem. Aplikacija znakom ⚠ upozorava na varijante implementirane približno.
- CSV izvoz popisa i BibTeX citat.
- Svijetla/tamna tema, „čitljiva“ veličina teksta.

## Nove značajke (1.1.0) — „Igraći stol“

Otvaraju se gumbom „🎲 Igra za dvoje · analiza · dnevno“ (u prozoru igre) ili „🎲 Igraći stol“ (na glavnoj stranici), u dijalogu s pet kartica:

- **Igra za dvoje putem FFF.p2p** — dvije osobe, WebRTC izravno između preglednika, **bez poslužitelja**: ručno razmjenjujete dva koda (kopiraj/zalijepi ili QR kod), zatim igra teče u načinu „lockstep“: domaćin (bijeli) provjerava i numerira svaki potez, gost (crni) ga primjenjuje tek nakon domaćinove jeke; pri svakom odstupanju ponovno se šalje cijelo stanje. Radi za varijante dame koje se mogu igrati (varijantu birate kod domaćina). Traka „Online igra“ s remijem / novom igrom (ponuda + prihvaćanje/odbijanje), predajom i prekidom veze; nakon prekida veze možete nastaviti sami iz trenutne pozicije. **Ograničenja:** simetrični NAT-ovi (mobilne/korporativne mreže) ne mogu se prijeći bez STUN/TURN; može se unijeti STUN poslužitelj (po izboru, prema zadanim postavkama prazno) — tada javna IP adresa stiže do tog poslužitelja; protivnici vide IP adresu jedan drugoga; prekinuta igra ne nastavlja se nakon ponovnog učitavanja stranice; nema chata.
- **Lokalni analizator** — „Analiziraj poziciju“ (procjena u „figurama“, najbolji potez i rang poteza, alfa-beta pretraživanje s vremenskim ograničenjem od ≈ 0,7 s, pa dubina ovisi o uređaju) i „Analiziraj partiju“ (procjenjuje svaku poziciju, označava pogreške). Za Damath i Cheskers procjena je samo materijalna (navedeno u sučelju). Ne zamjenjuje profesionalni program; isključen je u online igri.
- **Dnevni izazov** — zadatak „pronađi najbolji potez“ generiran **deterministički iz datuma** (isti za sve istoga dana, bez mreže; pretraživanje fiksne dubine, ne vremenski ograničeno); objašnjenje za pogrešan potez (razlika u procjeni) i niz riješenih dana (lokalno).
- **„❓ Zašto se ne mogu pomaknuti?“** — dodirnete figuru ili nedopušteno polje i aplikacija kaže zašto (nije vaš red, figura je protivnikova, postoji obvezno uzimanje, figura nema poteza, potez nastavlja višestruko uzimanje itd.); gumb i tipka `W`.
- **Igra tipkovnicom i zvučne najave** — odabir i potezi strelicama/Enter na ploči, tipke `L` (zadnji potez), `S` (stanje), `M` (figure koje se mogu pomaknuti), `W` (zašto se ne mogu pomaknuti); najave u području `aria-live` i, po izboru, glas (Web Speech, ako preglednik ima glas na jeziku stranice; inače izričito kaže da nije dostupan).
- **Lokalni Elo turnir** — ja, lagani/srednji/napredni UI i drugi ljudi za istom pločom, svatko sa svakim (po izboru i uzvrat); mečevi se igraju na ploči ili se simuliraju UI–UI s fiksnom dubinom; ljestvica i Elo preračunavaju se iz rezultata; JSON/CSV izvoz i uvoz. Elo ljestvica je **interna** za turnir, nije usporediva s FIDE/FMJD.

Testovi: `node tests/fff-r8.test.mjs` (Playwright, mreža blokirana, 2 stranice za P2P, axe).

## Korisnički vodič

1. Otvorite stranicu i pregledajte kartice; filtrirajte pomoću „Samo igrive“ ili „Početnici“, ili pretražujte pomoću `/`.
2. Otvorite karticu (sažetak, „Ključna pravila“, „Kratki podaci“, „Srodno“).
3. Ako varijanta ima program, pritisnite „▶ Igraj lokalno · protiv UI-ja“, odaberite boju i razinu.
4. Na ploči pritisnite figuru, zatim istaknuto polje. Za višestruka uzimanja nastavite pritiskati polja; niz se primjenjuje kad je potpun.
5. Koristite „↶ Poništi potez“, „💡 Savjet“ ili „↺ Nova igra“; „Opušteni način“ čini uzimanje neobveznim.
6. Prečaci: `/` fokusira pretraživanje, `R` nasumična varijanta, `B` filtar za početnike, `T` mijenja temu, `A` veličina teksta, `Esc` zatvara prozor.
7. „⤓ Izvezi CSV“ preuzima popis; „⤓ Citiraj (BibTeX)“ nudi citat.
8. „O ovom atlasu →“ objašnjava temu, programe i ograničenja (didaktički programi, ne za profesionalnu analizu).

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključevi s prefiksom `dff_` (tema, čitljivi način, istražene varijante, interna oznaka) i `dff_r8_` (postavke najava/glasa, turnir, dnevni niz, predmemorija dnevnog zadatka); FFF komplet dodaje sigurnosnu kopiju (izvoz/uvoz/brisanje) i prozor „Transparentnost“ od broja verzije.
- **Mreža:** u kodu nema `fetch`, CDN-a ni vanjskog resursa (deklarirani izlaz: 0); jedina komunikacija je neobvezna igra za dvoje, putem WebRTC-a izravno između dvaju igrača, s ručnom signalizacijom (kodovi koje razmjenjujete) i, samo ako ga unesete, STUN poslužiteljem; aplikacija navodi „0 vanjskih resursa“, bez računa i bez praćenja. Poveznice na Buy Me a Coffee, creativecommons.org ili alexio.tf obične su hiperveze, otvaraju se samo klikom.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; ne zahtijeva internet.

## Licenca

MIT licenca — vidi datoteku `LICENSE`. Zaglavlje u `index.html` i tekst u sučelju navode istu licencu (raniji navod „CC-BY-SA 4.0“ u sučelju uklonjen je tijekom revizije, 2026-10-11, radi uklanjanja proturječnosti).

## Povijest / Popis promjena

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dodirne površine i minimalna veličina teksta
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 1.2.3 — 2026-10-22: doradba za mobilne uređaje i pristupačnost: tekst od najmanje 12 px i dodirne površine od najmanje 24 px. vidljiv fokus tipkovnice na svakoj kontroli.
- 1.1.0 — 2026-10-14 (krug 8, C1a): Igraći stol — P2P igra za dvoje, lokalni analizator, dnevni izazov, „zašto se ne mogu pomaknuti?“, tipkovnica + zvučne najave, lokalni Elo turnir; FFF komplet (core, label, bundle, qr, p2p, tts) s `app.json`; CSP: `script-src` s ponovno izračunatim hashevima (+ `blob:` kao i obično za komplet); testovi `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Krug 7: ploča u tamnoj temi sada ima jasno različita polja (kontrast ≈ 3:1) i crne figure sa svijetlim rubom; u Damathu su operatori (+ − × ÷) i vrijednosti na figurama, kao i slova figura u Cheskersu, bili ispisani veličinom od ~4,5 px, a sada se skaliraju prema veličini ploče (≈ 13–22 px); naslovi u prozorima (Ključna pravila, Kratki podaci, Prečaci itd.) su `h3` (ispravna hijerarhija, axe `heading-order`); gumb „Igraj protiv UI-ja“ i birač „Bijeli/Crni“ poštuju kontrast u svijetloj temi; zadana tema prati `prefers-color-scheme` kad nema spremljenog odabira.
- Dodan izvoz trenutne partije (kopiranje / .txt); CSP: `script-src` po SHA-256 hashu (5 skripti), bez `'unsafe-inline'`. Provjereno: pretraživanje „englez“ ostavlja 6 vidljivih kartica (brojač prikazuje „6 od 37 unosa“; kartice na skrivenim policama ostaju u DOM-u, ali se ne prikazuju).
- Pretraživanje zanemaruje dijakritike, prihvaća više riječi (sve se moraju pojaviti), poredava rezultate s podudaranjem u naslovu na prvom mjestu i skriva police „Varijanta dana / Osnovno / Egzotično“ dok je pretraživanje aktivno; brojač prikazuje „N od 37 unosa“.
- Traka za pretraživanje i filtre je orijentir `role="search"`, a widget za podršku je `complementary`; axe-core: 0 prekršaja pri 1280 i 360 px.
- Analiza partije: od 1.1.0 postoji jednostavan lokalni analizator (vidi „Nove značajke“); ostaje didaktički, ne za profesionalnu analizu.

## Zaštitni znakovi

Nazivi igara trgovački su nazivi njihovih nositelja, korišteni opisno; projekt nije povezan s njima.

## Revizija

Revizija: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea (WCAG 2.1 AA, obje teme); provjereno u kodu: bez `fetch`/CDN-a. Ispravljeno: boja naslova kartica (nije nasljeđivala boju stranice na sustavima sa svijetlom temom), kontrast na aktivnom gumbu u svijetloj temi, dekorativni fokusabilni potvrdni okvir.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija spominje Atlantykron, Editura Tornada i Centrul StrING.
