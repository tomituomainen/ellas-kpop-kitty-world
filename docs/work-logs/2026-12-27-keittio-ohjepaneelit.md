# 27.12.2026 · Keittiön ohjepaneelit ja tarvikkeet

## Tavoite ja tulos

Story 25:n käytettävyystyön jatkona resepti- ja jääkaappiohjeet siirrettiin pelialueen sisään. Laite näyttää tarvittavat osat ja niiden sijainnin. Raaka-aineita tai astioita ei lisätä painikkeella tai pelkällä napautuksella; ne pitää vetää laitteeseen. Laite avaa ohjeen eikä käynnistä valmistusta. Valmistus käynnistyy nimetystä toiminnosta vasta, kun osat ovat paikallaan.

Uuden pelin ja **Täydennä tarvikkeet** -toiminnon jälkeen maito, mansikka ja taikina ovat jääkaapissa. Kaakaojauhe, lasi, muki ja lautanen näkyvät hyllyllä. Vanhojen tallenteiden vanhat hyllypaikat muunnetaan uuteen jakoon.

## Muutetut alueet

- `src/main.ts`, `src/style.css`: pelialueen sisäiset paneelit ja esineiden manuaalinen siirto laitteisiin
- `src/content.ts`, `src/state.ts`: jääkaappi- ja hyllyvaraston määrittely, täydennys ja vanhan tallenteen muunnos
- `tests/state.test.ts`: reseptien sijoittelut, täydennys ja tallennemigraatio
- `tests/game.e2e.ts`: selainpolut päivitettiin vetämään tavarat laitteisiin; testejä ei ajettu
- `docs/stories/13-keittion-vapaa-leikki.md`, `docs/stories/25-mobiilipelin-kaytettavyys.md`, `docs/room-rules/kitchen.md`, `docs/progress.md`

## Tarkistukset

- `npm.cmd run lint` läpäisi.
- `npm.cmd test` läpäisi: 177 testiä.
- `npm.cmd run build` läpäisi ja tuotti offline-version.
- `git diff --check` läpäisi; Git ilmoitti muutamasta ennestään muuttuneesta tiedostosta LF–CRLF-muunnoksen.
- Selaintestejä, visuaalisia tarkistuksia tai manuaalista UI-testausta ei tehty käyttäjän pyynnöstä. Käyttäjä tarkistaa paneelien asettelun, vedon ja koko näytön tilan itse.
