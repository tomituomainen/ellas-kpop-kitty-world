# 26.12.2026 · Storyjen testaus ja erillinen Pages-julkaisu

- Gitin HEAD istunnon päättyessä oli `4c8b35d`. Ohjemuutokset ja istunnon lokit ovat paikallisessa työpuussa.
- [Istunnon käyttäjäpromptit](2026-12-26-testauksen-vaiheistus-prompts.md)

## Tavoite ja tulos

Arvioitiin viimeaikaisista työlokeista, miten testiajoja ja agentin kontekstia voi rajata. Käyttäjä päätti, että storyn toteutuksen aikana ajetaan vain muutokseen liittyvät yksikkö- ja pelitilatestit. Lint, tuotantokooste, storyn vaikutusalueen integraatio- ja selaintestit, Android-emulaatio ja muuttuneen ulkoasun tarkistus tehdään toteutuksen jälkeen ennen storyn sulkemista.

GitHub Pages -julkaisu tehdään erillisessä käsin käynnistettävässä työvaiheessa hyväksytystä `main`-commitista. Täysi `npm.cmd run check` kuuluu julkaisuehdokkaan paikalliseen varmennukseen. Paikallinen ZIP poistettiin aktiivisista ohjeista. npm-komennot ja Pages-työnkulku säilyivät ennallaan. Vaiheistus kirjattiin [agenttiohjeeseen](../../AGENTS.md), [käynnistys- ja jatkamispromptiin](../../START-CODEX.md), [asennusohjeeseen](../install.md), [tekniseen harness-ohjeeseen](../technical-harness.md), [toteutussuunnitelmaan](../implementation-plan.md) ja [edistymisraportin jatkotoimiin](../progress.md).

## Tarkistukset ja jatko

- Luettiin muutetut ohjekohdat ja tarkistettiin paikalliset viittaukset, esimerkkien testinimet sekä Pages-työnkulun polku. Rajattu `git diff --check` päättyi onnistuneesti. Git ilmoitti Windowsin LF–CRLF-muunnoksesta.
- Käyttäjän rajauksen mukaisesti ei ajettu pelitestejä, buildia, paketointia eikä julkaisua. Uuden käytännön vaikutusta ajoaikaan tai krediitteihin ei mitattu.
- Seuraavassa storyssa sovelletaan vaiheistusta. Fyysisen Android-laitteen varmennus ja julkaisu etenevät oman työnsä yhteydessä [asennus- ja julkaisuohjeen](../install.md) mukaan.

## Harness-havainnot

- [Asennusohje](../install.md) suositteli täyttä koontitarkistusta tavalliseen varmennukseen, ja [package.json](../../package.json) käynnistää sen myös ZIPiä luotaessa. Kahvilatyön laaja uusinta kesti 10,8 minuuttia. Aiemmassa harness-päivityksessä täysi Playwright-ajo kesti 10,2 minuuttia ja kohdennetut vaaka-ajot alle minuutin kumpikin. Uusi ohje varaa koontiajon julkaisuehdokkaalle ja ajoittaa selainvarmennuksen storyn loppuun. [Kahvilan työloki](2026-12-26-kahvilan-vieraat-ja-astiat.md#harness-havainnot) · [Aiempi harness-loki](2026-12-23-harness-paivitys.md#harness-havainnot)
- [Kahvilan työloki](2026-12-26-kahvilan-vieraat-ja-astiat.md#kontekstin-kasvu) nosti esiin toistuvat hyväksymiskriteerit, pitkät testitulosteet ja kuvat. Ne kasvattivat agentille luettavaa aineistoa. Mahdollista krediittisäästöä ei voitu arvioida luvuilla.
- [Vuorokausi- ja konfettilokissa](2026-12-26-vuorokausi-ja-konfetti.md#harness-havainnot) Playwrightin oletustuloshakemiston tyhjentyminen katkaisi aiempia kuvalinkkejä. Storyn selainajon esimerkissä käytetään ajokohtaista `--output`-hakemistoa.
