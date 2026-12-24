# Vlajko portfolio: stanje projekta

Rezime svega urađenog do sada, da sledeći rad krene od čistog početka.

## Sajt

- Portfolio za senior copywritera. Statični HTML/CSS/JS, bez build koraka, samo za desktop.
- Repo `nirtusbro/wlajko`. GitHub Pages objavljuje granu `main` na https://nirtusbro.github.io/wlajko/
- Stranice: `index.html` (početna), `work.html` (mozaik projekata), `project.html?p=<slug>` (stranica projekta), `accolades.html`, `contact.html`.
- `js/data.js`: sav sadržaj je u `window.SITE`. To su projekti (`projects[]`), raspored mozaika (`work.layout`), izbor za početnu (`teaser`) i nagrade (`accolades`).
- `js/main.js`: jedan IIFE koji crta sve stranice. `renderProject` gradi redove stranice projekta iz `media[]`, po polju `kind`.
- `css/style.css`: svi stilovi.
- `assets/img/`: sve slike i videi. Prefiks u imenu označava projekat (`td-` za Till Death Do Us Part, `cp-` za The Crumb of Patience).

## Pravila rada

- Na svaku promenu: commit na `claude/sweet-johnson-df3g2v`, push, osvežen privatni pregled (artifact „Vlajko portfolio — preview“).
- U `main` ide samo kad se kaže „Spoji u main“ ili „push to main“, posebno za svaku verziju.
- Svaka sekcija mora da stane u ekran. Veličine se rešavaju u CSS-u (`svh`, `vw`, `cqw`), ne merenjem u JS-u jednom pri učitavanju.
- Videi bez zvuka i bez crnih traka, smanjeni (oko 0,5–2 MB). Uz svaki video ide poster `.jpg`.
- Animacije samo preko `transform` i `opacity`. Video se pokreće, zaustavlja i premotava samo dok se ništa ne pomera.

## Stranica projekta: vrste redova (`media[].kind`)

| kind | šta je |
|---|---|
| `placeholder` | slika ili video preko celog ekrana (`headline`, `once`, `join`, `ratio`) |
| `frame` | video u crvenim uglovima (YouTube ili mp4) |
| `flow` | fotografije koje na skrol prolaze preko mirnog centra (`x` pomak levo/desno, `g` dodatni razmak, `s` veličina) |
| `handsets` | dva klipa na ekranima telefona |
| `board` | kolaž na SVG mreži uglova (`slots` sa `r: [x1,y1,x2,y2]`, slika ili video) |
| `cards` | dve kartice jedna ispod druge |
| `float` | dve kartice koje lebde, nagnute |
| `deck` | špil postova koji se listaju |
| `social` | traka komentara u 4 ekrana sa „wave pull“ prelazom; `fill` puni frejmove slikama i videima |
| `press`, `quote` | naslovi iz medija i citat |

Polja na nivou projekta: `hero`, `heroLines`, `pageBg` (pozadina cele stranice, može i CSS `background` zapis), `aura` (video dima iza stranice), `cover` (slika u mozaiku).

## Till Death Do Us Part (AŽC): završeno

Redom: naslov, mapa Balkana, video sa haljinama, „8 black wedding dresses“ (flow sa 13 fotografija), dva telefona, naslov Nedeljnika, case video, Belgrade Fashion Week kolaž (video sa piste u sredini, naslov dole levo), dve kartice, dve lebdeće kartice sa statistikom, špil od 9 postova, traka komentara (4 ekrana, svi frejmovi popunjeni), Vogue, citat. Iza stranice je crveni dim.

Otvoreno: femicide video u traci komentara traje 16 s, a ekran je u kadru oko 11 s, pa se kraj ne vidi. Može da se ubrza ili iseče.

## The Crumb of Patience (Plazma): počinje

Koncept: „the missing piece“. Cela stranica je radna površina na crvenoj podlozi za sečenje (cutting mat). Iz fotografija su isečeni objekti (bilbordi, citylightovi, POS, digitalni formati). Na njihovom mestu je providna silueta kroz koju se vidi podloga. Isečeni deo stoji pored, u istoj perspektivi. Na skrol se delovi razdvajaju i na trenutak spoje sa svojim negativom. Na početnoj strani: fotografija stola sa isečenim keksom. Na ulasku u projekat vidi se cela fotografija, sa keksom na mestu. Bez UI kartica, okvira i gradijenata. Kontaktne senke i ponegde mrvice su dozvoljene.

Urađeno:
- Podloga iz paketa „Plazma-roll-web“: `assets/img/cp-grid-12.svg` (mreža 12 × 12 px, polje 120 px) preko `assets/img/cp-pvc-roll.webp` (rolna 2400 × 10080 sa svetlom i senkama, ponavlja se vertikalno).
- `pageBg` projekta postavlja kontinuiranu rolnu na celu stranicu (`--start: 0`). Skroluje se sa sadržajem, pa svaki providni isečak pokazuje istu mrežu.
- Klasa `.plazma-roll` u `css/style.css` je za sekciju koja je zaseban kadar. `--start` bira pojas rolne: 120 (čisto), 1560 (senka zdesna), 3000, 4440 (senka sleva), 5880, 7320 (senka prozora), 8760 px. Važi za kadar visine 1200 px.

Sledeće:
- originalni SVG podloge, ako postoji, da zameni rekonstrukciju;
- fotografije sa isečenim objektima (PNG sa providnošću) i isečeni objekti posebno;
- hero: fotografija stola sa keksom i bez njega;
- tekst kampanje i doprinos.
