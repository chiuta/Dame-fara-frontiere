# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; rishikimi i 2026-10-27 është zbatuar (shih CHANGELOG.md); loja e unifikuar lokale me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht (PT), gjermanisht, hungarisht**

Një atlas variantesh të damës, me motorë lojërash lokalë — në një skedar të vetëm HTML.

**Aplikacioni në internet:** https://chiuta.github.io/Dame-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Dame fără frontiere („Dama pa kufij") është një atlas interaktiv i familjes së lojërave të damës (rajonale, historike, ortogonale, fantastike), në tabela me 64, 100 ose 144 katrorë. Çdo variant ka një fletë me rregullat dhe fakte të shpejta, ndërsa variantet e luajtshme mund të luhen lokalisht kundër kompjuterit. Aplikacioni deklarohet shoqërues i projektit „Șah fără frontiere" („Shahu pa kufij").

## Veçoritë

- 25 variante (ndërkombëtare, angleze, braziliane, ruse, kanadeze, italiane, spanjolle, portugeze, çeke, gjermane, pool, varianti i zakonshëm rumun, tajlandeze, turke, frize, armene, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, anti-dama, anti-dama ndërkombëtare, dama diagonale) dhe 12 zëra fjalori (mbret, kapje e detyrueshme, kapje me shumicë, mbret fluturues, shënim numerik, FMJD, promovim etj.).
- Kërkim, renditje (rendi i rekomanduar, titulli A→Z / Z→A, vështirësia në rritje / në ulje), filtrat „Vetëm të luajtshmet" dhe „Fillestarë", „Varianti i ditës" (zgjedhur në mënyrë deterministe sipas datës), „Befasomë".
- Loja lokale „Luaj lokalisht · kundër IA-së": zgjedh ngjyrën (të bardhat / të zezat) dhe nivelin (i lehtë / i mesëm / i avancuar), me „Lojë e re", „Zhbëj", „Ndihmë" dhe „Mënyra e çlirët" (kapje jo e detyrueshme).
- **Statistika lokale** kundër IA-së: fitore / barazime / humbje, veçmas për çdo variant dhe për çdo nivel (i lehtë/i mesëm/i avancuar), të shfaqura nën tabelë. Ruhen vetëm në `localStorage` në këtë pajisje (me try/catch; aplikacioni funksionon edhe pa të). Lojërat me dy lojtarë, në internet, të turneut dhe ushtrimet nuk numërohen.
- **Nivelet e IA-së janë reale (të verifikuara me simulim)**: `tools/niveluri-sim.mjs` luan 50 lojëra IA kundër IA për çdo çift (angleze/ruse/braziliane, me ngjyra që ndërrohen): i mesëm fiton ndaj të lehtit 50–0 (z=7,07), i avancuar fiton ndaj të lehtit 49–0 me 1 barazim (z=7). Kjo vlen vetëm për këto 3 variante, nuk është garanci për të gjitha variantet.
- „⧉ Kopjo lojën" dhe „⤓ Ruaj .txt" në dritaren e lojës: një kokë (varianti, tabela, niveli, rezultati) dhe lëvizjet në shënim me koordinata (jo PDN zyrtar); gjenerohen lokalisht.
- Motorë lokalë: i përgjithshëm i parametrizuar, me kulla (Bashni, Lasca), me pikë aritmetike (Damath) dhe një hibrid shah×dama (Cheskers), me kërkim alfa-beta. Aplikacioni paralajmëron me ⚠ për variantet e zbatuara përafërsisht.
- Eksportim i listës në CSV dhe citim BibTeX.
- Temë e çelët/e errët, madhësi teksti „e lexueshme".

## Veçori të reja (1.1.0) — „Tavolina e lojës"

Hapen nga butoni „🎲 Lojë me dy lojtarë · analizë · e përditshme" (në dritaren e lojës) ose „🎲 Tavolina e lojës" (në faqen kryesore), në një dialog me pesë skeda:

- **Lojë me dy lojtarë përmes FFF.p2p** — dy persona, WebRTC drejtpërdrejt mes shfletuesve, **pa server**: shkëmbeni dy kode me dorë (kopjo/ngjit ose kod QR), pastaj loja zhvillohet në „lockstep": pritësi (të bardhat) vërteton dhe numëron çdo lëvizje, i ftuari (të zezat) e zbaton vetëm pas jehonës së pritësit; në çdo divergjencë gjendja e plotë ridërgohet. Funksionon për variantet e luajtshme të damës (variantin e zgjedh pritësi). Një shirit „Lojë në internet" me barazim / lojë të re (ofertë + pranim/refuzim), dorëzim dhe shkëputje; pas shkëputjes mund të vazhdosh vetëm nga pozicioni aktual. **Kufizime:** NAT-et simetrike (rrjetet celulare/të korporatave) nuk mund të kapërcehen pa STUN/TURN; mund të plotësohet një server STUN (opsional, bosh si parazgjedhje) — atëherë adresa IP publike arrin te ai server; kundërshtarët e shohin adresën IP të njëri-tjetrit; një lojë e ndërprerë nuk rifillon pas ringarkimit të faqes; nuk ka bisedë (chat).
- **Analizuesi lokal** — „Analizo pozicionin" (vlerësim në „figura", lëvizja më e mirë dhe renditja e lëvizjeve, kërkim alfa-beta me kufi kohe ≈ 0,7 s, prandaj thellësia varet nga pajisja) dhe „Analizo lojën" (vlerëson çdo pozicion, shënon gabimet). Për Damath dhe Cheskers vlerësimi është vetëm material (e thënë në ndërfaqe). Nuk zëvendëson një motor profesional; i çaktivizuar në lojën në internet.
- **Sfida e përditshme** — një problem „gjej lëvizjen më të mirë" i gjeneruar **në mënyrë deterministe nga data** (i njëjtë për të gjithë në të njëjtën ditë, pa rrjet; kërkim me thellësi të fiksuar, jo me kohë); një shpjegim për lëvizjen e gabuar (ndryshimi i vlerësimit) dhe një varg ditësh të zgjidhura (lokal).
- **„❓ Pse nuk mund të lëviz?"** — prek një figurë ose një katror të palejuar dhe aplikacioni tregon pse (nuk është radha jote, figura është e kundërshtarit, ka kapje të detyrueshme, figura nuk ka lëvizje, lëvizja vazhdon një kapje të shumëfishtë etj.); buton dhe tasti `W`.
- **Loja me tastierë dhe njoftimet audio** — përzgjedhje dhe lëvizje me shigjeta/Enter në tabelë, tastet `L` (lëvizja e fundit), `S` (gjendja), `M` (figurat që mund të lëvizin), `W` (pse nuk mund të lëviz); njoftime në një rajon `aria-live` dhe, opsionalisht, me zë (Web Speech, nëse shfletuesi ka zë në gjuhën e faqes; përndryshe thotë shprehimisht se nuk është i disponueshëm).
- **Turne lokal Elo** — Unë, IA e lehtë/e mesme/e avancuar dhe persona të tjerë në të njëjtën tabelë, çdo lojtar kundër çdo tjetri (opsionalisht në shtëpi dhe në udhëtim); ndeshjet luhen në tabelë ose simulohen IA–IA me thellësi të fiksuar; klasifikimi dhe Elo rillogariten nga rezultatet; eksportim dhe importim JSON/CSV. Shkalla Elo është **e brendshme** për turneun, e pakrahasueshme me FIDE/FMJD.

Teste: `node tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar, 2 faqe për P2P, axe).

## Udhëzues i përdoruesit

1. Hap faqen dhe shfleto kartat; filtro me „Vetëm të luajtshmet" ose „Fillestarë", ose kërko me `/`.
2. Hap një fletë (përmbledhje, „Rregullat kryesore", „Fakte të shpejta", „Të lidhura").
3. Nëse varianti ka motor, shtyp „▶ Luaj lokalisht · kundër IA-së", zgjidh ngjyrën dhe nivelin.
4. Në tabelë shtyp një figurë, pastaj një katror të theksuar. Për kapje të shumëfishta vazhdo të shtypësh katrorët; sekuenca zbatohet kur përfundon.
5. Përdor „↶ Zhbëj", „💡 Ndihmë" ose „↺ Lojë e re"; „Mënyra e çlirët" e bën kapjen jo të detyrueshme.
6. Shkurtore: `/` fokuson kërkimin, `R` variant i rastësishëm, `B` filtri për fillestarë, `T` ndërron temën, `A` madhësinë e tekstit, `Esc` mbyll dritaren.
7. „⤓ Eksporto CSV" shkarkon listën; „⤓ Citoje (BibTeX)" ofron citimin.
8. „Rreth këtij atlasi →" shpjegon temën, motorët dhe kufizimet (motorë didaktikë, jo për analizë profesionale).

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësa me prefiksin `dff_` (tema, mënyra e lexueshme, variantet e eksploruara, një shënues i brendshëm) dhe `dff_r8_` (preferencat e njoftimeve/zërit, turneu, vargu ditor, cache e problemit ditor); kiti FFF shton kopje rezervë (eksportim/importim/fshirje) dhe dritaren „Transparenca" nga numri i versionit.
- **Rrjeti:** në kod nuk ka `fetch`, CDN apo burim të jashtëm (dalje e deklaruar: 0); i vetmi komunikim është loja opsionale me dy lojtarë, përmes WebRTC drejtpërdrejt mes dy lojtarëve, me sinjalizim manual (kodet që shkëmbeni) dhe, vetëm nëse vendosni një, një server STUN; aplikacioni deklaron „0 burime të jashtme", pa llogari dhe pa gjurmim. Lidhjet te Buy Me a Coffee, creativecommons.org ose alexio.tf janë hiperlidhje të thjeshta, që hapen vetëm me klikim.

## Ekzekutimi lokal / offline

Shkarko `index.html` dhe hape në një shfletues; nuk kërkon internet.

## Licenca

Licenca MIT — shih skedarin `LICENSE`. Kokja në `index.html` dhe teksti në ndërfaqe tregojnë të njëjtën licencë (një përmendje e mëparshme e „CC-BY-SA 4.0" në ndërfaqe u hoq gjatë auditimit, 2026-10-11, për të eliminuar kontradiktën).

## Historiku / Changelog

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracione, mbrojtje kundër clickjacking
- 1.2.3 — 2026-10-22: përsosje për celular dhe aksesueshmëri: teksti të paktën 12 px dhe zonat e prekjes të paktën 24 px. fokus i dukshëm i tastierës në çdo kontroll.
- 1.1.0 — 2026-10-14 (raundi 8, C1a): Tavolina e lojës — lojë P2P me dy lojtarë, analizues lokal, sfida e përditshme, „pse nuk mund të lëviz?", tastierë + njoftime audio, turne lokal Elo; kiti FFF (core, label, bundle, qr, p2p, tts) me `app.json`; CSP: `script-src` me hashe të rillogaritura (+ `blob:` si zakonisht për kitin); teste `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Raundi 7: tabela në temën e errët tani ka katrorë qartësisht të dallueshëm (kontrast ≈ 3:1) dhe figura të zeza me kontur të çelët; në Damath operatorët (+ − × ÷) dhe vlerat mbi figura, si dhe shkronjat e figurave në Cheskers, ishin shkruar me ~4,5 px dhe tani shkallëzohen me madhësinë e tabelës (≈ 13–22 px); titujt në dritare (Rregullat kryesore, Fakte të shpejta, Shkurtore etj.) janë `h3` (hierarki e saktë, axe `heading-order`); butoni „Luaj kundër IA-së" dhe përzgjedhësi „Të bardhat/Të zezat" respektojnë kontrastin në temën e çelët; tema e parazgjedhur ndjek `prefers-color-scheme` kur nuk ka zgjedhje të ruajtur.
- U shtua eksportimi i lojës aktuale (kopjim / .txt); CSP: `script-src` me hash SHA-256 (5 skriptë), pa `'unsafe-inline'`. Verifikuar: kërkimi i „englez" lë 6 karta të dukshme (numëruesi tregon „6 nga 37 zëra"; kartat në raftet e fshehura mbeten në DOM, por nuk shfaqen).
- Kërkimi injoron diakritikët, pranon disa fjalë (të gjitha duhet të shfaqen), rendit rezultatet me përputhjet në tituj së pari dhe fsheh raftet „Varianti i ditës / Thelbësoret / Ekzotikët" ndërsa kërkimi është aktiv; numëruesi tregon „N nga 37 zëra".
- Shiriti i kërkimit dhe filtrave është një pikë referimi `role="search"`, dhe widget-i i mbështetjes është `complementary`; axe-core: 0 shkelje në 1280 dhe 360 px.
- Analiza e lojës: që nga 1.1.0 ka një analizues të thjeshtë lokal (shih „Veçori të reja"); mbetet didaktik, jo për analizë profesionale.

## Markat tregtare

Emrat e lojërave janë emra tregtarë të mbajtësve të tyre, të përdorur në mënyrë përshkruese; projekti nuk është i lidhur me ta.

## Auditimi

Auditimi: 2026-10-10 — kontrolluar me Playwright dhe axe-core (WCAG 2.1 AA, të dy temat); verifikuar në kod: pa `fetch`/CDN. Korrigjuar: ngjyra e titujve të kartave (nuk trashëgonte ngjyrën e faqes në sisteme me temë të çelët), kontrasti në butonin aktiv në temën e çelët, një checkbox dekorativ i fokusueshëm.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacioni përmend Atlantykron, Editura Tornada dhe Centrul StrING.
