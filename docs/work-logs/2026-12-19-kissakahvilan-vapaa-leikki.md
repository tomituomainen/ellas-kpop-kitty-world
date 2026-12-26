# 2026-12-19 · Kissakahvilan vapaa leikki

[Story 12](../stories/12-kissakahvilan-vapaa-leikki.md) · Git HEAD `8b37aa2` · [Istunnon käyttäjäpromptit](2026-12-19-kissakahvilan-vapaa-leikki-prompts.md)

## Tavoite ja tulos

- `9dcb2aa` toi kahvilaan vapaan lattia- ja mattosijoittelun, neljä pöytäpaikkaa ja kolme kiipeilypuun paikkaa. Samalla valmistuivat tarjoiluketjut, vitriinileikki, WC ja vieraan poistuminen.
- `88a668e` korvasi vitriinin listavalikon näkyvillä hyllyillä ja siirsi palautteen otsikon yhteyteen. Astiat saa täydentämällä vitriinin, ja kahvi valmistuu kannusta mukiin. Kakku ja muffinssi sopivat lautaselle, ja kissanruokapussi erottuu ruokakupista. Uusi kahvila alkaa Mangolla ja Nokilla. Luna ja esiliina ovat Ellan kotona, ja kissakin voi käydä WC:ssä.
- `8b37aa2` korjasi täytön kohdistuksen. Selaimessa toistettiin, että astian reunan lähelle osunut veto saatettiin tulkita pudotukseksi vitriiniin ja pöydän sijoitusmerkki saattoi peittää astian. Astian kosketusalue ja sen reuna hyväksyvät nyt täytön, muiden toimintojen merkit väistävät astiaa ja yhdistäminen toimii kummassakin järjestyksessä. Täysi tai likainen astia säilyy ennallaan ja antaa palautteen. [Kahvilan nykyiset säännöt](../room-rules/cafe.md)

## Varmennukset ja jatko

- Lopullisessa koonnissa `npm.cmd run lint`, `npm.cmd test` (106 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-12-astiat-koonti` tuotti 30 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Tuotantoversion offline-uudelleenlataus läpäisi työpöydällä ja Android-emulaatiossa.
- Kuusi erillistä Androidin vaakanäkymän testiä läpäisivät, kun `KITTY_CAFE_LANDSCAPE=1` ja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Astioiden täyttö|Vapaa leikki kahvilassa|Androidin vaakasuunta' --output=test-results/story-12-astiat-vaaka` olivat käytössä. Täyttö testattiin hyllyllä, pöydällä, lattialla, sylissä, kantajan liikkumisen jälkeen ja keittiössä. [Kuvakooste](../../test-results/story-12-astiat-kuvat/taytto-poydalla.png) · [Edistymisraportti](../progress.md)
- `node scripts/package.mjs` loi [paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa tarkistettiin tuotantokoostetta vasten. SHA-256 `eb5744d1fae03ace5ad44efaf0685729c474f22c63f1e4913a145d372b8cb229`.
- Seuraava varmennus on kokeilu fyysisellä Android-laitteella, erityisesti täytön tuntuma ja toimintojen löydettävyys ilman ohjetta. Kohdelaitetta ja `adb`-työkalua ei ollut käytettävissä. Työtilassa on aiempia keskeneräisiä muutoksia, mukaan lukien story 13:n luonnos.

## Harness-havainnot

- `package.json` kokoaa tarkistukset ja paketin yhdeksi `npm run package` -ajoksi. Viten ja Node-testiajon lapsiprosessit saivat tässä Windows-ympäristössä aluksi `spawn EPERM` -virheen oletusoikeuksilla. Hyväksytty paikallisajo ratkaisi esteen. Lopulliset tarkistukset ajettiin erikseen, jotta Playwrightille voitiin antaa kaksi työntekijää ja tehdä erillinen vaakakoe. Ehdotus on kuvata tämä vaihtoehto [asennus- ja testausohjeessa](../install.md).
- [Story 12](../stories/12-kissakahvilan-vapaa-leikki.md) sisältää sekä alkuperäisen suunnitelman vitriinin noutovalikosta että testipalautteen, jossa tavarat otetaan suoraan hyllyiltä. [Kahvilan säännöt](../room-rules/cafe.md) kuvaavat käytössä olevan toiminnan. Suunnitelman ja nykyisten sääntöjen erottaminen oli tarpeen korjauskierroksella. Ehdotus on merkitä suunnitelmataulukosta korvatut kohdat näkyvästi seuraavassa dokumentointikatselmuksessa.
