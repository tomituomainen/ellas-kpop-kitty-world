# 2026-12-20 · Keittiön vapaa leikki

[Story 13](../stories/13-keittion-vapaa-leikki.md) · Git HEAD `c9e1bbb` · [Istunnon käyttäjäpromptit](2026-12-20-keittion-vapaa-leikki-prompts.md)

## Tavoite ja tulos

Pelaajan piti nähdä keittiössä, mitä voi yhdistää ja mitä tehdään seuraavaksi. Kissakahvilan vapaa leikki toimi mallina sijoittelulle, tarjoilulle ja huoneessa näkyvälle palautteelle. Suunnitelma kirjattiin ensin storyyn, ja toteutus alkoi käyttäjän jatkopyynnöstä.

- `28cf2e5` toi ohjatut smoothie-, tähtikeksi- ja kaakaoreseptit, neljän paikan työtason, avohyllyn, näkyvän jääkaappisisällön, veden kaatamisen ja Lumin leluleikin. Annos kulkee astiassaan myös kahvilaan. Valmistus ja tarjoilu säilyvät tallenteessa.
- `7c7c280` teki laitteesta ja sen toimintotekstistä valmistuspainikkeita ja lisäsi altaalle käsienpesun. Moppi kuivaa keittiössä lätäkön, liina pyyhkii murut, ja tähtikeksejä voi tarjota kissoille. Siivousvälineiden siirtäminen jääkaappiin estettiin.
- `c9e1bbb` toi altaan yläpuolisen kaappitason, jolle moppi ja liina palaavat keittiössä käytön jälkeen. Vanhoissa tallenteissa jääkaappiin jääneet tai alkuperäisillä lattiapaikoilla olevat välineet siirtyvät kaappitasolle. Paperiroska sai myttykuvan. Käsienpesu palauttaa roskiin heitetyn mytyn lattialle. [Keittiön nykyiset säännöt](../room-rules/kitchen.md)

## Varmennukset ja jatko

- Lopullisessa koonnissa `npm.cmd run lint`, `npm.cmd test` (124 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-13-kaappitaso` tuotti 36 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Tuotantoversion offline-uudelleenlataus läpäisi työpöydällä ja Android-emulaatiossa.
- Erillisessä Androidin vaaka-ajossa läpäisi kolme keittiötestiä. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keittiön testipalaute|Keittiön vapaa leikki' --output=test-results/story-13-kaappitaso-vaaka`. Kaappitaso ja paperimytty tarkistettiin kuvista [työpöydällä](../../test-results/story-13-kaappitaso-kuvat/tyopoyta.png), [Androidin pystynäkymässä](../../test-results/story-13-kaappitaso-kuvat/android-pysty.png) ja [Androidin vaakanäkymässä](../../test-results/story-13-kaappitaso-kuvat/android-vaaka.png).
- `node scripts/package.mjs` loi [paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `de8ebe8ac1309a5fcf60a5bd3bf32300ca1205236ad453ef09aaaa5f2e7836d2`. [Edistymisraportti](../progress.md)
- Avoinna on fyysisen Android-laitteen ensikokeilu. Kokeile ilman suullista ohjetta, löytyvätkö reseptin ensimmäinen vaihe, laitteen valmistusteksti, kaappitason välineet ja käsienpesu. Tarkista sen jälkeen offline-kokkailu samalla laitteella.

## Harness-havainnot

- [Story 13](../stories/13-keittion-vapaa-leikki.md) sisältää sekä suunnitelmavaiheen toimintotaulukon että myöhemmän testipalautteen. Taulukossa siivous kuvataan yleisesti ja annokset sopivat ihmisille, kun taas päivitetty palaute ja [keittiön säännöt](../room-rules/kitchen.md) kuvaavat välinekohtaisen siivouksen ja tähtikeksien tarjoilun kissoille. Nykyinen käytös piti tarkistaa sääntösivulta ennen muutoksen testausta. Ehdotus on merkitä storysta testipalautteen korvaamat suunnitelmakohdat.
- Keittiön vaakakoe käyttää asetusta `KITTY_CAFE_LANDSCAPE` tiedostossa `tests/game.e2e.ts`. Nimi viittaa kahvilaan, vaikka samalla asetuksella ajetaan keittiön testit. Komento löytyi [edistymisraportista](../progress.md). Ehdotus on käyttää huoneesta riippumatonta nimeä, jos asetus vakiintuu usean huoneen tarkistukseen.
- Rajattu Windows-ajo pysäytti Node-testiajon ja Viten aliprosessit virheeseen `spawn EPERM`. Tilatestien suora ajo ilman erillistä Node-testiprosessia auttoi rajauksessa. Tuotantokooste ja Playwright varmennettiin hyväksytyllä paikallisajolla. Ehdotus on kirjata vian oire ja toimiva ajotapa [testausohjeeseen](../install.md).
