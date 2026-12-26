# 26.12.2026 · Kahvilan vieraat ja astiat

## Tavoite ja tulos

- Selvitettiin kahvilan alkuperäisen aukiolokytkimen ja viiden minuutin vierailukierron toiminta. Käyttäjä pyysi korvaamaan yleisen automaattikierron auki olevan kahvilan asiakasvirralla. [Story 23](../stories/23-kahvilan-avaaminen-ja-vieraat.md), commit `8c64635`.
- Kahvilaan lisättiin kolmas tuoli, ensimmäinen asiakas avauksessa ja minuutin asiakasvuorot, tarjoilu, murut ja siivous. Sulkeminen ja Ellan nukkumaanmeno päättävät vierailut. Aukiolo, murut ja jäljellä oleva aika tallentuvat.
- Asiakaspaikkoihin lisättiin lautanen ja muki. Vitriini sai astianpesukoneen ja koristeelliset astiapinot. Kone pesee lautasen ja mukin kuplien ja äänen kera. Tyhjennys edellyttää kahta vapaata vitriinipaikkaa. Kahvilan ovi toimii myös vieraan poistumisreittinä. [Story 24](../stories/24-kahvilan-astiat-ja-poistumisovi.md), commit ja istunnon HEAD `4c8b35d`.
- Viimeisenä käyttäjä pyysi siirtämään koneen vitriinin oikeaan laitaan ja astiapinot vasemmalle. Sijoittelumuutos on [src/main.ts](../../src/main.ts)- ja [src/art.ts](../../src/art.ts)-tiedostoissa työpuussa. Käyttäjä rajasi tämän muutoksen pelkkiin tiedostoeditointeihin.

## Varmennukset ja jatko

- Story 23:ssa `npm.cmd run lint`, `npm.cmd test` (163 testiä) ja `npm.cmd run build` läpäisivät. Kattavassa selainajossa läpäisi 67 testiä, kaksi ohitettiin ja kolme Androidin kahvilatestiä epäonnistui kosketusvirheeseen. Korjauksen jälkeen kaikki 14 kohdennettua testiä läpäisivät työpöydällä ja Androidin pystyemulaatiossa sekä yksi Androidin vaakaemulaatiossa. [Tulokset](../progress.md#26122026--kahvilan-avaaminen-ja-vieraat)
- Story 24:ssä lint, 170 tilatestiä ja tuotantokooste läpäisivät. Lopullisessa `npm.cmd run test:e2e -- --grep 'Story 2[34]'` -ajossa läpäisi kuusi testiä. Erillisessä `KITTY_ANDROID_LANDSCAPE=1` -ajossa läpäisi Story 24:n vaakatesti. Ennen lopullista ajoa korjattiin asiakaspaikan päälle osunut lähitoimintomerkki, astioiden liian lähekkäiset kosketuskohteet ja ajoitustestin offline-valmiuden odotus. Varmennus kattoi myös kuplaliikkeen, äänen ja pesukoneen tyhjentämisen offline-uudelleenlatauksen jälkeen. [Tulokset](../progress.md#26122026--kahvilan-astiat-ja-poistumisovi)
- Paikallisen ZIPin 24 tiedostoa täsmäävät Story 24:n tuotantokoosteeseen. Viimeisen sijoittelumuutoksen jälkeen ei ajettu testejä, avattu selainta eikä tehty uutta koostetta tai ZIPiä. Nykyinen ZIP sisältää edellisen sijoittelun. Mahdollisessa seuraavassa koonnissa ajankohtainen tarkistus on alahyllyn näkyvyys hahmon ollessa vitriinin edessä. Fyysistä Android-laitetta ei kokeiltu.
- [Promptiarkisto](2026-12-26-kahvilan-vieraat-ja-astiat-prompts.md) sisältää tämän keskustelun seitsemän saatavilla olevaa käyttäjäpromptia.

## Harness-havainnot

### Testit työn laajuuden mukaan

[AGENTS.md](../../AGENTS.md) edellyttää soveltuvia testejä ja muuttuneiden näkymien selaintarkastusta. [Asennusohjeen paikalliset tarkistukset](../install.md#paikalliset-tarkistukset) suosittelee tavalliseen varmennukseen `check`-ajoa. [package.json](../../package.json) kytkee `package`-komennon samaan koko ketjuun. Koko Playwright-sarja käynnistyi Story 23:ssa myös pakettia tehtäessä. Yksi laaja uusinta kesti 10,8 minuuttia. Kolme siinä löytynyttä vikaa pystyttiin uusimaan kahvilan omilla testeillä. Alkuvaiheen Windowsin `spawn EPERM` aiheutti ylimääräisiä yrityksiä, vaikka vianrajaus löytyy asennusohjeesta. Käyttäjän kokemaa krediittikulua ei voitu mitata tai jakaa vaiheittain.

**Ehdotus.** Koko selaintestisarja ajetaan julkaisuehdokkaalle sekä silloin, kun muutos koskee laajasti yhteisiä mekanismeja. Huonestoryssä ajetaan siihen liittyvät tilatestit, tuotantokooste tarvittaessa ja rajattu `test:e2e -- --grep` muuttuneille toiminnoille. Useaan huoneeseen ulottuvassa korjauksessa lisätään mukaan yhteisiä polkuja kattavat testit. Sijoittelukorjauksessa riittää yleensä muuttuneen näkymän tarkistus. Käyttäjän rajatessa testit pois kirjataan todentamisaukko. Jos sovitut tarkistukset on jo ajettu samalle koosteelle, ZIP voidaan muodostaa erillisellä `node scripts/package.mjs` -komennolla ja dokumentoida testien laajuus. Tuotantopaketin hyväksynnän tarkistusrajat päätetään erikseen.

### AGENTS.md ja storylinkit

[AGENTS.md](../../AGENTS.md) erottaa järkevästi hyväksymiskriteerit, nykyiset huonesäännöt ja todentamisen. [Story 24](../stories/24-kahvilan-astiat-ja-poistumisovi.md) linkittää ajastuksen [Storyyn 23](../stories/23-kahvilan-avaaminen-ja-vieraat.md), joka linkittää aiempiin vierailu- ja ovipäätöksiin. Linkitykset toimivat jäljitettävyyteen. Ketju voi kuitenkin ohjata lukemaan vanhaa toiminnallisuutta tarpeettomasti. Esimerkiksi Story 23:n riippuvuusrivillä aiempi viiden minuutin kierto kuvataan lähtötilana, ja [Story 19](../stories/19-huonetoiminnot-ja-aanipalaute.md) sisältää yhä sen historiallisen hyväksymiskohdan. Ajantasainen sääntö on kahvilan ja vierailujen huonesivuilla.

**Ehdotus.** Säilytä korvauslinkit. Merkitse riippuvuusriville lyhyesti, mitä kohti linkkiä tarvitsee lukea, ja ohjaa ensin voimassa olevaan huonesääntöön. Täsmennä AGENTS.md:n aloitusohjeeseen, että pienessä jatkomuutoksessa riittävät aktiivinen story, asiaankuuluva huonesääntö ja muuttuva kohta. Toteutussuunnitelma ja edistymisraportti avataan työjonon tai varmennusten selvittämiseen.

### Kontekstin kasvu

AGENTS.md:ssä on 53 riviä ja toteutussuunnitelmassa 45. Edistymisraportissa on 403 riviä ja `tests/game.e2e.ts`:ssä 1 840. Kahdessa storyssa kertyi kontekstiin samoja hyväksymiskriteerejä useista dokumenteista, useita selaintestien tulosteita ja kuvia sekä korjausten uusintoja. Suurin tunnistettu säästökohde on näiden aineistojen lukemisen ja ajojen rajaus. Näiden tekijöiden tarkkaa osuutta krediiteistä ei ole tiedossa.

**Ehdotus.** Lue edistymisraportista aktiivinen osio ja testitiedostosta vain relevantit testit. Tulosta pitkästä ajosta yhteenveto ja epäonnistuneen testin ensimmäinen syy. Pidä kuvakaappaukset tiedostoina ja avaa vain kuvat, jotka tarvitaan päätökseen. Pidä Story 23:n ja 24:n kaltaisten muutosten välissä mahdollisuus jatkaa uudessa istunnossa uusimman storylinkin, viimeisen commitin ja avoimien varmennusten avulla.
