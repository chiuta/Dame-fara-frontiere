# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna; przegląd z 2026-10-27 uwzględniony (zob. CHANGELOG.md); ujednolicona lokalna gra wieloosobowa jest **planowana**, jeszcze niezaimplementowana · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

Atlas odmian warcabów z lokalnymi silnikami gry — w jednym pliku HTML.

**Aplikacja online:** https://chiuta.github.io/Dame-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Dame fără frontiere („Warcaby bez granic") to interaktywny atlas rodziny gier warcabowych (regionalnych, historycznych, ortogonalnych, fantastycznych), rozgrywanych na planszach o 64, 100 lub 144 polach. Każda odmiana ma kartę z zasadami i skróconymi informacjami, a odmiany z możliwością gry można rozegrać lokalnie przeciwko komputerowi. Aplikacja deklaruje się jako towarzysz projektu „Șah fără frontiere" („Szachy bez granic").

## Funkcje

- 25 odmian (międzynarodowe, angielskie, brazylijskie, rosyjskie, kanadyjskie, włoskie, hiszpańskie, portugalskie, czeskie, niemieckie, pool, zwykła odmiana rumuńska, tajskie, tureckie, fryzyjskie, ormiańskie, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, antywarcaby, międzynarodowe antywarcaby, warcaby diagonalne) oraz 12 haseł słownika (damka, bicie obowiązkowe, bicie większościowe, damka latająca, notacja numeryczna, FMJD, promocja itd.).
- Wyszukiwanie, sortowanie (kolejność zalecana, tytuł A→Z / Z→A, trudność rosnąco / malejąco), filtry „Tylko grywalne" i „Dla początkujących", „Odmiana dnia" (wybierana deterministycznie według daty), „Zaskocz mnie".
- Gra lokalna „Graj lokalnie · przeciw SI": wybierasz kolor (białe / czarne) i poziom (łatwy / średni / zaawansowany), z przyciskami „Nowa gra", „Cofnij", „Podpowiedź" i „Tryb swobodny" (bicie nieobowiązkowe).
- **Statystyki lokalne** przeciwko SI: wygrane / remisy / porażki, osobno dla każdej odmiany i każdego poziomu (łatwy/średni/zaawansowany), wyświetlane pod planszą. Przechowywane wyłącznie w `localStorage` na tym urządzeniu (z try/catch; aplikacja działa bez tego). Gry dla dwóch graczy, online, turniejowe i ćwiczenia nie są liczone.
- **Poziomy SI są rzeczywiste (zweryfikowane symulacją)**: `tools/niveluri-sim.mjs` rozgrywa 50 partii SI przeciw SI dla każdej pary (angielskie/rosyjskie/brazylijskie, na zmianę kolory): poziom średni pokonuje łatwy 50–0 (z=7,07), zaawansowany pokonuje łatwy 49–0 z 1 remisem (z=7). Dotyczy to tylko tych 3 odmian, nie jest gwarancją dla wszystkich odmian.
- „⧉ Kopiuj partię" i „⤓ Zapisz .txt" w oknie gry: nagłówek (odmiana, plansza, poziom, wynik) i ruchy w notacji współrzędnych (nie oficjalny PDN); generowane lokalnie.
- Silniki lokalne: ogólny parametryzowany, wieżowy (Bashni, Lasca), z wynikiem arytmetycznym (Damath) oraz hybryda szachy×warcaby (Cheskers), z przeszukiwaniem alfa-beta. Aplikacja ostrzega znakiem ⚠ o odmianach zaimplementowanych w przybliżeniu.
- Eksport listy do CSV i cytowanie w formacie BibTeX.
- Motyw jasny/ciemny, „czytelny" rozmiar tekstu.

## Nowe funkcje (1.1.0) — „Stół do gry"

Otwierają się przyciskiem „🎲 Gra dla dwóch · analiza · codziennie" (w oknie gry) lub „🎲 Stół do gry" (na stronie głównej), w oknie dialogowym z pięcioma kartami:

- **Gra dla dwóch osób przez FFF.p2p** — dwie osoby, WebRTC bezpośrednio między przeglądarkami, **bez serwera**: ręcznie wymieniacie dwa kody (kopiuj/wklej lub kod QR), po czym gra toczy się w trybie „lockstep": gospodarz (białe) zatwierdza i numeruje każdy ruch, gość (czarne) stosuje go dopiero po echu gospodarza; przy jakiejkolwiek rozbieżności cały stan jest wysyłany ponownie. Działa dla grywalnych odmian warcabów (odmianę wybiera gospodarz). Pasek „Gra online" z remisem / nową grą (propozycja + przyjęcie/odrzucenie), poddaniem i rozłączeniem; po rozłączeniu można kontynuować samotnie od bieżącej pozycji. **Ograniczenia:** symetryczne NAT-y (sieci mobilne/korporacyjne) nie mogą zostać przebyte bez STUN/TURN; można wpisać serwer STUN (opcjonalnie, domyślnie pusty) — wtedy publiczny adres IP trafia do tego serwera; przeciwnicy widzą nawzajem swoje adresy IP; przerwana gra nie jest wznawiana po przeładowaniu strony; nie ma czatu.
- **Analizator lokalny** — „Analizuj pozycję" (ocena w „bierkach", najlepszy ruch i ranking ruchów, przeszukiwanie alfa-beta z limitem czasu ≈ 0,7 s, więc głębokość zależy od urządzenia) i „Analizuj partię" (ocenia każdą pozycję, oznacza błędy). Dla Damath i Cheskers ocena uwzględnia wyłącznie materiał (zaznaczone w interfejsie). Nie zastępuje profesjonalnego silnika; wyłączony w grze online.
- **Codzienne wyzwanie** — zadanie „znajdź najlepszy ruch" generowane **deterministycznie na podstawie daty** (takie samo dla wszystkich w danym dniu, bez sieci; przeszukiwanie o stałej głębokości, nie ograniczone czasem); wyjaśnienie błędnego ruchu (różnica oceny) i seria rozwiązanych dni (lokalna).
- **„❓ Dlaczego nie mogę wykonać ruchu?"** — dotykasz bierki lub niedozwolonego pola, a aplikacja mówi dlaczego (to nie twoja kolej, bierka należy do przeciwnika, obowiązuje bicie, bierka nie ma ruchów, ruch kontynuuje bicie wielokrotne itd.); przycisk i klawisz `W`.
- **Gra z klawiatury i komunikaty dźwiękowe** — wybór i ruchy strzałkami/Enter na planszy, klawisze `L` (ostatni ruch), `S` (stan), `M` (bierki, które mogą się ruszyć), `W` (dlaczego nie mogę się ruszyć); komunikaty w regionie `aria-live` i, opcjonalnie, głosem (Web Speech, jeśli przeglądarka ma głos w języku strony; w przeciwnym razie wyraźnie informuje, że jest niedostępny).
- **Lokalny turniej Elo** — ja, SI łatwe/średnie/zaawansowane i inne osoby przy tej samej planszy, każdy z każdym (opcjonalnie mecz i rewanż); mecze rozgrywane są na planszy lub symulowane SI–SI ze stałą głębokością; tabela i Elo są przeliczane na podstawie wyników; eksport i import JSON/CSV. Skala Elo jest **wewnętrzna** dla turnieju, nieporównywalna z FIDE/FMJD.

Testy: `node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana, 2 strony dla P2P, axe).

## Instrukcja użytkownika

1. Otwórz stronę i przeglądaj karty; filtruj za pomocą „Tylko grywalne" lub „Dla początkujących" albo szukaj klawiszem `/`.
2. Otwórz kartę (podsumowanie, „Kluczowe zasady", „Skrócone informacje", „Powiązane").
3. Jeśli odmiana ma silnik, naciśnij „▶ Graj lokalnie · przeciw SI", wybierz kolor i poziom.
4. Na planszy naciśnij bierkę, a potem podświetlone pole. Przy biciu wielokrotnym naciskaj kolejne pola; sekwencja zostaje zastosowana po ukończeniu.
5. Użyj „↶ Cofnij", „💡 Podpowiedź" lub „↺ Nowa gra"; „Tryb swobodny" czyni bicie nieobowiązkowym.
6. Skróty: `/` aktywuje wyszukiwanie, `R` losowa odmiana, `B` filtr dla początkujących, `T` przełącza motyw, `A` rozmiar tekstu, `Esc` zamyka okno.
7. „⤓ Eksportuj CSV" pobiera listę; „⤓ Cytuj (BibTeX)" oferuje cytowanie.
8. „O tym atlasie →" wyjaśnia temat, silniki i ograniczenia (silniki dydaktyczne, nie do profesjonalnej analizy).

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucze z prefiksem `dff_` (motyw, tryb czytelny, zbadane odmiany, znacznik wewnętrzny) i `dff_r8_` (preferencje komunikatów/głosu, turniej, seria dzienna, pamięć podręczna zadania dnia); zestaw FFF dodaje kopię zapasową (eksport/import/usuwanie) i okno „Przejrzystość" od numeru wersji.
- **Sieć:** w kodzie nie ma `fetch`, CDN ani zasobu zewnętrznego (zadeklarowany ruch wychodzący: 0); jedyna komunikacja to opcjonalna gra dla dwóch osób, przez WebRTC bezpośrednio między dwoma graczami, z ręczną sygnalizacją (kody, które wymieniacie) i, tylko jeśli go podasz, serwerem STUN; aplikacja deklaruje „0 zasobów zewnętrznych", brak konta i brak śledzenia. Odnośniki do Buy Me a Coffee, creativecommons.org lub alexio.tf są zwykłymi hiperłączami, otwieranymi dopiero po kliknięciu.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz w przeglądarce; nie wymaga internetu.

## Licencja

Licencja MIT — zob. plik `LICENSE`. Nagłówek w `index.html` i tekst w interfejsie wskazują tę samą licencję (wcześniejsza wzmianka „CC-BY-SA 4.0" w interfejsie została usunięta podczas audytu 2026-10-11, aby wyeliminować sprzeczność).

## Historia / Changelog

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.2.3 — 2026-10-22: dopracowanie mobilne i dostępności: tekst co najmniej 12 px i obszary dotyku co najmniej 24 px. widoczny fokus klawiatury na każdej kontrolce.
- 1.1.0 — 2026-10-14 (runda 8, C1a): Stół do gry — gra P2P dla dwóch osób, analizator lokalny, codzienne wyzwanie, „dlaczego nie mogę wykonać ruchu?", klawiatura + komunikaty dźwiękowe, lokalny turniej Elo; zestaw FFF (core, label, bundle, qr, p2p, tts) z `app.json`; CSP: `script-src` z przeliczonymi skrótami (+ `blob:` jak zwykle dla zestawu); testy `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Runda 7: plansza w ciemnym motywie ma teraz wyraźnie odróżnialne pola (kontrast ≈ 3:1) i czarne bierki z jasnym obrysem; w Damath operatory (+ − × ÷) i wartości na bierkach, a także litery bierek w Cheskers, były zapisane czcionką ~4,5 px i są teraz skalowane wraz z rozmiarem planszy (≈ 13–22 px); nagłówki w oknach (Kluczowe zasady, Skrócone informacje, Skróty itd.) to `h3` (poprawna hierarchia, axe `heading-order`); przycisk „Graj przeciw SI" i selektor „Białe/Czarne" zachowują kontrast w jasnym motywie; domyślny motyw podąża za `prefers-color-scheme`, gdy nie ma zapisanego wyboru.
- Dodano eksport bieżącej partii (kopiuj / .txt); CSP: `script-src` według skrótu SHA-256 (5 skryptów), bez `'unsafe-inline'`. Zweryfikowano: wyszukanie „englez" pozostawia widoczne 6 kart (licznik pokazuje „6 z 37 wpisów"; karty w ukrytych półkach pozostają w DOM, ale nie są wyświetlane).
- Wyszukiwanie ignoruje znaki diakrytyczne, przyjmuje kilka słów (wszystkie muszą wystąpić), porządkuje wyniki z dopasowaniami w tytułach na początku i ukrywa półki „Odmiana dnia / Podstawy / Egzotyczne", gdy wyszukiwanie jest aktywne; licznik pokazuje „N z 37 wpisów".
- Pasek wyszukiwania i filtrów jest punktem orientacyjnym `role="search"`, a widżet wsparcia — `complementary`; axe-core: 0 naruszeń przy 1280 i 360 px.
- Analiza partii: od 1.1.0 jest prosty analizator lokalny (zob. „Nowe funkcje"); pozostaje dydaktyczny, nie do profesjonalnej analizy.

## Znaki towarowe

Nazwy gier są nazwami handlowymi ich właścicieli, używanymi opisowo; projekt nie jest z nimi powiązany.

## Audyt

Audyt: 2026-10-10 — sprawdzono za pomocą Playwright i axe-core (WCAG 2.1 AA, oba motywy); zweryfikowano w kodzie: brak `fetch`/CDN. Poprawiono: kolor tytułów kart (nie dziedziczył koloru strony w systemach z jasnym motywem), kontrast na aktywnym przycisku w jasnym motywie, dekoracyjne aktywne pole wyboru.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja wspomina Atlantykron, Editura Tornada i Centrul StrING.
