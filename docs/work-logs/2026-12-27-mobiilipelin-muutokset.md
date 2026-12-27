# 27.12.2026 · Mobiilipelin muutokset ja vierastoiminnot

## Tavoite ja tulos

Toteutin Story 25:n kohdat 3–7 ja käyttäjän jatkotarkennukset. Yläpalkki ja tilarivi tiivistyivät, ja koko valkoinen pelialuelaatikko voidaan avata koko näyttöön. Keittiön resepti- ja jääkaappiohjeet avautuvat pelialueen sisään. Ohjeet näyttävät mitä etsiä, mutta ainekset ja astiat siirretään laitteisiin vetämällä. Maito, mansikka ja taikina ovat jääkaapissa; astiat ja kaakaojauhe näkyvät hyllyllä.

Yleinen reaktiosydän poistui ja toimintokohtainen palaute säilyi. Astianpesukone hyväksyy kaikki pelin astiat ilman kappalerajaa. Jatkomuutoksena ihmisvieraat voivat tehdä keittiössä käsienpesun sekä kotona käsilläseisonnan, peseytymisen, hampaidenpesun, lukemisen ja rengaskeinun vetämällä hahmon kohteeseen. Vieraat pysyvät toiminnan ajan paikallaan, lukija ja keinujan kuvitus seuraavat oikeaa vierasta, ja temput päättyvät ajastetusti.

## Muutetut alueet

- `src/main.ts`, `src/style.css`: tiivis ylätunniste, pelikortin koko näytön tila, pelialueen ohjepaneelit sekä vieraan toimintonäkymät ja temppujen ajastus.
- `src/state.ts`, `src/content.ts`: pudotussäännöt, jääkaappi- ja hyllyvarasto, vierastoiminnot ja väliaikaisten asentojen käsittely.
- `tests/state.test.ts`, `tests/room-rules.ts`, `tests/game.e2e.ts`: tilasääntöjen kattavuus ja selaintestien polkujen päivitys.
- `docs/stories/25-mobiilipelin-kaytettavyys.md`, `docs/stories/13-keittion-vapaa-leikki.md`, `docs/stories/17-ellan-liikkuminen-ja-vierailut.md`, huonesäännöt ja `docs/progress.md`.

## Tarkistukset

- `npm.cmd run lint` läpäisi.
- `npm.cmd test` läpäisi: 185 testiä.
- `npm.cmd run build` läpäisi TypeScript-tarkistuksen ja tuotti 23 tiedoston offline-version.
- `git diff --check` läpäisi. Git ilmoitti LF–CRLF-muunnoshuomioista jo ennestään muuttuneissa tiedostoissa.
- Selaintestejä, visuaalisia tarkistuksia tai manuaalista UI-testausta ei tehty käyttäjän pyynnöstä. Käyttäjä tarkistaa ylä- ja alarivin mahtumisen, pysty- ja vaakasuunnan, koko näytön siirtymisen sekä vierastoimintojen vedot itse.

## Seuraava askel

Käyttäjän manuaalinen käyttöliittymätestaus. Promptit on arkistoitu tiedostoon [2026-12-27-mobiilipelin-muutokset-prompts.md](2026-12-27-mobiilipelin-muutokset-prompts.md).

Git HEAD ennen istunnon päättämisen lokitiedostoja: `8a8fa3e käytettävyysparannuksia`. Lokien yhdistämisen ja promptiarkiston muutoksia ei stageattu tai commitoitu.

## Harness-havainnot

Ei uusia havaintoja.
