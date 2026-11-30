# Dame fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** die 22 mensis Novembris anni 2026

**Status:** stabilis; recensio diei 2026-10-27 adhibita (vide CHANGELOG.md); lusus localis plurium lusorum unificatus **destinatur**, nondum perfectus est · **Sine retiaculo:** plenus (nullae petitiones retis)

Linguae interfaciei: **Romanica, Anglica, Gallica, Italica, Hispanica, Lusitana (PT), Germanica, Hungarica**

Atlas varietatum ludi latrunculorum, cum machinis ludendi localibus — in uno tantum fasciculo HTML.

**Applicatio viva:** https://chiuta.github.io/Dame-fara-frontiere/

![Imago tabulae](screenshot.en.png)

## Quid sit

Dame fără frontiere („Latrunculi sine finibus") est atlas interactivus familiae ludorum latrunculorum (regionalium, historicorum, orthogonalium, fabulosorum), in tabulis 64, 100 vel 144 quadratorum. Quaevis varietas paginam habet cum regulis et notitiis brevibus, et varietates quae ludi possunt localiter contra computatrum ludi possunt. Applicatio se comitem esse proiecti „Șah fără frontiere" („Scacci sine finibus") profitetur.

## Facultates

- 25 varietates (internationalis, Anglica, Brasiliana, Russica, Canadensis, Italica, Hispanica, Lusitana, Bohemica, Germanica, pool, varietas Romanica usitata, Thaiensis, Turcica, Frisica, Armeniaca, Dameo, Croda, Lasca, Bashni, Cheskers, Damath, contra-latrunculi, contra-latrunculi internationales, latrunculi diagonales) et 12 lemmata lexici (rex, captura necessaria, captura maioritatis, rex volans, notatio numerica, FMJD, promotio etc.).
- Quaestio, ordinatio (ordo commendatus, titulus A→Z / Z→A, difficultas crescens / decrescens), filtra „Tantum quae ludi possunt" et „Incipientes", „Varietas diei" (ex die certa ratione electa), „Mirare me".
- Lusus localis „Ludere localiter · contra IA": colorem eligis (albi / nigri) et gradum (facilis / medius / provectus), cum „Novus lusus", „Retrahere", „Indicium" et „Modus remissus" (captura non necessaria).
- **Statistica localis** contra IA: victoriae / paria / clades, separatim pro quaque varietate et pro quoque gradu (facilis/medius/provectus), sub tabula ostensa. Tantum in `localStorage` huius instrumenti servatur (cum try/catch; applicatio sine eo quoque operatur). Lusus duorum lusorum, in rete, certaminis et exercitationes non numerantur.
- **Gradus IA veri sunt (simulatione comprobati)**: `tools/niveluri-sim.mjs` quinquaginta partes IA contra IA pro quoque pari ludit (Anglica/Russica/Brasiliana, coloribus alternantibus): medius facilem vincit 50–0 (z=7,07), provectus facilem vincit 49–0 cum 1 pari (z=7). Hoc ad illas tantum 3 varietates pertinet, non est cautio pro omnibus varietatibus.
- „⧉ Partem copiare" et „⤓ Servare .txt" in fenestra ludi: caput (varietas, tabula, gradus, eventus) et motus in notatione coordinatarum (non PDN officialis); localiter generantur.
- Machinae locales: generalis parametris instructa, turribus nixa (Bashni, Lasca), puncto arithmetico (Damath) et hybrida scacci×latrunculorum (Cheskers), cum quaestione alpha-beta. Applicatio signo ⚠ monet de varietatibus ad similitudinem tantum perfectis.
- Exportatio indicis in CSV et citatio BibTeX.
- Thema clarum/obscurum, magnitudo textus „legibilis".

## Facultates novae (1.1.0) — „Mensa ludi"

Aperiuntur ex puncto „🎲 Lusus duorum · analysis · cotidianus" (in fenestra ludi) vel „🎲 Mensa ludi" (in pagina principali), in dialogo cum quinque tabulis:

- **Lusus duorum per FFF.p2p** — duo homines, WebRTC directe inter navigatra, **sine servitore**: duos codices manu permutatis (copiare/inserere vel codex QR), deinde lusus in „lockstep" procedit: hospes (albi) singulos motus comprobat et numerat, hospitatus (nigri) eum non nisi post echo hospitis adhibet; in omni discrepantia status totus iterum mittitur. Operatur pro varietatibus latrunculorum quae ludi possunt (varietatem hospes eligit). Vitta „Lusus in rete" cum pari / novo ludo (oblatio + accipere/recusare), deditione et disiunctione; post disiunctionem solus ex positione praesenti pergere potes. **Limites:** NAT symmetrici (retia mobilia/societatum) sine STUN/TURN transiri non possunt; servitor STUN inscribi potest (optio, sponte vacuus) — tum inscriptio IP publica ad illum servitorem pervenit; adversarii inscriptionem IP alter alterius vident; lusus interruptus post paginam recarcatam non reprehenditur; colloquium non est.
- **Instrumentum analyticum locale** — „Positionem analysare" (aestimatio in „calculis", optimus motus et ordo motuum, quaestio alpha-beta cum termino temporis ≈ 0,7 s, itaque altitudo ab instrumento pendet) et „Partem analysare" (omnem positionem aestimat, errores notat). Pro Damath et Cheskers aestimatio materiae tantum est (in interfacie dictum). Machinam professionalem non substituit; in ludo in rete exstinctus est.
- **Provocatio cotidiana** — problema „inveni optimum motum" **ex die certa ratione** generatum (idem omnibus eodem die, sine rete; quaestio altitudinis fixae, non temporis); explicatio de motu errato (differentia aestimationis) et series dierum solutorum (localis).
- **„❓ Cur movere non possum?"** — calculum vel quadratum non permissum tangis et applicatio dicit cur (non est tua vicis, calculus adversarii est, captura necessaria est, calculus motus non habet, motus multiplicem capturam continuat etc.); punctum et clavis `W`.
- **Ludus clavibus et nuntii sonori** — selectio et motus sagittis/Enter in tabula, claves `L` (ultimus motus), `S` (status), `M` (calculi qui moveri possunt), `W` (cur movere non possum); nuntii in regione `aria-live` et, optione, voce (Web Speech, si navigatrum vocem in lingua paginae habet; alioqui aperte dicit non praesto esse).
- **Certamen Elo locale** — ego, IA facilis/media/provecta et aliae personae ad eandem tabulam, omnes cum omnibus (optione domi et foris); certamina in tabula ludi vel IA–IA altitudine fixa simulari possunt; tabula classium et Elo ex eventibus recalculantur; exportatio et importatio JSON/CSV. Scala Elo **interna** certamini est, cum FIDE/FMJD comparari non potest.

Probationes: `node tests/fff-r8.test.mjs` (Playwright, rete clausum, 2 paginae pro P2P, axe).

## Manuale usoris

1. Paginam aperi et tabellas percurre; filtra per „Tantum quae ludi possunt" vel „Incipientes", aut quaere per `/`.
2. Paginam varietatis aperi (summarium, „Regulae principales", „Notitiae breves", „Conexa").
3. Si varietas machinam habet, preme „▶ Ludere localiter · contra IA", elige colorem et gradum.
4. In tabula calculum preme, deinde quadratum illustratum. Pro captura multiplici quadrata premere perge; series perfecta adhibetur.
5. Utere „↶ Retrahere", „💡 Indicium" vel „↺ Novus lusus"; „Modus remissus" capturam non necessariam facit.
6. Compendia: `/` quaestionem focat, `R` varietas fortuita, `B` filtrum incipientium, `T` thema mutat, `A` magnitudinem textus, `Esc` fenestram claudit.
7. „⤓ Exportare CSV" indicem deponit; „⤓ Citare (BibTeX)" citationem offert.
8. „De hoc atlante →" thema, machinas et limites explicat (machinae didacticae, non ad analysin professionalem).

## Secretum et rete

- **Repositorium locale:** `localStorage`, claves cum praefixo `dff_` (thema, modus legibilis, varietates exploratae, signum internum) et `dff_r8_` (praeferentiae nuntiorum/vocis, certamen, series cotidiana, cella problematis cotidiani); instrumentarium FFF addit exemplar subsidiarium (exportatio/importatio/deletio) et fenestram „Perspicuitas" a numero versionis.
- **Rete:** in codice nullum `fetch`, CDN neque subsidium externum est (egressus declaratus: 0); sola communicatio est lusus duorum optionalis, per WebRTC directe inter duos lusores, cum significatione manuali (codices quos permutatis) et, tantum si unum inscribis, servitore STUN; applicatio „0 subsidia externa", nullam rationem et nullam investigationem profitetur. Nexus ad Buy Me a Coffee, creativecommons.org vel alexio.tf nexus simplices sunt, non nisi pressi aperti.

## Currere localiter / sine retiaculo

`index.html` depone et in navigatro aperi; interrete non eget.

## Licentia

Licentia MIT — vide fasciculum `LICENSE`. Caput in `index.html` et textus in interfacie eandem licentiam indicant (prior mentio „CC-BY-SA 4.0" in interfacie inter examen, die 2026-10-11, remota est ut repugnantia tolleretur).

## Historia / Changelog

- 1.2.5 — 2026-10-22: fff-kit 1.1.4: scopi tactus et minima magnitudo textus
- 1.2.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 1.2.3 — 2026-10-22: expolitio pro mobilibus et accessibilitate: textus saltem 12 px et scopi tactus saltem 24 px. focus clavium visibilis in omni imperio.
- 1.1.0 — 2026-10-14 (circuitus 8, C1a): Mensa ludi — lusus P2P duorum, instrumentum analyticum locale, provocatio cotidiana, „cur movere non possum?", claves + nuntii sonori, certamen Elo locale; instrumentarium FFF (core, label, bundle, qr, p2p, tts) cum `app.json`; CSP: `script-src` cum haesis recalculatis (+ `blob:` ut solet pro instrumentario); probationes `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- Circuitus 7: tabula in themate obscuro nunc quadrata manifeste distincta habet (contrastus ≈ 3:1) et calculos nigros cum margine claro; in Damath operatores (+ − × ÷) et valores in calculis, itemque litterae calculorum in Cheskers, ~4,5 px magnitudine scripti erant et nunc cum magnitudine tabulae scalantur (≈ 13–22 px); tituli in fenestris (Regulae principales, Notitiae breves, Compendia etc.) sunt `h3` (hierarchia recta, axe `heading-order`); punctum „Ludere contra IA" et selector „Albi/Nigri" contrastum in themate claro servant; thema sponte `prefers-color-scheme` sequitur cum nulla electio servata est.
- Exportatio partis praesentis addita (copiare / .txt); CSP: `script-src` per haesum SHA-256 (5 scripta), sine `'unsafe-inline'`. Comprobatum: quaestio „englez" 6 tabellas visibiles relinquit (numerator „6 ex 37 lemmatis" ostendit; tabellae in pluteis occultis in DOM manent, sed non ostenduntur).
- Quaestio notas diacriticas neglegit, plura verba accipit (omnia adesse debent), eventus ordinat cum concordantiis in titulis primis et plutea „Varietas diei / Essentialia / Exotica" occultat dum quaestio activa est; numerator „N ex 37 lemmatis" ostendit.
- Vitta quaestionis et filtrorum est signum `role="search"`, et instrumentum auxilii est `complementary`; axe-core: 0 violationes ad 1280 et 360 px.
- Analysis partis: inde a 1.1.0 instrumentum analyticum locale simplex exstat (vide „Facultates novae"); didacticus manet, non ad analysin professionalem.

## Notae mercatoriae

Nomina ludorum nomina mercatoria possessorum suorum sunt, descriptive adhibita; proiectum cum eis coniunctum non est.

## Examen

Examen: 2026-10-10 — cum Playwright et axe-core comprobatum (WCAG 2.1 AA, utraque thema); in codice comprobatum: nullum `fetch`/CDN. Correcta: color titulorum tabellarum (colorem paginae non hereditabat in systematis cum themate claro), contrastus in puncto activo in themate claro, checkbox decorativum focabile.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf. Applicatio Atlantykron, Editura Tornada et Centrul StrING commemorat.
