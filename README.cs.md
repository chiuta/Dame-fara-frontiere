# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní; revize z 2026-10-27 provedena (viz CHANGELOG.md); jednotná lokální hra pro více hráčů je **plánována**, dosud neimplementována · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas variant dámy s lokálními herními enginy — v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/Dame-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Dame fără frontiere („Dáma bez hranic“) je interaktivní atlas rodiny her typu dáma (regionální, historické, ortogonální, fantazijní) na deskách o 64, 100 nebo 144 polích. Každá varianta má kartu s pravidly a stručnými údaji a hratelné varianty lze hrát lokálně proti počítači. Aplikace se hlásí jako doprovodná k projektu „Șah fără frontiere“ („Šachy bez hranic“).

## Funkce

- 25 variant (mezinárodní, anglická, brazilská, ruská, kanadská, italská, španělská, portugalská, česká, německá, pool, obvyklá rumunská varianta, thajská, turecká, fríská, arménská, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, antidáma, mezinárodní antidáma, diagonální dáma) a 12 hesel lexikonu (král, povinné braní, braní většiny, létající král, číselná notace, FMJD, proměna atd.).
- Vyhledávání, řazení (doporučené pořadí, název A→Z / Z→A, obtížnost vzestupně / sestupně), filtry „Jen hratelné“ a „Začátečníci“, „Varianta dne“ (vybírá se deterministicky podle data), „Překvap mě“.
- Lokální hra „Hrát lokálně · proti AI“: vyberete si barvu (bílé / černé) a úroveň (snadná / střední / pokročilá), s tlačítky „Nová hra“, „Zpět“, „Nápověda“ a „Uvolněný režim“ (nepovinné braní).
- **Lokální statistiky** proti AI: výhry / remízy / prohry, zvlášť podle varianty a podle úrovně (snadná/střední/pokročilá), zobrazené pod deskou. Ukládají se pouze do `localStorage` na tomto zařízení (s try/catch; aplikace funguje i bez něj). Hry pro dva hráče, online hry, turnajové hry a cvičení se nezapočítávají.
- **Úrovně AI jsou skutečné (ověřeno simulací)**: `tools/niveluri-sim.mjs` hraje 50 partií AI proti AI na dvojici (anglická/ruská/brazilská, střídání barev): střední porazí snadnou 50–0 (z=7.07), pokročilá porazí snadnou 49–0 s 1 remízou (z=7). Týká se to jen těchto 3 variant, není to záruka pro všechny varianty.
- „⧉ Kopírovat partii“ a „⤓ Uložit .txt“ v okně hry: záhlaví (varianta, deska, úroveň, výsledek) a tahy v souřadnicové notaci (není oficiální PDN); generuje se lokálně.
- Lokální enginy: obecný parametrizovaný, věžový (Bashni, Lasca), s aritmetickým skóre (Damath) a hybrid šachů a dámy (Cheskers), s prohledáváním alfa-beta. Aplikace pomocí ⚠ upozorňuje na varianty implementované přibližně.
- Export seznamu do CSV a citace ve formátu BibTeX.
- Světlé/tmavé téma, „čitelná“ velikost textu.

## Nové funkce (1.1.0) — „Herní stůl“

Otevírají se tlačítkem „🎲 Hra pro dva · analýza · denně“ (v okně hry) nebo „🎲 Herní stůl“ (na hlavní stránce), v dialogu s pěti kartami:

- **Hra pro dva přes FFF.p2p** — dva lidé, WebRTC přímo mezi prohlížeči, **bez serveru**: ručně si vyměníte dva kódy (kopírování/vložení nebo QR kód), poté hra běží v režimu „lockstep“: hostitel (bílý) ověřuje a čísluje každý tah, host (černý) jej použije až po ozvěně hostitele; při jakékoli odchylce se znovu pošle celý stav. Funguje pro hratelné varianty dámy (variantu vybíráte u hostitele). Lišta „Online hra“ s remízou / novou hrou (nabídka + přijetí/odmítnutí), vzdáním se a odpojením; po odpojení můžete pokračovat sami z aktuální pozice. **Omezení:** symetrické NAT (mobilní/firemní sítě) nelze překonat bez STUN/TURN; lze vyplnit server STUN (volitelně, ve výchozím stavu prázdné) — pak se veřejná IP adresa dostane na tento server; soupeři vidí IP adresu toho druhého; přerušená hra se po opětovném načtení stránky neobnoví; neexistuje chat.
- **Lokální analyzátor** — „Analyzovat pozici“ (hodnocení v „kamenech“, nejlepší tah a pořadí tahů, prohledávání alfa-beta s časovým limitem ≈ 0,7 s, takže hloubka závisí na zařízení) a „Analyzovat partii“ (ohodnotí každou pozici, označí chyby). U Damath a Cheskers je hodnocení pouze materiální (uvedeno v rozhraní). Nenahrazuje profesionální engine; v online hře je vypnut.
- **Denní výzva** — úloha „najdi nejlepší tah“ generovaná **deterministicky z data** (stejná pro všechny ve stejný den, bez sítě; prohledávání s pevnou hloubkou, nikoli podle času); vysvětlení chybného tahu (rozdíl hodnocení) a série vyřešených dnů (lokálně).
- **„❓ Proč se nemohu pohnout?“** — klepnete na kámen nebo nepovolené pole a aplikace řekne proč (nejste na tahu, kámen patří soupeři, existuje povinné braní, kámen nemá tahy, tah pokračuje ve vícenásobném braní atd.); tlačítko a klávesa `W`.
- **Hra z klávesnice a zvuková oznámení** — výběr a tahy šipkami/Enter na desce, klávesy `L` (poslední tah), `S` (stav), `M` (kameny, které se mohou pohnout), `W` (proč se nemohu pohnout); oznámení v oblasti `aria-live` a volitelně hlas (Web Speech, pokud má prohlížeč hlas v jazyce stránky; jinak výslovně oznámí, že není dostupný).
- **Lokální turnaj Elo** — já, snadná/střední/pokročilá AI a další lidé u téže desky, každý s každým (volitelně doma a venku); zápasy se hrají na desce nebo se simulují AI–AI s pevnou hloubkou; tabulka a Elo se přepočítávají z výsledků; export a import JSON/CSV. Škála Elo je **interní** pro turnaj, není srovnatelná s FIDE/FMJD.

Testy: `node tests/fff-r8.test.mjs` (Playwright, síť zablokována, 2 stránky pro P2P, axe).

## Uživatelská příručka

1. Otevřete stránku a procházejte karty; filtrujte pomocí „Jen hratelné“ nebo „Začátečníci“, nebo vyhledávejte pomocí `/`.
2. Otevřete kartu (shrnutí, „Klíčová pravidla“, „Stručné údaje“, „Související“).
3. Pokud má varianta engine, stiskněte „▶ Hrát lokálně · proti AI“, vyberte barvu a úroveň.
4. Na desce stiskněte kámen, poté zvýrazněné pole. U vícenásobného braní stiskejte pole dál; posloupnost se uplatní po dokončení.
5. Použijte „↶ Zpět“, „💡 Nápověda“ nebo „↺ Nová hra“; „Uvolněný režim“ činí braní nepovinným.
6. Zkratky: `/` přesune kurzor na vyhledávání, `R` náhodná varianta, `B` filtr pro začátečníky, `T` přepíná téma, `A` velikost textu, `Esc` zavře okno.
7. „⤓ Exportovat CSV“ stáhne seznam; „⤓ Citovat (BibTeX)“ nabízí citaci.
8. „O tomto atlasu →“ vysvětluje téma, enginy a omezení (didaktické enginy, ne pro profesionální analýzu).

## Soukromí a síť

- **Lokální úložiště:** `localStorage`, klíče s předponou `dff_` (téma, čitelný režim, prozkoumané varianty, interní značka) a `dff_r8_` (předvolby oznámení/hlasu, turnaj, denní série, mezipaměť denní úlohy); sada FFF přidává zálohu (export/import/smazání) a okno „Transparentnost“ od čísla verze.
- **Síť:** v kódu není žádný `fetch`, CDN ani externí zdroj (deklarovaný výstup: 0); jediná komunikace je volitelná hra pro dva, přes WebRTC přímo mezi dvěma hráči, s ruční signalizací (kódy, které si vyměňujete) a, pouze pokud jej zadáte, se serverem STUN; aplikace uvádí „0 externích zdrojů“, žádný účet a žádné sledování. Odkazy na Buy Me a Coffee, creativecommons.org nebo alexio.tf jsou obyčejné hypertextové odkazy, otevírají se pouze kliknutím.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; nevyžaduje internet.

## Licence

Licence MIT — viz soubor `LICENSE`. Záhlaví v `index.html` a text v rozhraní uvádějí stejnou licenci (dřívější zmínka „CC-BY-SA 4.0“ v rozhraní byla během auditu, 2026-10-11, odstraněna, aby se odstranil rozpor).

## Historie / Seznam změn

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.2.3 — 2026-10-22: doladění pro mobily a přístupnost: text alespoň 12 px a dotykové plochy alespoň 24 px. viditelné zaměření klávesnice na každém ovládacím prvku.
- 1.1.0 — 2026-10-14 (kolo 8, C1a): Herní stůl — P2P hra pro dva, lokální analyzátor, denní výzva, „proč se nemohu pohnout?“, klávesnice + zvuková oznámení, lokální turnaj Elo; sada FFF (core, label, bundle, qr, p2p, tts) s `app.json`; CSP: `script-src` s přepočítanými hashi (+ `blob:` jako obvykle pro sadu); testy `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Kolo 7: deska v tmavém tématu má nyní jasně odlišená pole (kontrast ≈ 3:1) a černé kameny se světlým obrysem; v Damath byly operátory (+ − × ÷) a hodnoty na kamenech, stejně jako písmena figur v Cheskers, psány velikostí ~4,5 px a nyní se škálují podle velikosti desky (≈ 13–22 px); nadpisy v oknech (Klíčová pravidla, Stručné údaje, Zkratky atd.) jsou `h3` (správná hierarchie, axe `heading-order`); tlačítko „Hrát proti AI“ a přepínač „Bílé/Černé“ dodržují kontrast ve světlém tématu; výchozí téma sleduje `prefers-color-scheme`, když není uložena volba.
- Přidán export aktuální partie (kopírování / .txt); CSP: `script-src` podle hashe SHA-256 (5 skriptů), bez `'unsafe-inline'`. Ověřeno: vyhledávání „englez“ nechává viditelných 6 karet (počítadlo ukazuje „6 z 37 položek“; karty ve skrytých policích zůstávají v DOM, ale nezobrazují se).
- Vyhledávání ignoruje diakritiku, přijímá více slov (musí se vyskytnout všechna), řadí výsledky se shodou v názvu na první místa a skrývá police „Varianta dne / Základy / Exotika“, dokud je vyhledávání aktivní; počítadlo ukazuje „N z 37 položek“.
- Lišta vyhledávání a filtrů je orientační bod `role="search"` a widget podpory je `complementary`; axe-core: 0 porušení při 1280 a 360 px.
- Analýza partie: od 1.1.0 existuje jednoduchý lokální analyzátor (viz „Nové funkce“); zůstává didaktický, ne pro profesionální analýzu.

## Ochranné známky

Názvy her jsou obchodní názvy jejich držitelů, používané popisně; projekt s nimi není nijak spojen.

## Audit

Audit: 2026-10-10 — zkontrolováno pomocí Playwright a axe-core (WCAG 2.1 AA, obě témata); ověřeno v kódu: žádný `fetch`/CDN. Opraveno: barva nadpisů karet (nedědila barvu stránky v systémech se světlým tématem), kontrast na aktivním tlačítku ve světlém tématu, dekorativní zaostřitelné zaškrtávací políčko.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace zmiňuje Atlantykron, Editura Tornada a Centrul StrING.
