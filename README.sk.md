# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Naposledy aktualizované:** 2026-11-22

**Stav:** stabilná; revízia z 2026-10-27 uplatnená (pozri CHANGELOG.md); jednotná lokálna hra pre viacerých hráčov je **plánovaná**, zatiaľ neimplementovaná · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas variantov dámy s lokálnymi hernými enginmi — v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/Dame-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Dame fără frontiere („Dáma bez hraníc“) je interaktívny atlas rodiny hier typu dáma (regionálne, historické, ortogonálne, fantazijné) na doskách s 64, 100 alebo 144 poľami. Každý variant má kartu s pravidlami a stručnými údajmi a hrateľné varianty sa dajú hrať lokálne proti počítaču. Aplikácia sa hlási ako spoločník projektu „Șah fără frontiere“ („Šach bez hraníc“).

## Funkcie

- 25 variantov (medzinárodná, anglická, brazílska, ruská, kanadská, talianska, španielska, portugalská, česká, nemecká, pool, bežný rumunský variant, thajská, turecká, fríska, arménska, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, antidáma, medzinárodná antidáma, diagonálna dáma) a 12 hesiel lexikónu (kráľ, povinné branie, branie väčšiny, lietajúci kráľ, číselná notácia, FMJD, premena atď.).
- Vyhľadávanie, triedenie (odporúčané poradie, názov A→Z / Z→A, obtiažnosť vzostupne / zostupne), filtre „Len hrateľné“ a „Začiatočníci“, „Variant dňa“ (vyberá sa deterministicky podľa dátumu), „Prekvap ma“.
- Lokálna hra „Hrať lokálne · proti AI“: vyberiete si farbu (biela / čierna) a úroveň (ľahká / stredná / pokročilá), s tlačidlami „Nová hra“, „Späť“, „Rada“ a „Uvoľnený režim“ (nepovinné branie).
- **Lokálne štatistiky** proti AI: výhry / remízy / prehry, osobitne podľa variantu a podľa úrovne (ľahká/stredná/pokročilá), zobrazené pod doskou. Ukladajú sa iba do `localStorage` na tomto zariadení (s try/catch; aplikácia funguje aj bez neho). Hry pre dvoch hráčov, online hry, turnajové hry a cvičenia sa nezapočítavajú.
- **Úrovne AI sú skutočné (overené simuláciou)**: `tools/niveluri-sim.mjs` hrá 50 partií AI proti AI na dvojicu (anglická/ruská/brazílska, striedanie farieb): stredná porazí ľahkú 50–0 (z=7.07), pokročilá porazí ľahkú 49–0 s 1 remízou (z=7). Týka sa to len týchto 3 variantov, nie je to záruka pre všetky varianty.
- „⧉ Kopírovať partiu“ a „⤓ Uložiť .txt“ v okne hry: hlavička (variant, doska, úroveň, výsledok) a ťahy v súradnicovej notácii (nie oficiálny PDN); generuje sa lokálne.
- Lokálne enginy: všeobecný parametrizovaný, vežový (Bashni, Lasca), s aritmetickým skóre (Damath) a hybrid šachu a dámy (Cheskers), s prehľadávaním alfa-beta. Aplikácia pomocou ⚠ upozorňuje na varianty implementované približne.
- Export zoznamu do CSV a citácia vo formáte BibTeX.
- Svetlá/tmavá téma, „čitateľná“ veľkosť textu.

## Nové funkcie (1.1.0) — „Herný stôl“

Otvárajú sa tlačidlom „🎲 Hra pre dvoch · analýza · denne“ (v okne hry) alebo „🎲 Herný stôl“ (na hlavnej stránke), v dialógu s piatimi kartami:

- **Hra pre dvoch cez FFF.p2p** — dvaja ľudia, WebRTC priamo medzi prehliadačmi, **bez servera**: ručne si vymeníte dva kódy (kopírovanie/vloženie alebo QR kód), potom hra beží v režime „lockstep“: hostiteľ (biely) overuje a čísluje každý ťah, hosť (čierny) ho použije až po ozvene od hostiteľa; pri akejkoľvek odchýlke sa znova pošle celý stav. Funguje pre hrateľné varianty dámy (variant si vyberiete na hostiteľovi). Lišta „Online hra“ s remízou / novou hrou (ponuka + prijatie/odmietnutie), vzdaním sa a odpojením; po odpojení môžete pokračovať sami z aktuálnej pozície. **Obmedzenia:** symetrické NAT (mobilné/firemné siete) sa nedajú prekonať bez STUN/TURN; dá sa vyplniť server STUN (voliteľné, predvolene prázdne) — vtedy sa verejná adresa IP dostane na tento server; súperi vidia IP adresu toho druhého; prerušená hra sa po opätovnom načítaní stránky neobnoví; neexistuje chat.
- **Lokálny analyzátor** — „Analyzovať pozíciu“ (hodnotenie v „kameňoch“, najlepší ťah a poradie ťahov, prehľadávanie alfa-beta s časovým limitom ≈ 0,7 s, takže hĺbka závisí od zariadenia) a „Analyzovať partiu“ (ohodnotí každú pozíciu, označí chyby). Pri Damath a Cheskers je hodnotenie iba materiálové (uvedené v rozhraní). Nenahrádza profesionálny engine; v online hre je vypnutý.
- **Denná výzva** — úloha „nájdi najlepší ťah“ generovaná **deterministicky z dátumu** (rovnaká pre všetkých v ten istý deň, bez siete; prehľadávanie s pevnou hĺbkou, nie podľa času); vysvetlenie nesprávneho ťahu (rozdiel hodnotenia) a séria vyriešených dní (lokálne).
- **„❓ Prečo sa nemôžem pohnúť?“** — ťuknete na kameň alebo nepovolené pole a aplikácia povie prečo (nie ste na ťahu, kameň patrí súperovi, existuje povinné branie, kameň nemá ťahy, ťah pokračuje v násobnom braní atď.); tlačidlo a kláves `W`.
- **Hra z klávesnice a zvukové oznamy** — výber a ťahy šípkami/Enter na doske, klávesy `L` (posledný ťah), `S` (stav), `M` (kamene, ktoré sa môžu pohnúť), `W` (prečo sa nemôžem pohnúť); oznamy v oblasti `aria-live` a voliteľne hlas (Web Speech, ak prehliadač má hlas v jazyku stránky; inak výslovne oznámi, že nie je dostupný).
- **Lokálny turnaj Elo** — ja, ľahká/stredná/pokročilá AI a ďalší ľudia pri tej istej doske, každý s každým (voliteľne doma a vonku); zápasy sa hrajú na doske alebo sa simulujú AI–AI s pevnou hĺbkou; tabuľka a Elo sa prepočítavajú z výsledkov; export a import JSON/CSV. Škála Elo je **interná** pre turnaj, nie je porovnateľná s FIDE/FMJD.

Testy: `node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná, 2 stránky pre P2P, axe).

## Používateľská príručka

1. Otvorte stránku a prezerajte karty; filtrujte pomocou „Len hrateľné“ alebo „Začiatočníci“, alebo vyhľadávajte pomocou `/`.
2. Otvorte kartu (zhrnutie, „Kľúčové pravidlá“, „Stručné údaje“, „Súvisiace“).
3. Ak má variant engine, stlačte „▶ Hrať lokálne · proti AI“, vyberte farbu a úroveň.
4. Na doske stlačte kameň, potom zvýraznené pole. Pri násobnom braní stláčajte polia ďalej; postupnosť sa uplatní po dokončení.
5. Použite „↶ Späť“, „💡 Rada“ alebo „↺ Nová hra“; „Uvoľnený režim“ robí branie nepovinným.
6. Skratky: `/` presunie kurzor na vyhľadávanie, `R` náhodný variant, `B` filter pre začiatočníkov, `T` prepína tému, `A` veľkosť textu, `Esc` zatvára okno.
7. „⤓ Exportovať CSV“ stiahne zoznam; „⤓ Citovať (BibTeX)“ ponúka citáciu.
8. „O tomto atlase →“ vysvetľuje tému, enginy a obmedzenia (didaktické enginy, nie na profesionálnu analýzu).

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúče s predponou `dff_` (téma, čitateľný režim, preskúmané varianty, interná značka) a `dff_r8_` (predvoľby oznamov/hlasu, turnaj, denná séria, vyrovnávacia pamäť dennej úlohy); sada FFF pridáva zálohu (export/import/odstránenie) a okno „Transparentnosť“ od čísla verzie.
- **Sieť:** v kóde nie je žiadny `fetch`, CDN ani externý zdroj (deklarovaný výstup: 0); jediná komunikácia je voliteľná hra pre dvoch, cez WebRTC priamo medzi dvoma hráčmi, s ručnou signalizáciou (kódy, ktoré si vymieňate) a, iba ak ho zadáte, so serverom STUN; aplikácia uvádza „0 externých zdrojov“, žiadny účet a žiadne sledovanie. Odkazy na Buy Me a Coffee, creativecommons.org alebo alexio.tf sú obyčajné hypertextové odkazy, otvárajú sa len kliknutím.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači; nevyžaduje internet.

## Licencia

Licencia MIT — pozri súbor `LICENSE`. Hlavička v `index.html` a text v rozhraní uvádzajú rovnakú licenciu (skoršia zmienka „CC-BY-SA 4.0“ v rozhraní bola počas auditu, 2026-10-11, odstránená, aby sa odstránil rozpor).

## História / Zoznam zmien

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.2.3 — 2026-10-22: doladenie pre mobily a prístupnosť: text aspoň 12 px a dotykové plochy aspoň 24 px. viditeľné zameranie klávesnice na každom ovládacom prvku.
- 1.1.0 — 2026-10-14 (kolo 8, C1a): Herný stôl — P2P hra pre dvoch, lokálny analyzátor, denná výzva, „prečo sa nemôžem pohnúť?“, klávesnica + zvukové oznamy, lokálny turnaj Elo; sada FFF (core, label, bundle, qr, p2p, tts) s `app.json`; CSP: `script-src` s prepočítanými hashmi (+ `blob:` ako zvyčajne pre sadu); testy `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Kolo 7: doska v tmavej téme má teraz jasne odlíšené polia (kontrast ≈ 3:1) a čierne kamene so svetlým obrysom; v Damath operátory (+ − × ÷) a hodnoty na kameňoch, ako aj písmená figúr v Cheskers boli napísané veľkosťou ~4,5 px a teraz sa škálujú podľa veľkosti dosky (≈ 13–22 px); nadpisy v oknách (Kľúčové pravidlá, Stručné údaje, Skratky atď.) sú `h3` (správna hierarchia, axe `heading-order`); tlačidlo „Hrať proti AI“ a prepínač „Biela/Čierna“ dodržiavajú kontrast vo svetlej téme; predvolená téma sleduje `prefers-color-scheme`, keď nie je uložená voľba.
- Pridaný export aktuálnej partie (kopírovanie / .txt); CSP: `script-src` podľa hashu SHA-256 (5 skriptov), bez `'unsafe-inline'`. Overené: vyhľadávanie „englez“ necháva viditeľných 6 kariet (počítadlo ukazuje „6 z 37 položiek“; karty v skrytých policiach zostávajú v DOM, ale nezobrazujú sa).
- Vyhľadávanie ignoruje diakritiku, prijíma viac slov (musia sa vyskytnúť všetky), radí výsledky so zhodou v názve na prvé miesta a skrýva police „Variant dňa / Základy / Exotika“, kým je vyhľadávanie aktívne; počítadlo ukazuje „N z 37 položiek“.
- Lišta vyhľadávania a filtrov je orientačný bod `role="search"` a widget podpory je `complementary`; axe-core: 0 porušení pri 1280 a 360 px.
- Analýza partie: od 1.1.0 existuje jednoduchý lokálny analyzátor (pozri „Nové funkcie“); zostáva didaktický, nie na profesionálnu analýzu.

## Ochranné známky

Názvy hier sú obchodné názvy ich držiteľov, používané opisne; projekt s nimi nie je nijako spojený.

## Audit

Audit: 2026-10-10 — skontrolované pomocou Playwright a axe-core (WCAG 2.1 AA, obe témy); overené v kóde: žiadny `fetch`/CDN. Opravené: farba nadpisov kariet (nededila farbu stránky v systémoch so svetlou témou), kontrast na aktívnom tlačidle vo svetlej téme, dekoratívne zaostriteľné políčko.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia spomína Atlantykron, Editura Tornada a Centrul StrING.
