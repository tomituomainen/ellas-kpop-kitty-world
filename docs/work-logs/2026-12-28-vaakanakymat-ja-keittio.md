# 28.12.2026 · Vaakanäkymät ja keittiön valmistumisviesti

## Tavoite

Helpottaa huoneiden käyttöä puhelimella vaakasuunnassa, käydä läpi puhelimen ja iPadin alkutilat sekä näyttää valmis keittiöannos ja sen sijainti selvästi. Käyttäjä tekee lopullisen manuaalisen testauksen omilla laitteillaan.

## Toteutus

- [Story 25](../stories/25-mobiilipelin-kaytettavyys.md) laajeni kattamaan kaikkien huoneiden vaakasovituksen. Pienessä vaakanäkymässä kahvilan vitriini siirtyi oikealle ja pöytä suureni. Keittiön astioiden ja siivousvälineiden kokoa tasattiin. Nimi- ja toimintotekstejä sekä alkutilan hahmojen sijoittelua väljennettiin. Kodin vaatekaapin esikatselu ja kolme asua mahtuvat samaan näkymään.
- Kahvilan ulko-ovi siirtyi vasemmalle ennen WC:tä, kissanpeti vasemmalle etualalle ja ruokakuppi pöydän eteen. Asiakkaiden liike seuraa ulko-ovea. Kylttiä nostettiin. Oletuslammikko poistui, ja onnistuneesta kahvin kaadosta voi syntyä yksi siivottava lammikko ruokakupin aloituspaikan viereen 30 %:n todennäköisyydellä.
- [Story 13](../stories/13-keittion-vapaa-leikki.md) sijoittaa valmiin annoksen samassa astiassa ensisijaisesti työtasolle ja toissijaisesti vapaalle lattialle. Jos paikkaa ei löydy, ainekset säilyvät laitteessa. Aiemman tallenteen valmis annos siirtyy laitteen ottopaikalta tarjolle, kun tilaa on.
- Resepti-ikkunan valmistumisviesti nimeää annoksen ja kertoo, onko se pöydällä vai lattialla. Viesti on reseptin paikalla alalaidassa neljä sekuntia ja sulkeutuu automaattisesti.

## Varmennukset ja seuraava askel

- Vaakasuunnassa tarkistettiin kaikki neljä huonetta Chromen iPhone SE ‑profiileissa 568 × 320 ja 667 × 375 sekä iPad-profiilissa 1024 × 768. Kohdennetussa selaimen pelitoimintojen ajossa läpäisi 18 testiä ja neljä ohitettiin profiilin perusteella. [Lopulliset vaakakuvat](../../test-results/vaaka-ios-ipad/) · [Pelitoimintojen ajo](../../test-results/vaaka-valmis/).
- Ennen valmistumisviestin viimeistelyä lint, tuotantokooste ja 189 tila- ja sääntötestiä läpäisivät. Kaikki kolme reseptiä sekä siivous ja tarjoilu kissalle läpäisivät työpöytä-Chromessa ja Androidin vaakaemulaatiossa. [Reseptit](../../test-results/keittio-valmis-reseptit/) · [Siivous ja tarjoilu](../../test-results/keittio-valmis-toimitus/).
- Ennen ajastintarkennusta käynnistetty selainajo ehti varmistaa työpöydällä reseptit ja lattialle ohjautuvan kaakaon viestin. Ajo keskeytettiin käyttäjän pyynnön jälkeen. Viimeistä neljän sekunnin alalaitaversiota ei koottu eikä testattu. Käyttäjän seuraava tarkistus on valmistaa kaakao ensin vapaalle työtasolle ja sitten täydellä työtasolla lattialle sekä tarkistaa viestin sijainti, sanamuoto ja sulkeutuminen.
- `git diff --check` läpäisi. Työ on paikallisessa työpuussa, HEAD `eebc65a`.

## Harness-havainnot

- [Asennusohjeen](../install.md) Windows-vianrajaus tuli käyttöön, kun Vite ja Noden testiajuri pysähtyivät sandboxissa tunnukseen `spawn EPERM`. Tilatestit saatiin ajettua TypeScript-käännöksen jälkeen komennolla `node --experimental-test-isolation=none --test .delivery-cache/unit/tests/state.test.js`. Playwrightin aiempi ajo piti myös esikatseluporttia 4173 varattuna, ja reseptien uusinta ajettiin erillisessä 4174-esikatselussa käyttäen asetusta `KITTY_TEST_URL`. Ehdotus on kirjata toimivat komennot samaan vianrajauskohtaan.
- [Selaintestien](../../tests/game.e2e.ts) osa vanhoista keittiöpoluista oletti jääkaappitavaran olevan näkyvissä jääkaapin ollessa kiinni tai käytti poistunutta siirtopainiketta. Nämä vanhentuneet odotukset piti tunnistaa ennen reseptivirtausten varsinaista varmennusta. Testatut polut päivitettiin käyttämään avattua jääkaappia ja huoneen reittinuolta.
