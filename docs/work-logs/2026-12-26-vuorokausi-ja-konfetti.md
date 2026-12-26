# 26.12.2026 · Vuorokausi ja syntymäpäiväkortin konfetti

## Tavoite

Toteuttaa [Story 18:n vuorokausi ja tallennus](../stories/18-vuorokausi-tallennus-ja-varmennus.md). Pelipalautteessa aamu jäi ruudulle ja syntymäpäiväkortin sade puuttui. Käyttäjä pyysi näkyvän pelitunnin, jatkuvan sateen ilman painiketta ja kellon ajastimen omaan säikeeseensä.

## Toteutus

- Näkyvässä pelissä vuorokausi kestää 12 minuuttia. Pelitunti vaihtuu 30 sekunnin välein. Vaiheet alkavat kello 06.00, 12.00, 18.00 ja 00.00. Taustalla aika pysähtyy. Vanhojen tallenteiden kuusi kellovaihetta siirretään uuden vastaavan vaiheen alkuun. Sängystä voi herätä kesken päivän tai aloittaa uuden aamun. Päivänvaihto säilyttää huoneiden järjestelyt ja käynnissä olevan keikan.
- Pitkän ajastinviiveen hylkäävä viiden sekunnin raja poistettiin. Lopullisessa koosteessa erillinen Web Worker lähettää monotonisia aikaleimoja. Käyttöliittymä käsittelee ne vapautuessaan ja ohittaa ennen pelin nollausta jonoon jääneet aikaleimat. Jos Worker ei käynnisty, kello käyttää tavallista selainajastinta. Toteutus on tiedostoissa `src/day-clock.worker.ts`, `src/main.ts` ja `src/state.ts`.
- [Story 21:n kortissa](../stories/21-syntymapaivakortin-konfettisade.md) konfetti sataa avautumisesta sulkemiseen myös vähennetyn liikkeen tilassa. Välivaiheen käynnistys- ja pysäytyspainikkeet poistettiin käyttäjän palautteen perusteella.
- Työn toteutuscommitit ovat `84ce79d`, `c205af7` ja `79fd00f`. Istuntoa päätettäessä työtilan HEAD oli `d6254c6`. Siinä on myöhemmin kirjattu erillinen [GitHub Pages -julkaisusuunnitelma](../stories/22-github-pages-julkaisu.md).

## Varmennukset

- Ensimmäisessä `npm.cmd run check` -ajossa lint, 158 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Selaimessa läpäisi 61 testiä, kaksi ohitettiin selainprofiilin mukaan ja kolmessa löydettiin korjattavaa. Kaikki kolme läpäisivät korjattuina kohdennetuissa uusinta-ajoissa.
- Lopullisella Worker-koosteella `npm.cmd run lint`, `npm.cmd test` (158 testiä) ja `npm.cmd run build` läpäisivät. Playwrightissa läpäisi 10 kohdennettua testiä työpöydällä ja Androidin pystyemulaatiossa sekä kolme Androidin vaakaemulaatiossa. Worker tuotti aikaleimoja 1,25 sekunnin pääsäie-eston aikana ja latautui myös offline-uudelleenlatauksessa. Konfetin pystysijainnin muutos mitattiin selaimen kellolla molemmissa liikeasetuksissa. [Työpöytä ja pystynäkymä](../../test-results/worker-vuorokausi/) · [Vaakanäkymä](../../test-results/worker-vuorokausi-vaaka/)
- Android-emulaation oikealla kellolla aiempi tuntinäyttö vaihtui aamusta päivään noin kolmessa minuutissa. Lopullisella Worker-koosteella kello eteni nollauksen jälkeen ilman pelitoimia 07.00:aan noin 30 sekunnissa ja 08.00:aan noin 60 sekunnissa. Puhelimen ollessa auki kello eteni 09.00:aan noin 90 sekunnissa. [Kolmen minuutin ajo](../../test-results/kello-oikea-aika/kolme-minuuttia.png) · [Worker-kellon ajo](../../test-results/worker-oikea-aika/puhelin-kello-09.png)
- [Paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip) kaikki 24 tiedostoa täsmäsivät tuotantokoosteeseen. Paketin SHA-256 tarkistettiin istunnon päättyessä. `2bf58ff3715cac5ae8002eefa01b50e4beabe223c607a49afcc032a138e73d18`.

## Avoimet kohdat ja seuraava askel

Varmenna fyysisellä Android-laitteella, että käytössä on päivitetty kooste. Nollaa peli, pidä se näkyvissä vähintään kolme minuuttia ja tarkista tuntien vaihtuminen sekä siirtyminen päivään kello 12.00. Avaa syntymäpäiväkortti ja tarkista, että sade alkaa heti. Käyttäjän raportoiman pysähdyksen syy hänen laitteellaan jäi avoimeksi. Julkaisun toteutus ja hyväksyntä ovat Story 22:ssa avoinna.

## Harness-havainnot

- `docs/install.md` ja `playwright.config.ts`. Tavallinen `npm.cmd run check` tyhjensi Playwrightin oletustuloshakemiston, jolloin aiempien raporttien kuvakaappauspolkuja katosi. Myöhemmät ajot käyttivät erillisiä `--output`-hakemistoja. Ehdotus myöhempää arviointia varten on dokumentoida tapa säilyttää aiempi näyttö myös koontiajossa.
- `tests/game.e2e.ts`. Playwrightin ohjattu aika koski sivua ja Worker käytti selaimen todellista aikaa. Ohjatut tapaukset sovittivat aidot Worker-viestit sivun testiaikaan. Erillinen testi mittasi viestit ilman aikaemulointia pääsäikeen ollessa varattuna. Ehdotus on kuvata testausohjeessa, milloin tarvitaan kumpikin varmennus.
- `tests/game.e2e.ts`. Palvelutyöntekijän päivitystestin paikallinen palvelin vastasi 404, kun esiladattavan tiedoston nimessä ollut ä oli URL-koodattu. Testipalvelin korjattiin purkamaan polku. Päivitysvarmennus läpäisi myös sen jälkeen, kun asennuksen odotusta täsmennettiin.
