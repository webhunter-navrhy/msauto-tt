# MSAUTO-TT – koncept návrhu (27. 11. 2026)

Klient: autobazár v Trnave, Trstínska cesta 15. Predáva 41 áut (1 500 – 34 000 €), vykupuje, robí komisionálny predaj, autá na objednávku, kontrolu pred kúpou, STK a dovoz domov. Všetky autá fotí pred tou istou tehlovou stenou s bielymi garážovými bránami. Logo: fialová línia auta + MS AUTO -TT (#8300E9 + čierna).

## Tri koncepty (metafora z autobazáru)

### A) „Za sklom“ – cenovka za čelným sklom  ← VYBRANÝ
Každé auto v bazáre má za čelným sklom papierovú cenovku: veľká cena, pod ňou rok, km, palivo, prevodovka. Celý web je postavený na tejto cenovke:
- karta auta = fotka + biela cenovka s tenkým čiernym rámikom, cena obrovským zúženým písmom;
- **navigácia = rozpočet**: prvé, čo človek v bazáre rieši, je „koľko mám“. Úvod delí ponuku na pásma
  *do 5 000 € / 5 – 10 000 € / 10 – 20 000 € / nad 20 000 €* s počtom áut v každom – klik = filtrovaná ponuka;
- druhá navigácia = index kategórií klienta (Rodinné, Pracovné, Športové, SUV, Malé mestské, Veteráni, Iné);
- **signature (funkčný)**: živý filter v Ponuke – posuvník „môj rozpočet“ + čipy kategórie, paliva a prevodovky, počítadlo „Na ploche: N áut“; karty sa preusporiadajú okamžite, bez načítania;
- **druhý funkčný moment**: vo formulári „Chcem predať“ sa pri vypĺňaní značky, modelu, roku, km a predstavy o cene živo skladá cenovka *vášho* auta – presne tá, ktorá bude za sklom po výkupe/komisii.

### B) „Technický preukaz“
Web ako veľký technický preukaz: kolónky A–Z, kódy polí, sivoružová tlač. Pekná nerdovská hra, ale pre bežného kupujúceho chladná a byrokratická, a ružovozelená paleta by bila s fialovým logom. Zamietnuté.

### C) „Servisná knižka“
Stránky ako servisná knižka s pečiatkami (každá služba = pečiatka). Hreje, ale pečiatky ľahko skĺznu do „polaroidov/štítkov“ a kniha nemá prirodzenú navigáciu po ponuke áut – a tá je pre bazár to hlavné. Zamietnuté.

**Prečo A:** cenovka je to, čo človek v bazáre naozaj číta ako prvé, nesie navigáciu (rozpočet) aj funkciu (filter, živá cenovka pri predaji) a sedí k tomu, že ponuka je plná konkrétnych čísel, ktoré klient sám publikuje. Žiadne vymyslené čísla – všetky ceny/km/roky sú z inzerátov.

## Skladba (hub + podstránky, nie jedna dlhá stránka)
- **Úvod** – hero: fotka Multivanu T6 Bulli (≥ 50 % šírky) s cenovkou za sklom, H1 „Autá od najlacnejších po luxusné“, telefón; pásma rozpočtu s počtami; najnovšie autá (6); index kategórií; fialový blok „Chcete predať auto?“ (výkup + komisia); Autá na objednávku; služby ako zoznam (nie mriežka ikon); motto + 3 recenzie z Google; kontakt a „na objednávku“.
- **Ponuka áut** (`/ponuka/`) – všetkých 41 áut, živý filter (signature).
- **Detail auta** (`/auto/<slug>/`) – galéria 7 fotiek, cenovka vpravo (sticky), technické údaje, popis z inzerátu, formulár „Mám záujem“, podobné autá, predchádzajúce/ďalšie auto.
- **Chcem predať** (`/predat-auto/`) – výkup s formulárom klienta + živá cenovka, ako to funguje, komisionálny predaj + 5 podmienok.
- **Na objednávku** (`/na-objednavku/`) – formulár klienta, ako to funguje.
- **Služby** (`/sluzby/`) – kontrola pred kúpou (s formulárom), dovoz domov, STK, financovanie a poistenie, výkup, komisia.
- **Kontakt** (`/kontakt/`) – adresa, telefón, e-mail, „na objednávku“, formulár.

## Písmo (test háčkov a dĺžňov prešiel)
- Display: **Sofia Sans Extra Condensed 800** – úzke, vysoké číslice ako na cenovke za sklom; dobré č ť ľ ô ä.
- Text: **Golos Text** 400/500/600 – čitateľný grotesk s pevnými slovenskými diakritikami.
- Nie Fraunces/Instrument Serif/Newsreader/Manrope/Hanken. Bestauto používalo iné písma.

## Paleta
- Pozadie teplá krémová `#F3EEE6` (ladí s tehlou a bielymi bránami na fotkách), papier cenovky `#FFFDF8`, atrament `#16131A`, linky `#E7DFD3`, tlmená `#8A8178`.
- Fialová z loga `#8300E9` **len** v bloku „Chcem predať“ (celá plocha) a na hlavných tlačidlách. Pätička v tmavom atramente (nie čierno-zlatá).

## Fotky
Len vlastné fotky áut klienta. Jednotné tehlové pozadie = konzistentný, teplý dojem bez úprav. Interiérové zábery iba v detailoch.

## Kontrola zakázaných vzorov
Bez marquee, šumu, tmavých štatistík, scroll indikátora, „01 / ——“, obrysových číslovaných služieb, kurzívy v nadpisoch, polaroidov, pill navigácie, 3–4 rovnakých ikonových kariet, gradient textu, SVG vĺn, 4-stĺpcových mriežok ikon. Karty áut sú 3 v rade (obsah, nie ikony). Bez GSAP/Lenis – natívny scroll, CSS prechody.

## Porovnanie
- *Schválené* (S&L, Feel Better, Aries): nápad z oboru nesie navigáciu, celý obsah, fotky klienta ≥ 45 % → tu cenovka + rozpočet, 41 áut, hero fotka.
- *Odmietnuté*: tma + zlato, kópia starého webu, jedna dlhá stránka → svetlé, nová štruktúra, hub + podstránky.
- Posledných 5 webov (gryfix-3, bitemarksmedia-4, vrana-response v1–v3) a bestauto/bestauto-2: iná paleta, iné písmo, iný nápad (žiadna z nich nemá cenovku/rozpočtovú navigáciu).
