# 2026-12-22 · Ellan kodin vapaa leikki

## Tavoite

Suunniteltiin ensin Ellan kodin vapaa leikki muiden huoneiden pohjalta. Toteutettiin hyväksytty story ja muokattiin kotia kahdessa erässä käyttäjän pelipalautteen perusteella.

## Toteutus ja päätökset

- [Story 15](../stories/15-kodin-vapaa-leikki.md) toi kotiin nukkumisen, kissakuvakirjan sekä jumppamaton, keinurenkaat, puhelimen ja ensimmäisen pöytäpelin. Toteutus kirjattiin paikalliseen committiin `83e30b2`.
- [Story 16](../stories/16-kodin-pelipalautteen-muutokset.md) korvasi toimintotekstit kuvilla ja korostuksilla sekä dominot risti-nollalla. Risti-nollassa pelataan tietokonetta vastaan ja kierros tallentuu paikallisesti. Puhelin valitsee vapaan ystävän ja näyttää kasvot ja puhekuplan. Kotiovesta vieras tai kissa siirtyy kahvilaan. Kissa voi nukkua myös Ellan sängyssä. Uudessa pelissä kotona aloittavat Luna ja Mochi. Sänky kavennettiin ja pyjama, jumppa-asu sekä mekko vaihdetaan suoraan vaatekaapista. Harja jää Ellan käteen ja tahnatuubi palaa pesun jälkeen altaan viereen. Pyyhe, kuivaus ja kodin aloituslasi poistettiin. Commit `e3a9275`.
- Viimeistelyssä lahja siirrettiin oikeaan laitaan ja sai lähikorostuksen, altaalta nousee saippuakupla ja hiiri kiertää kissan ennen kuin jää sen viereen. Kodin pudotusmerkit väistävät toisiaan. Lahjan sijainti korjaantuu vanhassa tallenteessa ja hiiren uusi sijainti tallentuu. Gitin HEAD on `47bf759`.

## Varmennukset

- `npm.cmd run lint`, `npm.cmd test` (155 tila- ja sääntötestiä) ja `npm.cmd run build` läpäisivät viimeistelyn.
- Viimeistelyn koontiselainajossa läpäisi 47 testiä, kaksi ohitettiin selainprofiilin mukaan ja yksi epäonnistui Androidin pystynäkymässä päällekkäisten pudotusmerkkien vuoksi. Korjauksen jälkeen 11 kohdennettua testiä läpäisi työpöydällä ja Androidin pystynäkymässä. Rinnakkaisajossa aikakatkaisuun päätynyt Androidin kävelytesti läpäisi erillisessä yhden selaimen uusinnassa.
- Viimeisen tuotantokoosteen kaksi kohdennettua Androidin vaakatestiä läpäisivät. Työpöydän ja Android-emulaation selainpoluissa varmennettiin lahjan lähikorostus, kuplan nousu ja hiiren liike. [Ajot ja kuvakaappaukset](../progress.md)
- `node scripts/package.mjs` loi [paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa vastasivat tuotantokoostetta. SHA-256 `9a8e4d0bdfa44dfb3101df19398e01ae55c176d971ba696a19b52bbf4f5711b9`.

## Avoimet kohdat ja jatko

Fyysisen Android-laitteen kokeilu on avoin. Seuraava varmennus on kokeilla kodin lähikorostuksia, hiiren siirtoa, risti-nollaa ja offline-latausta oikealla laitteella. Viimeisen pudotusmerkkikorjauksen jälkeen ajettiin kohdennetut uusinnat.

[Istunnon käyttäjäpromptit](2026-12-22-kodin-vapaa-leikki-prompts.md)

## Harness-havainnot

- `package.json` ja [asennusohje](../install.md). Viten koonti ja Noden testiajuri palauttivat rajatussa Windows-ympäristössä virheen `spawn EPERM`. Samat komennot läpäisivät käyttöoikeuden tarkistuksen jälkeen ilman projektikohtaista muutosta. Ehdotus on kuvata asennusohjeessa, mitä tämä virhe tarkoittaa ja miten se erotetaan koodivirheestä.
- `playwright.config.ts` ja `tests/game.e2e.ts`. Esikatselu käyttää porttia 4173, joka jäi kerran hetkeksi varatuksi edellisen testiajon lopussa. Lisäksi Androidin pitkä nuolipainallus aikakatkaisti rinnakkaisajossa mutta läpäisi yksin. Ehdotus on tarkistaa portin vapautuminen ennen seuraavaa ajoa ja uusia ajoitusherkkä kosketustesti yksin ennen vikapäätelmää.
- [Story 15](../stories/15-kodin-vapaa-leikki.md), [Story 16](../stories/16-kodin-pelipalautteen-muutokset.md) ja [kodin säännöt](../room-rules/home.md). Alkuperäinen story sisältää vielä dominojen ja Aavan vierailun hyväksymiskriteerit, vaikka myöhempi story korvasi ne. Ensimmäisen storyn tilariviin lisättiin linkki uuteen storyyn. Ehdotus on säilyttää vastaava näkyvä viite aina, kun pelipalaute muuttaa jo toteutetun storyn toimintaa.
