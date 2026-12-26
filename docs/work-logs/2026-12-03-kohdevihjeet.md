# 2026-12-03 — Kohdevihjeet ja huonekohtaiset säännöt

- Projekti Ella's K-Pop Kitty World, storyt 06–10.
- Git HEAD `eba1fd7`. Toteutus ja tarkistukset 2.12.2026.
- Promptit tallennettu käyttäjän pyynnöstä [erilliseen tiedostoon](2026-12-03-kohdevihjeet-prompts.md).

## Tavoite ja päätökset

Helpota esineiden ja hahmojen sijoituspaikkojen löytämistä. Käyttäjä valitsi testattavan Markdown-määrittelyn sekä pelissä näkyvän korostuksen ja lyhyen vihjeen.

## Toteutus

- Sijoituksen arviointi on yhteinen vihjeille, napautukselle ja vedolle. Korostus ja ✓ näyttävät sopivat kohteet ennen osumista. Merkki toimii myös osittain peittyneessä kohteessa.
- [Huonekohtaiset säännöt](../room-rules/README.md) kuvaavat yhdistelmät, kapasiteetit, seuraukset ja hylkäykset. Automaattiset testit käyttävät sääntösivujen testitapauksia. Tallennemuoto ja sijoittelun ehdot säilyivät.
- Paikallinen [ZIP-paketti](../../release/ellas-kpop-kitty-world.zip) luotiin koontitarkistuksen jälkeen.

## Tarkistukset

- `npm.cmd run package` läpäisi lintin, 73 sääntö-, tila- ja materiaalitestiä, TypeScript-tarkistuksen ja tuotantokoosteen. Playwrightissa 14 testiä läpäisi ja kaksi ohitettiin profiilin perusteella. Offline-testit kattoivat kaikki neljä huonetta.
- Selaintesti paljasti, että merkin ensimmäinen asettelu peitti tavallisia napautuskohtia. Korjauksen jälkeen peittynyt tuoli toimi napauttamalla ja vetämällä. Vaakanäkymässä palauteriville varattiin tila ja se tarkistettiin selaintestissä.
- [Edistymisraportissa](../progress.md) ovat kuvakoosteiden polut ja paketin tarkiste. Istuntoa päätettäessä ei ajettu uusia testejä.

## Seuraava vaihe

Käyttäjä aloitti pelin kokeilun. Tuloksia ei vielä saatu. Oikean Android-laitteen kokeilu on avoin. Varmista erityisesti, että pelaaja löytää kissanpedin ja oikean reseptilaitteen omin avuin myös lentotilassa. Android-emulaation vaakanäkymässä osa alareunan hahmojen nimilapuista leikkautui, mutta palauterivi näkyi.
