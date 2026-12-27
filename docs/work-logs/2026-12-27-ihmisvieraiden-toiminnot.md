# 27.12.2026 · Ihmisvieraiden toiminnot

## Tavoite ja tulos

Ihmisvieraat voivat tehdä samoja vedettäviä toimintoja kuin Ella: keittiössä käsienpesun sekä kotona käsilläseisonnan, peseytymisen, hampaidenpesun, lukemisen ja rengaskeinun. Varatut pesu- ja leikkipaikat hylkäävät pudotuksen näkyvällä palautteella. Temppuasennot päättyvät itsestään, ja vierashahmon automaattinen kävely pysähtyy toiminnon ajaksi. Hahmon siirtäminen päättää sen asennon.

Kirjan sivunvaihto ja renkaissa olevan hahmon kuvitus seuraavat aktiivista vierasta. Ellan aiempi hammasharjatoiminto toimii edelleen muissa huoneissa.

## Muutetut alueet

- `src/state.ts`: ihmisvieraat hyväksyvät kodin ja keittiön pudotukset; toiminnossa olevat vieraat eivät vaella pois.
- `src/main.ts`: vieraan lukija- ja keinukuvitus sekä temppujen ajastettu lopetus.
- `tests/state.test.ts`, `tests/room-rules.ts`: vierastoimintojen tilatestit, paikan varaus ja väliaikaisten asentojen tallennusraja.
- `docs/room-rules/home.md`, `docs/room-rules/kitchen.md`, `docs/stories/17-ellan-liikkuminen-ja-vierailut.md`, `docs/progress.md`: säännöt, palautteen laajennus ja jäljellä oleva manuaalinen käyttöliittymätarkistus.

## Tarkistukset

- `npm.cmd run lint` läpäisi.
- `npm.cmd test` läpäisi: 185 testiä.
- `npm.cmd run build` läpäisi TypeScript-tarkistuksen ja tuotti 23 tiedoston offline-version.
- `git diff --check` läpäisi. Git ilmoitti LF–CRLF-muunnoshuomioista jo ennestään muuttuneissa tiedostoissa.
- Selaintestejä, visuaalisia tarkistuksia ja manuaalista UI-testausta ei tehty käyttäjän pyynnöstä. Käyttäjä voi kokeilla keittiössä vieraan vetämistä pesualtaalle ja kotona matolle, pesunurkkaukseen, harjalle, kuvakirjalle ja renkaisiin.
