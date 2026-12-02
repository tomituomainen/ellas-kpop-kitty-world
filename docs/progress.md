# Edistyminen

## 2.12.2026 · Huonekohtaiset sijoittelusäännöt ja kohdevihjeet

Storyt 06–10 toteutettiin. [Sijoittelusäännöt](room-rules/README.md) kuvaavat neljän huoneen kohteet, hyväksytyt yhdistelmät, kapasiteetit, seuraukset ja hylkäykset. Sääntösivujen testitapaukset tarkistavat pelin toimintaa ja tallennettavaa tilaa. Sijoitteluarviointi on yhteinen kohdevihjeille, napautukselle ja vedolle.

Korostus ja ✓ näkyvät heti, kun pelaaja valitsee siirrettävän olion tai aloittaa vedon. Merkki toimii myös osittain peittyneen kohteen valintaan. Olemassa olevat sijoittelusäännöt ja tallennemuoto säilyivät. Keittiön lyhyt vihje suosittelee sopivaa reseptilaitetta, kun siinä on tilaa.

- `npm.cmd run package` läpäisi lintin, 73 sääntö-, tila- ja materiaalitestiä, typecheckin ja tuotantokoosteen. Playwrightissa 14 testiä läpäisi ja kaksi ohitettiin suunnitellusti testiprofiilin perusteella. Offline-testissä valittiin ja käytettiin kohdevihjettä kaikissa neljässä huoneessa.
- Neljän huoneen kuvat tarkastettiin [työpöydällä](../test-results/kohdevihjeet-tyopoyta.png), [Androidin pystynäkymässä](../test-results/kohdevihjeet-android-pysty.png) ja [Androidin vaakanäkymässä](../test-results/kohdevihjeet-android-vaaka.png). Vaakanäkymässä palauterivin teksti näkyy pelialueen alla ilman vieritystä. Joidenkin alareunassa olevien hahmojen nimilaput osuvat osittain pelialueen reunan taakse vaakanäkymässä.
- Paikallinen [ZIP-paketti](../release/ellas-kpop-kitty-world.zip) luotiin koontitarkistuksen jälkeen. SHA-256 `0a2182f938c678a1bfe94f9a1be6570b6b0aedc8067f295bba3242eaa6a1ca53`.

Androidin laitehyväksyntä on avoin. Kokeile varsinaisella kohdelaitteella [paikallisen asennuksen ohjeella](install.md), löytääkö pelaaja ilman aikuisen ohjetta kissanpedin ja taikinalle uunin. Katkaise sen jälkeen verkko ja toista molemmat. Androidin USB-työkalua ei löytynyt tämän ajon PowerShell-polusta.

## 1.12.2026 · Paikallinen julkaisuehdokas

Neljä leikkihuonetta, Ella ja kolme ystävää, yhdeksän kissaa ja 52 käytettävää esinemääritelmää. Kahvilassa voi palvella vieraita ja keittiössä valmistaa kolme reseptiä. Kuunvalon pop -keikka käyttää omaperäistä äänisilmukkaa, kahta lavavaloväriä ja konfettia. Ellan kodista löytyvät iltatoimet, yövalon salaisuus ja toistettava syntymäpäiväjuhla yhdeksällä kynttilällä.

Katalogi, tilalogiikka ja käyttöliittymä ovat erillään. Käytössä ovat TypeScript, Vite, HTML-painikkeet, SVG-kuvitus ja Web Audio. Tallenne ja varmuuskopio ovat paikallisia. Huoneen ja pelin vaihtelut säilyvät myös offline-uudelleenlatauksessa.

## Tarkistukset

- Puhdas lockfile-asennus onnistui komennolla `npm.cmd ci --offline --registry=https://registry.npmjs.org --cache .delivery-cache/npm --no-audit --no-fund`. Käytössä olivat Node 22.16.0 ja npm 10.9.2.
- `npm.cmd run package` ajoi lintin, 8 yksikkö- ja materiaalitestiä, typecheckin, tuotantokoosteen ja selaintestit. Selaimessa 12 testiä läpäisi ja kaksi ohitettiin suunnitellusti projektille kuuluvan ajon vuoksi. Vaakanäkymä testattiin Android-emulaatiossa ja palvelutyöntekijän päivitys työpöydällä.
- Tuotantoajo käytti asennettua Chromea 157.0.8103.51 osoitteessa `http://localhost:4173`. Työpöydän näkymä oli 1280 × 900. Pixel 7 -emulaatio kattoi pystynäkymän ja kosketusvedot. Vaakanäkymä oli 851 × 393.
- Tarkastetut kuvakaappaukset ovat `test-results/`-hakemiston testikohtaisissa kansioissa. Koosteet `test-results/visuaalinen-tarkastus/`-hakemistossa kattavat neljä huonetta, tarjoilun, keikan ja syntymäpäiväjuhlan. Testien uusinta tuottaa alkuperäiset kuvat uudelleen.
- Kehityspalvelin toimi osoitteessa `http://localhost:5173`. VS Code -profiilin tehtäväviittaus, Viten valmiusrivi ja kehitysversion renderöinti Chromessa tarkistettiin. F5-painallus VS Codessa on käsin tehtävä tarkistus. Computer Use -skill kieltää terminaalikomentojen käynnistämisen käyttöliittymäautomaation kautta, ja F5 käynnistää npm-tehtävän.
- Paketin sijainti on `release/ellas-kpop-kitty-world.zip`. Staattiset lähdöt ovat myös `dist/`-hakemistossa.

## Hyväksyntä

| ID | Tila ja todiste |
|---|---|
| A01 | Lockfile, npm-komennot, kehityspalvelin ja tuotantokooste hyväksytty. VS Coden F5:n käyttöliittymätarkistus avoin. |
| A02 | Neljä huonetta ja säilyvä huonetila hyväksytty Chromessa. Pysty- ja vaakasommittelu hyväksytty emulaatiossa. |
| A03 | Veto, napautus, peruutus, virheellinen pudotus, säilytys ja kantaminen hyväksytty työpöytä- ja kosketustesteissä. |
| A04 | Neljä ihmistä ja yhdeksän kissaa toteutettu. Ruokinta ja silittäminen hyväksytty selaimessa. Lelut, peti ja sylissä kantaminen tarkistettu tilatesteillä. |
| A05 | Kahvilan avaaminen, vieras, tarjoilu, tiskaus, kaikki kolme reseptiä ja virheellinen resepti hyväksytty selaimessa. |
| A06 | Keikan elinkaari, kaksi valoväriä, konfetti, tarjoilu, esiintyjät ja äänen pysähtyminen hyväksytty selaimessa. |
| A07 | Iltatoimet, moppi, astiat ja roskasuoja hyväksytty selain- ja tilatesteissä. |
| A08 | Vaihe, yö, seuraava aamu ja säilyvä sotku hyväksytty molemmissa selainprofiileissa. |
| A09 | Uudelleenlataus, nollauksen peruutus ja vahvistus, varmuuskopio sekä uudelleenkäynnistys kahden vioittuneen kopion jälkeen hyväksytty. |
| A10 | Lahja, tervehdys, yhdeksän kynttilää, toistaminen ja yövalon tähtikissa hyväksytty. |
| A11 | Manifesti, kuvakkeet, tuotannon offline-lataus, äänet ja versioitu päivitys hyväksytty paikallisessa Chromessa. |
| A12 | Omaperäiset kuvat ja äänet dokumentoitu. Paikallinen katselmus tehty. Lahjan antajan hyväksyntä avoin. |
| A13 | Koontitarkistus ja selaintestit hyväksytty. Pelitestien valvotuissa poluissa ei ollut selaimen konsolivirheitä. |
| A14 | Katalogin 52 esinemääritelmää ja ydintoiminnot paikallisesti tarkistettu. Oikean Android-laitteen hyväksyntä avoin. |

## Jatkotoimet

1. Tee kohdelaitteella [Android-asennus ja lentotilatesti](install.md). Tarkista kosketuksen tuntuma, näytön kääntö, ääni, taustalta paluu ja vähintään yksi kokonainen leikkipäivä.
2. Hyväksy lahjan ilme ja äänet laitekokeilun jälkeen.
3. Jos testissä löytyy korjattavaa, toista se ensin paikallisesti. Aja muutoksen jälkeen `npm.cmd run package` ja kokoa laitteelle uusi versio. Säilytä sama HTTPS-osoite tai localhost-portti.
4. P1:n lisäteemat, laajemmat vaate- ja reseptivalikoimat, kissojen yksilölliset persoonallisuudet ja tallenteen vienti sekä P2-ideat odottavat mahdollista jatkotyötä.

Kohdelaitteen ja Androidin USB-työkalun saatavuutta ei voitu todentaa tässä työtilassa. Asennuksen paikallinen palvelin ja lahjan jako on kuvattu asennusohjeessa.
