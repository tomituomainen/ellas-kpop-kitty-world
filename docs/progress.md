# Edistyminen

## 28.12.2026 · Ellan vaaleat hiukset

Ellan hahmon yhteinen hiusväri on lämpimän vaalea. Lint, 191 tila- ja sääntötestiä, tuotantokooste sekä neljä vaatekaapin ja keikkasalin selaintestiä läpäisivät. Kodin viimeistelytesti pysähtyi lahjan korostukseen työpöydällä ja pesun lähimerkkiin Android-emulaatiossa. [Vaatekaapin ja vaaterekin kuvakaappaukset](../test-results/ellan-vaaleat-hiukset/)

## 28.12.2026 · Tarjoilupaikan keltainen laatikko

Asiakkaan kattauksen vieressä näkynyt keltainen kuvake poistettiin. Puhtaan paikan tunnistaa lautasesta ja mukista. Toimiva tarjoilukohde näkyy ✓-merkillä valinnan ja vedon aikana, ja murut näkyvät siivoukseen asti.

Lint, 191 tila- ja sääntötestiä, tuotantokooste ja yhdeksän kohdennettua selaintestiä läpäisivät. Kahvilan kattaus, tarjoilu ja siivous tarkistettiin työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa. Kodin ja keikkasalin vierailut läpäisivät työpöydän ja Androidin vaakaemulaation testit. [Kuvakaappaukset](../test-results/tarjoilupaikan-kuvake/) · [Android pystyssä](../test-results/tarjoilupaikan-kuvake-pysty/)

## 28.12.2026 · Kahvilan minuutit ja kellon nollaus

Kahvilan asiakas lähtee minuutti saapumisestaan tai minuutti viimeisestä annoksesta. Ajastin säilyy, kun asiakas vaihtaa tuolia tai siirtyy lattialle. Puhelimella kutsutulla vieraalla ei ole asiakasajastinta. Kellon nollaus vaihtaa Web Workerin ja aloittaa uuden pelin ajan kello 06.00. [Kahvilan säännöt](room-rules/cafe.md) · [Kellon story](stories/18-vuorokausi-tallennus-ja-varmennus.md)

Lint, 191 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Kohdennetut kahvila- ja kellotestit läpäisivät työpöydällä ja Androidin vaakaemulaatiossa. Kahvilatesti läpäisi myös Androidin pystyemulaatiossa. Aidolla kellolla Sumi poistui 60,23 sekunnissa, Nova saapui ja puhelimella kutsuttu Aava jäi. [Kahvilan kuvakaappaukset](../test-results/kahvilan-minuuttiajastus/) · [Kellon kuvakaappaukset](../test-results/kellon-nollaus/)

## 28.12.2026 · Vieraiden saapuminen

[Story 23:n pelipalaute](stories/23-kahvilan-avaaminen-ja-vieraat.md#pelipalaute--vieraat-saapuvat-kutsusta) korjaa asiakkaan siirtymisen kahvilasta keittiöön. Ihmisvieraat aloittavat huoneiden ulkopuolella ja saapuvat puhelimella kutsuttaessa tai avoimen kahvilan asiakkaiksi. Poistuvat vieraat siirtyvät huoneiden ulkopuolelle kannettavineen. Tallenneversio 3 säilyttää kalusteisiin sijoitetut vieraat ja aktiiviset asiakkaat. Vanhan tallenteen muut ihmisvieraat ovat taas kutsuttavissa puhelimella.

Lint, 190 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Tilatestit kattavat vanhaan tallenteeseen keittiöön päätyneen Sumin, käynnissä olevan asiakaskäynnin säilymisen ja vieraan kutsumisen uudelleen.

Playwrightin 14 kohdennettua testiä läpäisivät työpöydällä ja Androidin vaakaemulaatiossa. Testeissä kahvila vaihtoi asiakasta Ellan ollessa keittiössä. Hyvästely, puhelimella kutsuminen, saapumisliike, vähennetty liike ja offline-uudelleenlataus tarkistettiin. [Kuvakaappaukset](../test-results/vieraiden-saapuminen-varmennus/)

## 28.12.2026 · Resepti-ikkunan valmistumisviesti

Resepti-ikkuna kertoo valmistuneen annoksen nimen ja sijainnin neljän sekunnin ajan ja sulkeutuu sitten. Pöydän ollessa täynnä viesti kertoo annoksen löytyvän lattialta. Viesti väistyy myös, jos pelaaja sulkee ohjeen, siirtää annosta tai vaihtaa reseptiä ennen ajastimen päättymistä. Uusin muutos jäi käyttäjän manuaaliseen testaukseen.

## 28.12.2026 · Valmiit keittiöannokset

[Story 13](stories/13-keittion-vapaa-leikki.md) näyttää onnistuneesta valmistuksesta **Valmis!**-palautteen ja sulkee reseptiohjeen. Annos siirtyy samassa astiassa työtasolle tai vapaaseen kohtaan lattialle. Jos paikkaa ei löydy, ohje pysyy auki ja ainekset säilyvät. Aiemman tallenteen valmis annos siirtyy laitteen ottopaikalta tarjolle, kun sille löytyy paikka.

Lint, 189 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Tilatestit kattavat täyden työtason, vapaan lattian annospaikan ja tilanteen, jossa myös annospaikat ovat täynnä. Kaikki kolme reseptiä ja keittiön siivousskenaario läpäisivät työpöytä-Chromessa ja Androidin vaakaemulaatiossa. [Reseptit ja kuvakaappaukset](../test-results/keittio-valmis-reseptit/) · [Siivous ja tarjoilu kissalle](../test-results/keittio-valmis-toimitus/).

## 28.12.2026 · Puhelimen ja iPadin vaakasovitus

[Story 25](stories/25-mobiilipelin-kaytettavyys.md#puhelimen-ja-ipadin-vaakasovitus) siirtää matalassa vaakanäkymässä pienemmän vitriinin oikeaan laitaan ja suurentaa pöytää. Keittiön astioita kasvatettiin ja siivousvälineiden kokoa tasattiin. Hahmojen aloituspaikkoja ja toimintotekstejä väljennettiin, ja asiakkaiden astioihin voi osua istuvan hahmon vierestä. Kodin vaatekaapin esikatselu ja asuvalinnat mahtuvat samaan näkymään.

Vaakasovituksessa käytettiin Chromen iPhone SE ‑profiileja 568 × 320 ja 667 × 375 sekä iPad-profiilia 1024 × 768. Testi tarkistaa kaikkien huoneiden alkutilan, tekstirajat, keittiön hyllyt ja avatun jääkaapin sekä vaatekaapin. [Vaakatesti](../tests/landscape.e2e.ts) · [Kuvakaappaukset](../test-results/vaaka-ios-ipad/). Fyysisten laitteiden validointi jää käyttäjälle.

Lint, 187 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Kohdennetussa selainajossa läpäisi 18 testiä ja neljä ohitettiin selainprofiilin mukaan. Ajo kattoi myös Androidin vaakanäkymän ja kosketuksen. [Pelitoimintojen tarkistus](../test-results/vaaka-valmis/).

## 28.12.2026 · Kahvilan asettelu ja kahvilammikko

Ulko-ovi siirtyi vasemmalle ennen WC:tä, ja asiakkaiden saapumis- ja poistumisliike seuraa ovea. Kissanpeti on vasemmalla etualalla, ruokakupin aloituspaikka on pöydän edessä ja seinäkyltti on ylempänä. Kahvin kaadosta syntyy 30 %:n todennäköisyydellä yksi siivottava lammikko ruokakupin aloituspaikan viereen, jos lattialla ei ole jo lammikkoa. Vanhoista tallenteista poistuu alkuperäinen oletuslammikko. [Story 25](stories/25-mobiilipelin-kaytettavyys.md#kahvilan-asettelu-ja-kahvilammikko)

`npm.cmd run lint`, `npm.cmd run build` ja 187 tila- ja sääntötestiä läpäisivät. Tilatestit käännettiin komennolla `node node_modules/typescript/bin/tsc -p tsconfig.test.json` ja ajettiin ilman testiprosessien eristystä. Käyttöliittymätestaus jää käyttäjälle.

## 28.12.2026 · Vaakapuhelimen kohteiden suurennus

[Story 25](stories/25-mobiilipelin-kaytettavyys.md#vaakapuhelimen-kohteiden-koko) suurentaa kahvilan pöytää ja vitriinin tavaroita, keittiön jääkaappia ja hyllyillä olevia tavaroita, keikkasalin vaaterekkiä sekä kodin käsienpesuallasta. Vitriinin, jääkaapin ja tarvikehyllyn hyllyvälit sovitettiin tavaroiden ja niiden kosketusalueiden kokoon. Kahvilan seinäkyltti siirrettiin vitriinin tieltä.

`npm.cmd run lint` ja `npm.cmd run build` läpäisivät. Windowsin sandbox esti oletusajon testialiprosessin, joten 185 tila- ja sääntötestiä ajettiin onnistuneesti komennolla `node --experimental-test-isolation=none --test .delivery-cache/unit/tests/state.test.js`. Sovitus tarkistettiin mitoista ja SVG-koordinaateista. Käyttöliittymän manuaalitestaus jää käyttäjälle.

## 27.12.2026 · Mobiilipelin kosketus ja päivitys

Tyhjästä pelialueesta painaminen liikuttaa Ellaa; hahmon tai tavaran painaminen jatkaa kohteen valintaa ja vetoa. Reittinuolen pito kävelyttää Ellaa reitin suuntaan. Hahmojen päällekkäisyysjärjestys on Ella, muut ihmiset, kissat ja tavarat; kannettava tavara jää kantajansa päälle. Valitun kohteen nimirivi ja Peru valinta -teksti poistettiin. Huoneen nimi ja tilaviesti siirrettiin yläreunan painikeriville, ja vaakatilan pelialuetta kasvatettiin.

PWA-päivityksessä Viten sisältötiivisteelliset asset-nimet säilyvät. Palvelutyöntekijä ohittaa skriptin HTTP-välimuistin päivitystarkistuksessa, ottaa uuden asennuksen heti käyttöön ja lataa avoimen pelin uuden version controller-vaihdon jälkeen.

- Ennen tämän istunnon viimeisimpiä ohjaus-, päällekkäisyys- ja ylärivimuutoksia `npm.cmd run lint`, 185 tila- ja sääntötestiä sekä `npm.cmd run build` läpäisivät. Kohdennettu Playwright-ajo läpäisi 4 testiä ja ohitti 2 selainprofiilin mukaan. Kuvakaappaukset ovat `test-results/story25-release-check/`-hakemistossa.
- Käyttäjä ilmoitti manuaalitestauksen suoritetuksi; eriteltyjä tuloksia ei annettu. Viimeisimpiä muutoksia ja päivitettyä selaintestiä ei ajettu automatisoidusti käyttäjän pyynnöstä.
- Fyysisen Android-laitteen tai julkaistun GitHub Pages -sivun tarkistuksesta ei annettu erillistä tietoa.
- Tavallinen `npm.cmd test` oli aiemmin estynyt Windows-sandboxin `spawn EPERM` -rajaan; tila- ja sääntötestit ajettiin Node 22:ssa ilman prosessieristystä.

## 27.12.2026 · Automaattinen GitHub Pages -julkaisu

GitHub Actions käynnistyy nyt `main`-haaran pushista ja julkaisee `dist/`-koosteen, kun lint, tilatestit ja build onnistuvat. Käsin käynnistettävä ajo säilyy koontitarkistusta ja aiemman hyväksytyn commitin palautusta varten. README, asennusohje ja Story 22 päivitettiin vastaamaan käynnistystapaa. Testejä ei ajettu; työnkulun ehtomuutokset käytiin läpi ja `git diff --check` läpäisi.

## 27.12.2026 · Ihmisvieraiden toiminnot

Ihmisvieraat voivat tehdä keittiössä käsienpesun sekä kotona käsilläseisonnan, peseytymisen, hampaidenpesun, lukemisen ja rengaskeinun vetämällä hahmon kohteeseen. Yksi hahmo kerrallaan käyttää kunkin kodin leikkipaikan. Temppuasennot päättyvät itsestään ja hahmon siirtäminen lopettaa toiminnon. Vieraat pysyvät paikallaan toiminnon aikana. Huonesäännöt, tilatestit ja Story 17:n jälkipalaute päivitettiin.

`npm.cmd run lint`, `npm.cmd test` (185 testiä) ja `npm.cmd run build` läpäisivät. `git diff --check` läpäisi; Git ilmoitti LF–CRLF-muunnoshuomioista jo ennestään muuttuneissa tiedostoissa. Selaintestejä tai käyttöliittymän manuaalitestausta ei tehty käyttäjän pyynnöstä.

## 27.12.2026 · Mobiilipelin käytettävyys, Story 25 kohdat 3–7

Yläpalkista poistui pelin nimi. Päivä ja kellonaika näkyvät yhdessä, ja huoneen nimi sekä viimeisin viesti ovat samalla aina näkyvällä tilarivillä. Puhelin-, ääni-, koko näyttö- ja aloituskuvakkeilla on ruudunlukijanimet; äänen tila näkyy myös painikkeen tilana. Aloita alusta avaa edelleen vahvistuksen. Koko näytön painike seuraa selaimen todellista tilaa ja näyttää epäonnistumisesta viestin.

Tavallinen reaktiosydän poistui. Toimintojen tekstit, pesukuplat ja laulun sävelmerkit jäivät. Astianpesukone hyväksyy puhtaat, likaiset ja täytetyt mukit, lasit, lautaset ja ruokakupit. Kuormalla ei ole kappalerajaa. Pesu tyhjentää sisällöt; tyhjennys palauttaa jokaisen mahtuvan astian ja jättää loput koneeseen. Huonesäännöt ja peliohje päivitettiin.

`npm.cmd run lint`, `npm.cmd test` (175 testiä) ja `npm.cmd run build` läpäisivät. Päivitetyt selaintestit jäivät ajamatta käyttäjän pyynnöstä. Käyttöliittymän näkymien, pysty- ja vaakasuuntaan sopivuuden, kosketuksen ja Fullscreen API:n selaintilan manuaalitestaus on käyttäjällä.

Keittiön resepti- ja jääkaappiohjeet avautuvat suoraan pelialueen sisään. Ohje antaa vihjeen, mutta ainekset ja astia pitää vetää laitteeseen; niiden lisäämiseen tai poistamiseen ei ole painikkeita. Maito, mansikka ja taikina ovat uudessa pelissä ja täydennyksen jälkeen jääkaapissa. Astiat ja kaakaojauhe jäävät hyllylle. Vanhojen tallenteiden aiempi seitsemän paikan hylly siirtyy uuteen varastojakoon.

Fullscreen API laajentaa koko valkoisen pelikortin. Kellon ja puhelimen kuvakeohjaimet ovat kortin oikeassa yläkulmassa; huonerivi pysyy mukana koko näytössä, ja vuorokaudenvaiheen toistoteksti poistuu muista huoneista. Koko näytön tilan alaosan tekstit ja ohjaimet jäävät saman kortin sisään.

Keittiömuutoksen jälkeen `npm.cmd run lint`, `npm.cmd test` (177 testiä) ja `npm.cmd run build` läpäisivät. Päivitetyt selaintestit sekä manuaalinen käyttöliittymän, kosketuksen ja koko näytön tarkistus jäivät käyttäjälle tämän pyynnöstä.

## 26.12.2026 · Ellan kosketusliikkuminen ja huonereitit

[Story 25:n kohdat 1–2](stories/25-mobiilipelin-kaytettavyys.md) toteuttavat pidolla jatkuvan Ellan liikkeen painalluksen suuntaan ja tasonvaihdon pystyohjauksella. Alarivin nuolipainikkeet poistuivat; tietokoneen kaikki neljä nuolinäppäintä säilyivät. Reunaan päin pidetty syöte siirtää Ellan nykyistä reittiä pitkin naapurihuoneeseen myös taaemmalta tasolta. Reuna ilman naapuria pysäyttää Ellan kävelylinjalle. Esineiden ja toimintokohteiden napautukset sekä pudotukset säilyivät etusijalla. Yhteiset huonesäännöt, käyttöohje ja aiempien liikkumisstoryjen viittaukset päivitettiin.

Tila- ja selaintestien kattavuutta päivitettiin. Käyttäjä raportoi liikkeen toimivan tietokoneella hyvin; kosketusohjauksen ja reunasiirtymien manuaalituloksia ei ole vielä raportoitu. Testejä, koontia, selainta tai visuaalisia tarkistuksia ei ajettu käyttäjän manuaalitestausta varten. Kohdat 3–7 eivät sisälly tähän muutokseen.

## 26.12.2026 · Kahvilan astiat ja poistumisovi

[Story 24](stories/24-kahvilan-astiat-ja-poistumisovi.md) toi asiakkaiden pöytäpaikoille lautaset ja kahvimukit. Vitriinin astianpesukone pesee astiat kuplien ja pesuäänen kera. Tyhjennys palauttaa lautasen ja mukin vitriiniin, kun molemmille on paikka. Asiakkaan voi hyvästellä myös kahvilan ovesta. Vanhaan auki olevan kahvilan tallenteeseen lisätään astiat ja kone, ja pesukoneen kuorma säilyy uudelleenlatauksessa.

`npm.cmd run lint`, `npm.cmd test` (170 testiä) ja `npm.cmd run build` läpäisivät. Kuusi kahvilan selaintestiä läpäisi työpöydällä ja Androidin pystyemulaatiossa. Androidin vaakaemulaatiossa läpäisi erillinen kattaus-, pesu- ja poistumistesti. Testit mittasivat kuplien liikkeen, vahvistivat pesuäänen, tarkistivat vähennetyn liikkeen kuplat ja tyhjensivät koneen offline-uudelleenlatauksen jälkeen. [Työpöytä ja pystynäkymä](../test-results/story24-verification/) · [Vaakanäkymä](../test-results/story24-verification-vaaka/)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää 24 tiedostoa, jotka täsmäävät tuotantokoosteeseen. SHA-256 `833f94d04ee48708e83894cfcafef7930f35f07a98e739162087022f2bd77384`. Fyysisen Android-laitteen kokeilu on avoin.

## 26.12.2026 · Kahvilan avaaminen ja vieraat

[Story 23](stories/23-kahvilan-avaaminen-ja-vieraat.md) toi kahvilaan kolme asiakaspaikkaa, aukioloajan asiakasvuorot, tarjoilu- ja hyvästelypalautteet sekä murujen siivouksen. Kahvila sulkeutuu ovesta tai Ellan mennessä nukkumaan. Muut vierailut hoituvat puhelimella ja **Heippa**-toiminnolla. Peli tallentaa vierailun vaiheen, jäljellä olevan ajan ja murut. Vanhat tallenteet saavat uuden tuolin ja liinan.

`npm.cmd run lint`, `npm.cmd test` (163 testiä) ja `npm.cmd run build` läpäisivät. Koko selainajossa läpäisi 67 testiä, kaksi ohitettiin selainprofiilin mukaan ja kolmessa Androidin kahvilatestissä vieraan valinta laukaisi samalla uuden **Heippa**-painikkeen. Korjauksen jälkeen kaikki 14 kohdennettua testiä läpäisivät työpöydällä ja Androidin pystyemulaatiossa. Androidin vaakaemulaatiossa läpäisi erillinen kahvilatesti. Tarkistin kuvakaappauksista kolmannen tuolin, oven, vitriinin liinan ja murut. Selaintesti mittasi saapumisliikkeen, varmisti palautteen vähennetyn liikkeen tilassa ja latasi auki olevan kahvilan offline-tilassa. [Työpöytä ja pystynäkymä](../test-results/story23-final/) · [Vaakanäkymä](../test-results/story23-final-vaaka/)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää 24 tiedostoa, jotka täsmäävät tuotantokoosteeseen. SHA-256 `22fdb28d0c71f18510198429ac4efee895bac4c9691c145844f77222cf1e29b3`. Fyysisen Android-laitteen kokeilu on avoin.

## 26.12.2026 · GitHub Pages -julkaisun valmistelu

[Story 22](stories/22-github-pages-julkaisu.md) sai käsin käynnistettävän [GitHub Actions -työnkulun](../.github/workflows/pages.yml) sekä [julkaisu-, palautus- ja Android-ohjeet](install.md#github-pages--julkaisu). Ajolla voi tarkistaa koonnin ja julkaista hyväksytyn version `main`-haaran historiasta.

Paikallisessa tuotantokoosteessa on 24 tiedostoa ja viisi MP3-kappaletta. Kooste tarkistettiin polussa `/ellas-kpop-kitty-world/`. Työpöydän ja Androidin pystyemulaation kohdennetussa Playwright-ajossa läpäisi seitsemän testiä ja yksi ohitettiin selainprofiilin mukaan. Tarkistukset kattoivat manifestin, kuvakkeet, palvelutyöntekijän rajauksen, kellon Web Workerin, offline-leikin ja kappaleet. Kahden koosteen simuloitu päivitys säilytti pelitallenteen. [Kuvakaappaukset](../test-results/story22-pages/)

Androidin vaakaemulaatiossa läpäisi kolme kohdennettua testiä. Syntymäpäiväkortti tarkistettiin ruudulta työpöydällä sekä Androidin pysty- ja vaakakoossa. [Vaakanäkymän kuvakaappaukset](../test-results/story22-pages-vaaka/)

`npm.cmd run check` läpäisi lintin, TypeScript-tarkistuksen, tuotantokoosteen ja 170 tilatestiä. Selainajossa läpäisi 72 testiä ja kaksi ohitettiin selainprofiilin mukaan. Ensimmäisen uusinta-ajon kaksi Android-tapausta epäonnistui, mutta molemmat läpäisivät heti erillisajossa ja seuraava koko ajo läpäisi. Dokumentoidussa `KITTY_PAGES_TEST=1` -ajossa polussa `/ellas-kpop-kitty-world/` läpäisi seitsemän testiä ja yksi ohitettiin Androidin palvelutyöntekijäpäivityksen simuloinnin takia.

Käyttäjä vahvisti viiden MP3:n syötemateriaalit luvallisiksi, maksulliseen tiliin perustuvan oikeuden tai erillisen luvan sekä julkisen jakelun hyväksynnän 26.12.2026. GitHub Actions -ajo [#51953960841](https://github.com/tomituomainen/ellas-kpop-kitty-world/actions/runs/51953960841) läpäisi tarkistuksen ja julkaisi commitin `72c47619a94377bdc4d562f06630927f0b186de9` osoitteeseen https://tomituomainen.github.io/ellas-kpop-kitty-world/. HTTPS-sivu, manifesti ja sen JavaScript- sekä CSS-resurssit vastasivat koodilla 200. Julkaistun osoitteen Playwright-ajossa läpäisi kahdeksan työpöytä- ja Android-emulaatiotestiä: lahja ja konfetti, keikkamusiikki, vuorokausiworker sekä offline-uudelleenlataus. Fyysisen Android-laitteen lentotilatesti on avoin.

## 25.12.2026 · Worker-kello ja jatkuva konfetti

Vuorokausikellon ajastin lähettää monotonisia aikaleimoja omasta Web Workerista. Käyttöliittymä päivittää pelitilan aikaleimojen mukaan. Ennen nollausta tai tuoreempaa näytettä muodostuneet viestit ohitetaan. Näkyvä peli kerää aikaa myös valikkojen ollessa auki. Piilossa tai sivulta poissa kulunut aika ohitetaan. Jos selaimessa ei voi käynnistää työntekijää, kello käyttää tavallista selainajastinta.

Kortin konfetti sataa heti avattaessa ja koko kortin aukiolon ajan myös vähennetyn liikkeen tilassa. Kortin käynnistys- ja pysäytyspainikkeet poistettiin.

`npm.cmd run lint`, `npm.cmd test` (158 testiä) ja `npm.cmd run build` läpäisivät. Työpöydän ja Androidin pystyemulaation 10 kohdennettua selaintestiä sekä Androidin vaakaemulaation kolme testiä läpäisivät. Työntekijän aikaleimoja saapui 1,25 sekunnin pääsäie-eston ajalta. Kello päivittyi eston jälkeen, ja työntekijä latautui myös offline-uudelleenlatauksessa. Konfetin liike mitattiin sekä tavallisessa että vähennetyn liikkeen tilassa. [Työpöytä ja pystynäkymä](../test-results/worker-vuorokausi/) · [Vaakanäkymä](../test-results/worker-vuorokausi-vaaka/)

Oikealla selaimen kellolla Android-emulaatio näytti nollauksen jälkeen kello 07.00 noin 30 sekunnissa ja kello 08.00 noin 60 sekunnissa ilman pelitoimia. Puhelimen ollessa auki kello eteni 09.00:aan noin 90 sekunnissa. Fyysisen Android-laitteen kokeilu on avoin. [Oikean ajan ajo](../test-results/worker-oikea-aika/puhelin-kello-09.png)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää 24 tuotantotiedostoa, mukana kelloa ajava työntekijä. Kaikki tiedostot täsmäävät tuotantokoosteeseen. SHA-256 `2bf58ff3715cac5ae8002eefa01b50e4beabe223c607a49afcc032a138e73d18`.

## 25.12.2026 · Kellonaika ja syntymäpäiväkortin sade

Kello näyttää alkaneen pelitunnin, esimerkiksi **Päivä 1 · Aamu 06.00**. Näkyvissä pelattu minuutti vie kelloa kaksi tuntia eteenpäin. Hidas ajastinkutsu laskee mukaan kuluneen ajan. Aiemmalla koosteella kolmen minuutin ohjattu ajastinkatkos jätti näkyvän pelin aamuun. Taustalle siirtyminen ja sovelluksen keskeytys katkaisevat ajan kertymisen edelleen.

Kortin sateen värit erottuivat aiempaa vahvemmin. Tässä versiossa vähennetyn liikkeen tila tarjosi painikkeet **Käynnistä konfettisade** ja **Pysäytä konfettisade**. [Jatkuva sade](#25122026--worker-kello-ja-jatkuva-konfetti) korvasi painikkeet.

Androidin pystyemulaatiossa tuotantokooste vaihtoi ilman pelitoimia aamusta päivään kello 12.00 noin 180 sekunnissa selaimen todellisella kellolla. Ohjatulla ajalla tarkistettiin 30 sekunnin tuntirajat, pitkä ajastinkatkos ja pelin jatkuminen offline-uudelleenlatauksen jälkeen. [Kolmen minuutin ajo](../test-results/kello-oikea-aika/kolme-minuuttia.png)

`npm.cmd run lint`, `npm.cmd test` (158 testiä) ja `npm.cmd run build` läpäisivät. Työpöydän sekä Androidin pysty- ja vaakaselaimessa verrattiin konfetin sijaintia selaimen kellolla. Tarkistukset kattoivat automaattisen sateen, vähennetyn liikkeen tilan sekä sateen käynnistyksen ja pysäytyksen kortista. Ensimmäisissä ajoissa läpäisi 12 selaintapausta. Kaksi muuta tapausta läpäisivät, kun palvelutyöntekijän odotusta täsmennettiin ja reunanuolen sijainti mitattiin sen keskikohdasta. [Työpöytä ja pystynäkymä](../test-results/kello-ja-konfetti/) · [Vaakanäkymä](../test-results/kello-ja-konfetti-vaaka/) · [Uusinnat](../test-results/kello-ja-konfetti-uusinta/)

Paikallisen ZIP-paketin 23 tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `bbe968dbe314945a2bd85c5d550c306ed23239b05b96414c7eaa33b82a6cbdb5`. Fyysisen Android-laitteen kokeilu on avoin.

## 25.12.2026 · Vuorokausi ja tallennus

[Story 18](stories/18-vuorokausi-tallennus-ja-varmennus.md) toi automaattisen 12 minuutin vuorokauden. Yläpalkki ja valaistus vaihtuvat kolmen minuutin välein. Kodin sängystä voi herätä kesken päivän tai aloittaa uuden aamun. Päivänvaihto säilyttää tavaroiden paikat ja käynnissä olevan keikan.

Tallennusversio 2 säilyttää päivän numeron ja kuluneen peliajan. Vanhat kellovaiheet muunnetaan vastaavan vaiheen alkuun. Kellon kuluminen keskeytetään näkyvyys- ja elinkaaritapahtumista. Alkuperäinen viiden sekunnin mittausraja poistettiin [kellon korjauksessa](#25122026--kellonaika-ja-syntymäpäiväkortin-sade).

`npm.cmd run check` läpäisi lintin, 158 tila- ja sääntötestiä sekä tuotantokoosteen. Selaimessa läpäisi 61 testiä ja kaksi ohitettiin selainprofiilin mukaan. Kahdessa vanhassa testissä herääminen piti päivittää käyttämään univalikkoa. Palvelutyöntekijän päivitystestin palvelin joutui purkamaan prosenttikoodatun tiedostonimen, jotta se löysi kaikki esiladattavat tiedostot. Vaakatestissä korjattiin kosketus, joka saattoi jatkua juuri avautuneen univalikon painikkeeseen. Korjatun koosteen viisi Androidin vaakatestiä läpäisivät. [Työpöytä ja pystynäkymä](../test-results/story18-korjattu/) · [Vaakanäkymä](../test-results/story18-vaaka-korjattu/)

Kaikki kolme koontiajon epäonnistunutta selaintapausta läpäisivät korjattuina kohdennetuissa uusinta-ajoissa. Iltatoimien testi siirtyy keittiöön reittinuolella, jotta kiireinen testikone ei pidä kävelynäppäintä pohjassa yli seuraavan huonerajan. [Lopputarkistus](../test-results/story18-lopputarkistus/)

Tarkistin ruutukaappauksista kellon, puhelimen, reunanuolien ja kävelyohjainten asettelun työpöydällä sekä Androidin pysty- ja vaakasuunnassa. Vaihepalaute näkyi myös vähennetyn liikkeen tilassa. Koontiajo tyhjensi Playwrightin oletustuloshakemistosta aiempien ajojen kuvat. Story 18:n varmennukset tallennettiin erillisiin alihakemistoihin. Fyysisen Android-laitteen kokeilu on avoin.

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää kaikki 23 tuotantokoosteen tiedostoa. SHA-256 `7147de85173ab7e7c37886f9063f60dc731b834aafea8031e453cdf70cc521dd`.

## 25.12.2026 · Syntymäpäiväkortin konfettisade

[Story 21](stories/21-syntymapaivakortin-konfettisade.md) poisti **Juhli uudestaan** -painikkeen. Konfettisade jatkuu kortin ollessa auki ja jää paikalleen vähennetyn liikkeen tilassa. Lahjan avaaminen uudestaan käynnistää syntymäpäiväkappaleen alusta. Kortin kuvitus mahtuu matalaan vaakanäkymään siten, että **Jatka leikkiä** näkyy kokonaan.

`npm.cmd run lint`, `npm.cmd test` (156 testiä) ja `npm.cmd run build` läpäisivät. Kuusi kohdennettua selaintestiä läpäisivät työpöydällä ja Androidin pystynäkymässä. Korttitesti mittasi konfetin putoamisen ja varmisti paikallaan pysyvän konfetin vähennetyn liikkeen tilassa. Lopullinen korttitesti läpäisi työpöydällä ja Androidin pysty- ja vaakanäkymässä. [Kuvakaappaukset](../test-results/story21-kortti-lopullinen/) · [Vaakanäkymä](../test-results/story21-kortti-vaaka-lopullinen/)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää kaikki 23 tuotantokoosteen tiedostoa. Fyysisen Android-laitteen kokeilu on avoin.

## 25.12.2026 · Lahjan ja keikan musiikki

[Story 20](stories/20-lahjan-ja-keikan-musiikki.md) liitti viisi toimitettua MP3-tiedostoa paikalliseen peliin. Lahja käynnistää syntymäpäiväkappaleen. Keikan satunnaisvalikoima jatkuu huoneesta toiseen. Mykistys ja välilehden piilottaminen keskeyttävät musiikin.

`npm.cmd run lint`, `npm.cmd test` (156 testiä) ja `npm.cmd run build` läpäisivät. Kohdennetussa Playwright-ajossa läpäisi kahdeksan työpöydän ja Android-emulaation testiä. Androidin vaakanäkymässä lahjan lähitoiminto ja musiikin elinkaari läpäisivät. Testit varmennettiin tuotantokoosteella, myös verkko katkaistuna. [Työpöytä ja pystynäkymä](../test-results/story20-musiikki-lopullinen/) · [Vaakanäkymä](../test-results/story20-musiikki-vaaka-lopullinen/)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) sisältää kaikki 23 tuotantokoosteen tiedostoa. Viisi MP3-tiedostoa täsmäävät tavutasolla toimitettuihin tiedostoihin.

Vaakatestin ensimmäisessä ajossa lavalla oleva Nova peitti aloitustekstin. Uusinnassa keikka käynnistettiin ennen vieraiden siirtämistä lavalle. Fyysisen Android-laitteen kuuntelu on avoin. GitHub Pages -julkaisu kuuluu [storyyn 22](stories/22-github-pages-julkaisu.md).

## 25.12.2026 · Vieraiden liike ja saapumispaikat

Vieraat jatkavat rauhallista kävelyä valinnan, avoimen keittiöohjeen ja selaimen vähennetyn liikkeen tilan aikana. Kohdemerkit seuraavat vieraita. Puhelu etsii vapaata paikkaa ensin tuloreunalta ja sitten koko lattialta. Täydessä huoneessa käytetään väljintä löydettyä paikkaa. [Story 17](stories/17-ellan-liikkuminen-ja-vierailut.md)

`npm.cmd run lint`, `npm.cmd test` (156 testiä) ja `npm.cmd run build` läpäisivät. Laajemmassa kohdennetussa Playwright-ajossa läpäisi 19 testiä. Liikkeen mittaustavan ja offline-testin valinnan korjausten jälkeen epäonnistuneet tapaukset läpäisivät uusinnassa. Liike ja seitsemän peräkkäistä puhelukutsua varmennettiin työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa yhteensä kuudessa kohdennetussa testissä. Liike mitattiin ruudulla selaimen omalla kellolla. Androidin tuotantoversion offline-uusinta läpäisi. Fyysisen Android-laitteen kokeilu on avoin. [Työpöytä ja pystynäkymä](../test-results/story17-vieraat-tarkistus/) · [Vaakanäkymä](../test-results/story17-vieraat-vaaka-tarkistus/)

[Paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip) kaikki 18 tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `b305ef88f13f4362346643853708761d8544205d9315f6362cb23725e80e4b9d`.

## 25.12.2026 · Vieraiden rauhallinen kävely

Vieras saa saapuessaan paikallaan pysyvän tai edestakaisin kävelevän tavan huoneen vierasjakauman perusteella. Kävelijä ylittää etualan noin 30 sekunnissa. Istujat, nukkujat ja lavalle sijoitetut pysyvät paikoillaan. Liike on äänetön ja pysähtyy myös hahmoa valittaessa, vedettäessä tai vähennetyn liikkeen tilassa. Selaimesta poistuva näkymä suojaa toisessa näkymässä vaihdetun pelitallenteen ja varmuuskopion. [Story 17](stories/17-ellan-liikkuminen-ja-vierailut.md)

`npm.cmd run lint`, `npm.cmd test` (155 testiä) ja `npm.cmd run build` läpäisivät. Laajassa selainajossa läpäisi 39 testiä ja kaksi ohitettiin selainprofiilin perusteella. Ajon 19 epäonnistunutta tapausta läpäisivät kohdennetuissa uusinta-ajoissa tallennus- ja testikorjausten jälkeen. Kaksi Androidin vaakanäkymän testiä läpäisi. Ruudulta tarkistettiin lähtö- ja kävelysijainti työpöydällä sekä Androidin pysty- ja vaakasuunnassa. Fyysisen Android-laitteen kokeilu on avoin. [Työpöytä ja pystynäkymä](../test-results/story17-kavely-lopullinen/) · [Vaakanäkymä](../test-results/story17-kavely-vaaka/)

[Paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip) kaikki 18 tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `88285517694fccb6be0274df6aedc23b48d3561f7340954059a650ca8bb3eaab`.

## 25.12.2026 · Äänien ja kahvilan alkutilan korjaus

Uuden pelin vitriinissä on koko seitsemän tavaran valikoima. Kahvilan lattian vasemmassa laidassa on erillinen tyhjä ruokakuppi. Onnistuneeseen toimintaan ilman omaa ääntä lisättiin kilahdus. Ellan pelkkä siirtyminen säilyi hiljaisena. Uusi naukaisu kestää 2,04 s, uniääni 2,65 s ja ruokailuääni 1,52 s. [Story 19](stories/19-huonetoiminnot-ja-aanipalaute.md)

`npm.cmd run lint`, `npm.cmd test` (154 testiä) ja `npm.cmd run build` läpäisivät. Kohdennetuissa Playwright-ajoissa läpäisi 14 työpöytä- ja pystynäkymän testiä sekä kaksi Androidin vaakanäkymän testiä. Selain purki yhdeksän paikallista tehostetta offline-tilassa. Käyttöliittymätesti varmisti kilahduksen toiston, Ellan äänettömän siirron ja lattialla olevan ruokakupin täytön. Kuuntelu ja fyysinen Android-laite ovat avoimia. [Työpöytä ja pystynäkymä](../test-results/story19-aanet-lopullinen/) · [Vaakanäkymä](../test-results/story19-aanet-vaaka/)

[Paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip) kaikki 18 tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `f3ed419d92c24c17b25b771dbdbf915ec821c6d094cc9d456233870d8027190e`.

## 25.12.2026 · Huonetoiminnot ja äänipalaute

Kahvilan ovi ohjaa aukioloa, vitriini ja keittiön hylly täydentävät valikoimaa ja baaritiskiltä saa vettä. Lava käynnistää keikan ja avaa keikkaohjaimet pelialueelle. Uusi peli alkaa ruokakupilla vitriinissä. Hahmo hyvästelee Ellan ennen lähtöä, ja automaattisen vierailukierron väli on viisi minuuttia. Toimintokohtaiset paikalliset äänet korvaavat yleisen piippauksen. [Story 19](stories/19-huonetoiminnot-ja-aanipalaute.md)


Lint, 152 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Kohdennetussa työpöytä- ja Android-ajossa läpäisi 23 testiä ja yksi ohitettiin selainprofiilin perusteella. Tarjoilu- ja musiikkitestien kohdennettu uusinta läpäisi kaksi testiä. Androidin vaakanäkymässä kahvilan, keikan ja ruudulle mahtumisen testit läpäisivät. Juomalaitteen ainespaikan viimeinen korjaus varmennettiin erillisellä keittiön kolmen reseptin testillä, joka läpäisi.

Selain purki kaikki kahdeksan paikallista tehostetta offline-tilassa. WC-äänen toisto ja mykistys tarkistettiin työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa. Äänisisällön kuuntelu ja fyysinen Android-laite ovat avoimia. [Kuvakaappaukset](../test-results/story19-nakyma/) · [Viimeinen keittiön vaakatesti](../test-results/story19-keittion-vaaka/)

[Paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip) kaikki 17 tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `6a18060377e111f5fba113e845345756f7cd990d2741082803433bf73bb057aa`.

## 23.12.2026 · Ellan puhelin, liikkuminen ja vierailut

**Puhelin** on kellon vieressä kaikissa huoneissa. Ystävät ja kissat kutsutaan nimellä ja kuvalla. Kodin seinäpuhelin ja vanhat vierailuovet poistuvat myös tallenteista. Huoneen reunanuolilla voi kulkea naapurihuoneeseen tai lähettää vieraan sinne kannettavineen. Ella liikkuu lisäksi vetämällä ja valitsemalla kohteen. Huoneiden leikit avautuvat myös suoraan kohteesta. Vaatekaappi ja vaaterekki toimivat puhelimesta riippumatta. [Story 17](stories/17-ellan-liikkuminen-ja-vierailut.md) · [Yhteiset säännöt](room-rules/README.md)

Lint, 149 tila- ja sääntötestiä sekä tuotantokooste läpäisivät. Työpöydän ja Android-emulaation selainajoissa tarkistettiin puhelin, vierailut, WC, vaatteet ja offline-uudelleenlataus. Ohjatulla selaimen kellolla tarkistettiin, että vierailukierto odottaa puhelimen sulkemista ja ohittaa taustalla vietetyn ajan. Fyysisen Android-laitteen kokeilu on avoin. [Puhelin työpöydällä](../test-results/story17-toimitus/game.e2e.ts-Story-17-·-Ell-6ab80-imivat-myös-offline-tilassa-työpöytä/puhelin-offline.png) · [Android pystyssä](../test-results/story17-toimitus/game.e2e.ts-Story-17-·-Ell-6ab80-imivat-myös-offline-tilassa-android-emulaatio/puhelin-offline.png) · [Android vaakana](../test-results/story17-toimitus-vaaka/game.e2e.ts-Story-17-·-Ell-6ab80-imivat-myös-offline-tilassa-android-emulaatio/puhelin-offline.png)

[Paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip) kaikki yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `8dec3fbbb5ce9794c700f5ebb9da18d817969a4ca12c75e39d2ac252fe444e52`.

Lopullinen selaintestien koontiajo `npm.cmd run test:e2e -- --workers=2 --output=test-results/story17-lopullinen` läpäisi 54 testiä. Kaksi testiä ohitettiin selainprofiilin perusteella. Vaakanäkymän kohdennettu ajo käyttää asetusta `$env:KITTY_ANDROID_LANDSCAPE='1'` ja komentoa `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Story 17|vaakasuunta' --output=test-results/story17-lopullinen-vaaka`.

## 22.12.2026 · Agentti- ja testausohjeiden päivitys

Agenttiohjeet kuvaavat käytössä olevan HTML/SVG-toteutuksen ja ohjaavat merkitsemään pelipalautteen korvaamat storykohdat. Näin merkittiin storyjen 12, 13 ja 15 muuttuneet kohdat. Windows-testiajon vianhaku ja Androidin vaaka-ajon komento löytyvät [testausohjeesta](install.md#paikalliset-tarkistukset).

Rajatussa ajossa `npm.cmd run check` pysähtyi Noden testiajurin virheeseen `spawn EPERM`. Tilatestien suora ajo läpäisi kaikki 155 testiä. Hyväksytyllä paikallisajolla koko koontitarkistus läpäisi, mukaan lukien 155 tila- ja sääntötestiä sekä 48 selaintestiä. Kaksi selaintestiä ohitettiin selainprofiilin perusteella.

Keikkasalin ohjainten ja offline-uudelleenlatauksen testi läpäisi Android-emulaatiossa sekä uudella `KITTY_ANDROID_LANDSCAPE=1`-asetuksella että aiemmalla `KITTY_CAFE_LANDSCAPE=1`-asetuksella. Molemmat kuvakaappaukset olivat 851 × 393 pikseliä. Fyysisen Android-laitteen kokeilu on avoin. [Uuden asetuksen kuvakaappaus](../test-results/harness-vaaka-uusi/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png) · [Aiemman asetuksen kuvakaappaus](../test-results/harness-vaaka-vanha/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png)

## 22.12.2026 · Lahja, saippuakupla ja hiirileikki

Lahja löytyy kodin oikeasta laidasta myös vanhasta tallenteesta. Ellan lähimerkki avaa juhlan etualalta. Käsiä pestessä kodin ja keittiön altaalta kohoaa pieni saippuakupla. Leikkihiiri kiertää kissan ja jää tämän viereen, ja uusi paikka tallentuu. Vähennetyn liikkeen tilassa näkyy kupla paikallaan ja hiiri siirtyy suoraan kissan viereen. [Story 16](stories/16-kodin-pelipalautteen-muutokset.md#lahja-saippuakupla-ja-leluhiiri) · [Kodin säännöt](room-rules/home.md)

`npm.cmd run lint`, `npm.cmd test` (155 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakanäkymässä läpäisivät sekä kodin että keittiön kohdennetut testit. Toista asettamalla `$env:KITTY_CAFE_LANDSCAPE='1'` ja ajamalla `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Kodin viimeistely|Keittiön testipalaute' --output=test-results/story-16-viimeistely-vaaka`. Fyysisen Android-laitteen kokeilu on avoin. [Lahjan korostus Androidin vaakanäkymässä](../test-results/story-16-viimeistely-vaaka/game.e2e.ts-Kodin-viimeist-37add-kki-kupla-ja-kiertävä-hiiri-android-emulaatio/lahja-oikeassa-laidassa.png)

Koontiajossa läpäisi 47 selaintestiä ja kaksi ohitettiin selainprofiilin mukaan. Kodin pystynäkymän yhdessä testissä Lunan ja Novan pudotusmerkit peittivät toisensa. Kodin merkit siirtyvät nyt tarvittaessa erilleen kuten kahvilassa ja keittiössä. Korjauksen jälkeen 11 kohdennettua testiä läpäisi työpöydällä ja Androidin pystynäkymässä. Androidin kävelytesti läpäisi erillisessä yhden selaimen uusinnassa.

`node scripts/package.mjs` loi [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `9a8e4d0bdfa44dfb3101df19398e01ae55c176d971ba696a19b52bbf4f5711b9`.

## 22.12.2026 · Kodin pelipalautteen muutokset

Kodin leikit löytyvät kuvista ja korostuksista ilman näkyviä toimintotekstejä. Puhelin valitsee vapaan ystävän ja näyttää hetkeksi kasvot ja puhekuplan. Vieraan tai kissan voi viedä kodin ovesta kahvilaan ja kissan voi laittaa myös Ellan sänkyyn. Kodin vaatteet puetaan suoraan vaatekaapista. Pesun jälkeen harja jää Ellalle ja tahnatuubi palaa altaalle. Risti-nolla korvaa dominot. Vanhasta tallenteesta poistetaan kodin vanhat leikkikohteet ja oletuspaikoilla olevat ylimääräiset kissat siirretään muihin huoneisiin. [Story 16](stories/16-kodin-pelipalautteen-muutokset.md) · [Kodin säännöt](room-rules/home.md)

`npm.cmd run lint`, `npm.cmd test` (153 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakanäkymässä läpäisivät kaikki kolme kotitestiä, mukaan lukien puhelu, kissojen sijoittaminen, renkaiden lähimerkki, suora asunvaihto ja risti-nollan offline-uudelleenlataus. Toista asettamalla `$env:KITTY_CAFE_LANDSCAPE='1'` ja ajamalla `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Kodin pelipalaute' --output=test-results/story-16-vaaka`. Fyysisen Android-laitteen kokeilu on avoin.

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-16-koonti` tuotti 46 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. [Koti työpöydällä](../test-results/story-16-koonti/game.e2e.ts-Kodin-pelipala-6b684-ttävät-leikit-ovi-ja-puhelu-työpöytä/kodin-kohteet.png) · [Koti Androidin pystynäkymässä](../test-results/story-16-koonti/game.e2e.ts-Kodin-pelipala-6b684-ttävät-leikit-ovi-ja-puhelu-android-emulaatio/kodin-kohteet.png) · [Koti Androidin vaakanäkymässä](../test-results/story-16-vaaka/game.e2e.ts-Kodin-pelipala-6b684-ttävät-leikit-ovi-ja-puhelu-android-emulaatio/kodin-kohteet.png)

`node scripts/package.mjs` loi [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `087fc4ce4c13b1406e23212bd3e948199b7fd718eee86f4989d0cf1c9bc1a5af`.

## 22.12.2026 · Kodin vapaa leikki

Ellan kodissa voi nukkua ja herätä samana päivänä, lukea kolmisivuista kissakuvakirjaa, soittaa Aavalle ja hyvästellä hänet kotiovella, seistä käsillään, keinua renkaissa ja rakentaa 12 palan dominoratoja. Kirjan sivu, Aavan sijainti ja dominoradat palautuvat tallenteesta. Vanhoihin tallenteisiin lisätään kodin kiinteät leikkikohteet. [Story 15](stories/15-kodin-vapaa-leikki.md) · [Kodin säännöt](room-rules/home.md)

`npm.cmd run lint`, `npm.cmd test` (150 testiä) ja `npm.cmd run build` läpäisivät. Viimeistellyn vaakanäkymän molemmat kotitestit sekä ruudulle mahtumisen testi läpäisivät. Vaakatestit kattavat kosketuksen, keinumisen, dominovedon, offline-latauksen ja vähennetyn liikkeen. Toista asettamalla `$env:KITTY_CAFE_LANDSCAPE='1'` ja ajamalla `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Kodin vapaa leikki|Androidin vaakasuunta' --output=test-results/story-15-vaaka`. Fyysisen Android-laitteen kokeilu on avoin.

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-15-koonti` tuotti 44 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. [Koti työpöydällä](../test-results/story-15-koonti/game.e2e.ts-Kodin-vapaa-leikki-·-uni-kirja-kyläily-ja-temput-työpöytä/kodin-toiminnot.png) · [Koti Androidin pystynäkymässä](../test-results/story-15-koonti/game.e2e.ts-Kodin-vapaa-leikki-·-uni-kirja-kyläily-ja-temput-android-emulaatio/kodin-toiminnot.png)

[Koti Androidin vaakanäkymässä](../test-results/story-15-vaaka/game.e2e.ts-Kodin-vapaa-leikki-·-uni-kirja-kyläily-ja-temput-android-emulaatio/kodin-toiminnot.png) · [Dominomatto Androidin vaakanäkymässä](../test-results/story-15-vaaka/game.e2e.ts-Kodin-vapaa-le-635cf--säilyy-offline-latauksessa-android-emulaatio/dominomatto.png)

`node scripts/package.mjs` loi [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `6cfb82ea0518b5032e541f317b8c27e82367a624716dfcb3c3d39aba09c4ea54`.

## 21.12.2026 · Lavavalot, kohoavat lieskat ja kissan mikrofoni

Seinän katkaisin kierrättää sinisen, punaisen, keltaisen, vihreän ja valkean lavavalon. Vanhasta tallenteesta pinkki palautuu valkeana. Tuli-efektissä pehmeäreunaiset puna-keltaiset lieskat kohoavat lavan etureunassa. Kissa saa mikrofonin tassuihinsa, laulaa ja kantaa sitä mukanaan. Laulu toistuu kissaa napauttamalla. [Story 14](stories/14-keikkasalin-vapaa-leikki.md) · [Huonesäännöt](room-rules/stage.md)

`npm.cmd run lint`, `npm.cmd test` (140 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakatesti läpäisi vähennetyn liikkeen tilassa. Se mittasi liekin kohoamisen, tarkisti viisi valaistusta ja kokeili kissan laulua ennen offline-uudelleenlatausta ja sen jälkeen. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keikan ohjaimet' --output=test-results/story-14-valot-vaaka`. [Ruutukaappaus Androidin vaakanäkymässä](../test-results/story-14-valot-vaaka/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png)

`npm.cmd run test:e2e -- --workers=2 --grep 'Keikan ohjaimet|Keikka ja kuultavan|Keikkasalin ovi|Tuotantoversio ja äänet' --output=test-results/story-14-valot` tuotti kahdeksan läpäisyä. [Keikka työpöydällä](../test-results/story-14-valot/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-työpöytä/keikka-kaynnissa.png) · [Androidin pystynäkymä](../test-results/story-14-valot/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png)

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `6dea9975952264eacdc3194c082e11226b3f02c51a2b72c6f459137b4d88fb51`. Fyysisen Android-laitteen kokeilu on avoin.

## 21.12.2026 · Keikkasalin vaaterekki ja liike

Nova löytyy **Tuo hahmo tänne** -valikosta. Poistumisovesta voi lähettää vieraan tai kissan kotiin. Vaaterekin oma näkymä näyttää Ellan yllä olevat vaatteet ja asusteet sekä niiden **Palauta**-toiminnot. Uutena ovat punainen sydänasu, sininen tähtiasu, valkea K-Pop-asu, pitsinen Felicia-maski ja Felicia-aurinkolasit. [Story 14](stories/14-keikkasalin-vapaa-leikki.md) · [Huonesäännöt](room-rules/stage.md)

Tanssin sivuliike, pomppujen korkeus, konfetin putoaminen ja savun suunnanvaihto tarkistetaan selaimessa mittaamalla näkymän koordinaatteja. Valitut tehosteet liikkuvat myös vähennetyn liikkeen tilassa.

`npm.cmd run lint`, `npm.cmd test` (137 testiä) ja `npm.cmd run build` läpäisivät. Selainkoonnissa `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-14-vaaterekki` läpäisi 39 testiä ja ohitti kaksi selainprofiilin mukaan. Kahvilan pöytätaso- ja mattotesti osui Android-emulaatiossa 45 sekunnin aikarajaan ja läpäisi yhden työntekijän uusinnassa.

Lopullisella koosteella läpäisi kuusi kohdennettua testiä komennolla `npm.cmd run test:e2e -- --workers=1 --grep 'Keikan ohjaimet|Keikkasalin ovi|Vapaa leikki kahvilassa · pöytätaso' --output=test-results/story-14-vaaterekki-lopullinen`. Lisäksi kaksi Androidin vaakatestiä läpäisi asetuksella `$env:KITTY_CAFE_LANDSCAPE='1'` ja komennolla `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keikan ohjaimet|Keikkasalin ovi' --output=test-results/story-14-vaaterekki-vaaka-lopullinen`. [Vaaterekki työpöydällä](../test-results/story-14-vaaterekki-lopullinen/game.e2e.ts-Keikkasalin-ov-f23a4--toimivat-suoraan-huoneesta-työpöytä/vaaterekki.png) · [Androidin pystynäkymä](../test-results/story-14-vaaterekki-lopullinen/game.e2e.ts-Keikkasalin-ov-f23a4--toimivat-suoraan-huoneesta-android-emulaatio/vaaterekki.png)

Vaakanäkymässä nimilappuja ja korkeimman pompun kohdalla osa hahmosta voi leikkautua pelialueen reunaan. [Keikka vaakanäkymässä](../test-results/story-14-vaaterekki-vaaka-lopullinen/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png) · [Vaaterekki vaakanäkymässä](../test-results/story-14-vaaterekki-vaaka-lopullinen/game.e2e.ts-Keikkasalin-ov-f23a4--toimivat-suoraan-huoneesta-android-emulaatio/vaaterekki.png)

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `7bcbca0e3f784a8e35635c46f44460ba598d4c3cca1a3cdcf2d146c1181b2a6f`. Fyysisen Android-laitteen kokeilu on avoin.

## 20.12.2026 · Keikkasalin tehosteet, poistumisovi ja hatut

Keikkasalissa keikan ohjaimet, näyttämötehosteet, vaaterekki ja vieraan poistuminen löytyvät sivupaneelista. Seinän katkaisin vaihtaa lavavalot. Keikalla voi tanssia, pomppia, käynnistää koko pelialueen konfettisateen, leijuttaa savua tai sytyttää näyttämön etuosan lieskat hetkeksi. Vieras pääsee kotiin myös ovesta. Ellalla on kaksi vaihdettavaa hattua, jotka näkyvät päässä ja kulkevat mukana. [Story 14](stories/14-keikkasalin-vapaa-leikki.md) · [Säännöt](room-rules/stage.md)

`npm.cmd run lint`, `npm.cmd test` (135 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-14-tehosteet` tuotti 40 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Kaksi kohdennettua Androidin vaakanäkymän testiä läpäisi. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keikan ohjaimet|Keikkasalin ovi' --output=test-results/story-14-tehosteet-vaaka`. Ajossa tarkistettiin keikan efektit vähennetyllä liikkeellä, poistumisovi, hattu ja offline-uudelleenlataus.

Keikka tarkistettiin kuvista [työpöydällä](../test-results/story-14-tehosteet/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-työpöytä/keikka-kaynnissa.png) sekä Androidin [pysty-](../test-results/story-14-tehosteet/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png) ja [vaakanäkymässä](../test-results/story-14-tehosteet-vaaka/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png). Kapeassa pystynäkymässä toimintopaneeli asettuu huoneen alle. Vaakanäkymässä osa lattialla olevien hahmojen nimilapuista jää pelialueen reunan taakse.

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `6113d330462b35d6db9f1c8e4c1106bfd9e5fca4ab9870a91fff55d998db5881`.

Fyysisen Android-laitteen kokeilu on avoin.

## 20.12.2026 · Keikan ohjaimet

Keikkasalissa pääpainike ohjaa Ellan lavalle, aloittaa keikan ja lopettaa sen. Valon voi valita ennen keikkaa. Konfettipainike tulee näkyviin keikan aikana. Palaute näkyy ohjainten yläpuolella. Ystävät ja kissat voi edelleen viedä lavalle vetämällä tai ✓-merkistä. [Story 14](stories/14-keikkasalin-vapaa-leikki.md) · [Keikkasalin säännöt](room-rules/stage.md)

`npm.cmd run lint`, `npm.cmd test` (126 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-14-varmennus` tuotti 38 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Erillinen vaakakoon testi tarkisti kosketusohjaimet, vähennetyn liikkeen ja tuotantoversion offline-uudelleenlatauksen. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keikan ohjaimet' --output=test-results/story-14-vaaka`.

Keikka tarkistettiin kuvista [työpöydällä](../test-results/story-14-varmennus/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-työpöytä/keikka-kaynnissa.png), [Androidin pystynäkymässä](../test-results/story-14-varmennus/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png) ja [Androidin vaakanäkymässä](../test-results/story-14-vaaka/game.e2e.ts-Keikan-ohjaime-5c711--ja-offline-uudelleenlataus-android-emulaatio/keikka-kaynnissa.png). Vaakanäkymässä ohjaimet ja palaute ovat näkyvissä, ja osa lattialla olevien hahmojen nimilapuista jää pelialueen reunan taakse.

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `a401da11e4566338377aefa4e141aa7ac970732bb2aefb23bc8f6e4e998448b9`.

Fyysisen Android-laitteen kokeilu on avoin.

## 20.12.2026 · Keittiön kaappitaso ja paperimytty

Moppi ja siivousliina ovat uuden pelin alussa altaan yläpuolisella kaappitasolla ja palaavat sinne keittiössä siivoamisen jälkeen. Vanhoissa tallenteissa jääkaappiin jääneet tai alkuperäisillä lattiapaikoilla olevat välineet siirtyvät kaappitasolle. Paperiroskalla on oma myttykuva. Jos paperimytty on heitetty roskiin, **Pese kädet** tuo sen takaisin lattialle. [Keittiön säännöt](room-rules/kitchen.md)

`npm.cmd run lint`, `npm.cmd test` (124 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakanäkymän kolmessa testissä tarkistettiin muun muassa välineiden poimiminen kaappitasolta, takaisinpaluu ja paperimytyn palautuminen. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keittiön testipalaute|Keittiön vapaa leikki' --output=test-results/story-13-kaappitaso-vaaka`.

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-13-kaappitaso` tuotti 36 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Kaappitaso ja paperimytty tarkistettiin kuvista [työpöydällä](../test-results/story-13-kaappitaso-kuvat/tyopoyta.png), [Androidin pystynäkymässä](../test-results/story-13-kaappitaso-kuvat/android-pysty.png) ja [Androidin vaakanäkymässä](../test-results/story-13-kaappitaso-kuvat/android-vaaka.png).

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `de8ebe8ac1309a5fcf60a5bd3bf32300ca1205236ad453ef09aaaa5f2e7836d2`.

Fyysisen Android-laitteen kokeilu on avoin.

## 20.12.2026 · Keittiön testipalautteen muutokset

Valmistuksen voi käynnistää valmiista laitteesta, toimintotekstistä tai sivuvalikon painikkeesta. Pesualtaalla on **Pese kädet**. Moppi kuivaa vesilätäkön ja siivousliina pyyhkii keksimurut. Vanhaan tallenteeseen jääkaappiin jääneet siivousvälineet palaavat lattialle. Tähtikeksit voi tarjota kissalle samalta lautaselta. [Keittiön säännöt](room-rules/kitchen.md)

`npm.cmd run lint`, `npm.cmd test` (123 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakanäkymässä läpäisi neljä testiä. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keittiön vapaa leikki|Keittiön testipalaute|Androidin vaakasuunta' --output=test-results/story-13-palaute-vaaka`. Ajossa tarkistettiin erityisesti laitteen teksti ja pesualtaan painike pienessä näkymässä.

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-13-palaute-koonti` tuotti 36 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Visuaalisessa tarkistuksessa lasi peitti osan **Pese kädet** -tekstistä, joten teksti siirrettiin altaan yläpuolelle.

Lopullisella sijoittelulla valmistuksen ja käsienpesun kohdennetut testit läpäisivät työpöydällä sekä Androidin pysty- ja vaakasuunnassa, yhteensä kuusi läpäisyä. Käsienpesu testattiin myös lasin täyttämisen jälkeen. [Työpöytä](../test-results/story-13-palaute-kuvat/tyopoyta-tee-kaakao-laitteesta.png) · [Android pysty](../test-results/story-13-palaute-kuvat/android-pysty-tee-kaakao-laitteesta.png) · [Android vaaka](../test-results/story-13-palaute-kuvat/android-vaaka-tee-kaakao-laitteesta.png)

`node scripts/package.mjs` loi päivitetyn [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `e0110d2b6338d7ee1e9a1b56a7147ef4fc05537f591b3509ed955267fcdce1ed`.

Fyysisen Android-laitteen ensikokeilu on avoin.

## 19.12.2026 · Ohjattu kokkailu ja vapaa leikki keittiössä

[Story 13](stories/13-keittion-vapaa-leikki.md) tuo keittiöön kolme ohjattua reseptiä. Valittu laite näyttää ainekset, sopivan astian ja valmistuspainikkeen. Valmis annos säilyy omassa astiassaan myös kahvilaan siirrettäessä. Keittiössä on neljän paikan työtaso, avohylly, avattava jääkaappi, veden kaataminen ja Lumin leluhiiri. Vanhojen tallenteiden virheelliset laiteainekset siirtyvät näkyvälle lattialle. [Keittiön säännöt](room-rules/kitchen.md)

`npm.cmd run lint`, `npm.cmd test` (115 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-13-koonti` tuotti 34 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Androidin vaakanäkymän kolmessa testissä tarkistettiin reseptit, annoksen huonesiirto, jääkaappi, lattia ja tuotantoversion offline-uudelleenlataus vähennetyllä liikkeellä. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keittiön vapaa leikki|Androidin vaakasuunta' --output=test-results/story-13-vaaka`.

Kuvista tarkistettiin reseptiohje ja annos työtasolla [työpöydällä](../test-results/story-13-kuvat/tyopoyta-smoothien-ohje.png), [Androidin pystynäkymässä](../test-results/story-13-kuvat/android-pysty-smoothien-ohje.png) ja [Androidin vaakanäkymässä](../test-results/story-13-kuvat/android-vaaka-smoothien-ohje.png).

`node scripts/package.mjs` loi [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `58f289d52fb2807b04c10036b682565064be9aaff7e3fdecd6f1920913af7848`.

Fyysisen Android-laitteen kosketuksen tuntuma ja ensikertalaisen ohjeeton kokeilu ovat avoinna.

## 19.12.2026 · Astioiden täytön kohdistus

Ongelma toistui hiirellä ja kosketuksella ennen korjausta. Astian reunan lähelle osunut veto saatettiin tulkita pudotukseksi vitriiniin. Pöydän kohdalla näkyvä sijoitusmerkki saattoi peittää astian kosketusalueen.

Korjaus tunnistaa täytettävän astian myös kosketusalueen reunalta ja siirtää muiden toimintojen merkit pois alueelta. Kannun ja mukin tai ruokapussin ja ruokakupin voi yhdistää kummassa järjestyksessä tahansa. Astia täyttyy paikallaan samassa huoneessa, myös kalusteella ja sylissä. Täysi tai likainen astia antaa palautteen ja säilyttää tilansa.

`npm.cmd run lint`, `npm.cmd test` (106 testiä) ja `npm.cmd run build` läpäisivät. Kuusi Androidin vaakanäkymän testiä läpäisivät. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Astioiden täyttö|Vapaa leikki kahvilassa|Androidin vaakasuunta' --output=test-results/story-12-astiat-vaaka`. Täyttötestit kattavat vitriinin hyllyn, pöydän, lattian, sylissä olevan astian, kantajan liikkumisen ja keittiön. Fyysisen Android-laitteen kokeilu on avoin.

[Kuvat täytöstä pöydällä työpöydällä sekä Androidin pysty- ja vaakanäkymässä](../test-results/story-12-astiat-kuvat/taytto-poydalla.png)

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-12-astiat-koonti` tuotti 30 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Tuotantoversion offline-uudelleenlataus läpäisi työpöydällä ja Android-emulaatiossa.

`node scripts/package.mjs` loi päivitetyn [ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `eb5744d1fae03ace5ad44efaf0685729c474f22c63f1e4913a145d372b8cb229`.

## 19.12.2026 · Kissakahvilan testipalautteen korjaukset

Kävijä ottaa kaikki vitriinin tuotteet näkyviltä hyllyiltä. **Täydennä vitriini** tuo astiat leikkiin. Kahvi kaadetaan mukiin kannusta, kakkupala ja muffinssi sopivat lautaselle, ja kissanruokapussi erottuu ruokakupista. Uusi kahvila alkaa Mangolla ja Nokilla. Luna ja esiliina ovat Ellan kotona.

Suuri palauteteksti näkyy kissakahvilan otsikon yhteydessä. Myös kissa voi käydä WC:ssä. Vanhojen tallenteiden piilotetut vitriiniesineet siirtyvät näkyville hyllyille ja valmiit kahvit täysiksi mukeiksi.

`npm.cmd run lint`, `npm.cmd test` (100 testiä) ja `npm.cmd run build` läpäisivät. Androidin vaakanäkymässä läpäisi neljä testiä. Aseta `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Vapaa leikki kahvilassa|Androidin vaakasuunta' --output=test-results/story-12-palaute-vaaka`. Fyysisen Android-laitteen kokeilu on avoin.

Korjausten kuvat [työpöydällä](../test-results/story-12-palaute-kuvat/tyopoyta.png), [Androidin pystynäkymässä](../test-results/story-12-palaute-kuvat/android-pysty.png) ja [Androidin vaakanäkymässä](../test-results/story-12-palaute-kuvat/android-vaaka.png).

`npm.cmd run test:e2e -- --workers=2 --output=test-results/story-12-palaute-koonti` tuotti 26 läpäisyä ja kaksi selainprofiilin mukaista ohitusta. Tuotantoversion offline-uudelleenlataus läpäisi työpöydällä ja Android-emulaatiossa.

`node scripts/package.mjs` loi päivitetyn [ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `f0e469ec2b0e700faaa9e0acfc2252089205b9298a144ca8247b1670e1c75fcd`.

## 19.12.2026 · Kissakahvilan vapaa leikki

[Story 12](stories/12-kissakahvilan-vapaa-leikki.md) tuo kissakahvilaan näkyvään lattiaan ja kalusteisiin perustuvan sijoittelun hiirellä, kosketuksella ja napauttamalla. Neljä pöytäpaikkaa ja kolme kiipeilypuun paikkaa säilyvät tallenteessa. Kakku kulkee lautasella, kannu täyttää mukin ja kissanruoka täyttää ruokakupin. Annoksen jälkeen astian voi pestä. Vitriinin tarjoilupaikoilla ja omilla säilytyspaikoilla voi leikkiä rinnakkain. Ella ja vieraat voivat käydä WC:ssä, ja vieraan voi ohjata kotiin mukana kannettavan tavaran kanssa.

Vanhat tallenteet säilyttävät tutut annokset ja kalustesidokset. Seinälle jääneet irralliset esineet ja hahmot siirtyvät lattialle. [Kahvilan säännöt ja testitapaukset](room-rules/cafe.md)

Lint, 98 tila-, sääntö- ja materiaalitestiä sekä TypeScriptin tarkistus ja tuotantokooste läpäisivät. Ajokomennot olivat `npm.cmd run lint`, `npm.cmd test` ja `npm.cmd run build`.

Koko pelin selainajossa läpäisi 26 testiä ja kaksi ohitettiin selainprofiilin mukaan. Ajokomento oli `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-12-koonti`. Ensimmäisissä ajoissa korjattiin vierekkäisten ✓-merkkien osumat, vaakanäkymän liian pitkä palaute ja läpinäkyvän painikealueen osuma vedon alussa.

Androidin vaakanäkymässä 851 × 393 läpäisi neljä testiä. Aseta PowerShellissä `$env:KITTY_CAFE_LANDSCAPE='1'` ja aja `npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Vapaa leikki kahvilassa|Androidin vaakasuunta' --output=test-results/story-12-vaaka`. Testeissä käytettiin tuotantoversion offline-uudelleenlatausta sekä vähennettyä liikettä.

Kuvakoosteet löytyvät [työpöydältä](../test-results/story-12-visuaalinen/tyopoyta.png), [Androidin pystynäkymästä](../test-results/story-12-visuaalinen/android-pysty.png) ja [Androidin vaakanäkymästä](../test-results/story-12-visuaalinen/android-vaaka.png). Varsinaisen Android-laitteen kosketuksen tuntuma ja toimintojen löydettävyys ilman ohjetta ovat avoinna. Kohdelaitetta ja Androidin USB-työkalua ei ollut käytettävissä.

`node scripts/package.mjs` loi [paikallisen ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `b2f005e78fb38f41b3bf166dd284f3df6cbe173dd3fd13feacf485ea5c700a83`.

## 18.12.2026 · Kahvilan sääntöehdotus

[Story 12](stories/12-kissakahvilan-vapaa-leikki.md) kuvaa sovitun lattia- ja pöytäsijoittelun sekä uudet tarjoilu-, vitriini-, vieras- ja kissatoiminnot. Jokaiselle toiminnolle kuvattiin lyhyt animaatio ja huoneessa näkyvä teksti. Toimintoketjut ja lisäideat ovat arvioitavana nykyisten sääntöjen ja lähdekoodin pohjalta. Pelikoodia ei muutettu eikä pelitestejä ajettu.

## 9.12.2026 · Pienemmät reittinuolet

Etualan reittiviivojen pituus puolitettiin. Nuolenpään leveys ja korkeus pienennettiin 70 prosenttiin aiemmasta. Kärjet pysyvät samoissa kohdissa. `npm.cmd run build` ja kolme kohdennettua Playwright-testiä läpäisivät. Yksi testi ohitettiin selainprofiilin mukaan. [Ruutukaappaukset työpöydältä ja Android-emulaatiosta](../test-results/story-11-pienet-nuolet/reittinuolet.png)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) vastaa tuotantokoostetta. SHA-256 `4661ed71ce0f713b46911df85f7b3eea5301c6769fe2dcc4bd0e6c7f9f0a7cd1`.

## 9.12.2026 · Lähitoiminnot näppäimistöllä

Nuolinäppäimillä ohjatessa Enter ja välilyönti käyttävät näkyvää ✓-lähitoimintoa ilman kohdemerkin erillistä kohdistamista. Sarkaimella kohdistetut painikkeet säilyttävät normaalin näppäinkäytön. Vitriinin lisäksi jääkaapilla, vaaterekillä ja vaatekaapilla on oma lähitoiminto. [Säilytyskalusteiden korostukset työpöydällä ja Android-emulaatiossa](../test-results/story-11-nappaimisto/sailytyskalusteet.png)

`npm.cmd run lint`, `npm.cmd test` (78 testiä) ja `npm.cmd run build` läpäisivät. Kymmenen kohdennettua Playwright-testiä läpäisi kahdessa selainprofiilissa. Testit kattoivat Enterin, välilyönnin, säilytyskalusteiden korostukset, nukkumisen, aiemmat sijoittelut ja offline-pelin.

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) vastaa tuotantokoostetta. SHA-256 `aeda25919b54c395c58b252d22406611fa50d1b87806eea96925a05f088ebd59`.

## 9.12.2026 · Etualan reittinuolet

Etualan lattiaan lisättiin reittiviivat naapurihuoneisiin. Kahvilassa nuoli osoittaa oikealle, Ellan kodissa vasemmalle ja keittiössä sekä keikkasalissa kumpaankin suuntaan. Nuolten paikat vastaavat kävelyreitin korkeutta.

`npm.cmd run lint`, `npm.cmd test` (78 testiä) ja `npm.cmd run build` läpäisivät. Kohdennettu Playwright-ajo tarkisti nuolten suunnat offline-tilassa, huonerajojen kävelyn ja Androidin vaakanäkymän. Viisi testiä läpäisi ja yksi ohitettiin selainprofiilin mukaan. [Ruutukaappaukset työpöydältä ja Android-emulaatiosta](../test-results/story-11-nuolet/reittinuolet.png)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) vastaa tuotantokoostetta. SHA-256 `a8d397d63c4cd40b9562367892f744a5141d0894f505f3738069136337dc0168`.

## 9.12.2026 · Tasonvaihto samasta kohdasta

Pelikokeilun jälkeen tasonvaihto muutettiin toimimaan suoraan Ellan kohdalta. Kahvilassa pöytä ja kotona sänky katkaisevat ylätason kävelyreitin. Keittiön ylätaso kattaa koko kävelyalueen. Keikkasalissa nousu ja ylätason kävely ovat mahdollisia lavan kohdalla. Etualalle voi palata samasta kohdasta. Käytettävissä oleva ylös- tai alaspainike korostuu.

`npm.cmd run lint`, `npm.cmd test` (78 testiä) ja `npm.cmd run build` läpäisivät. `npm.cmd run test:e2e -- --workers=2 --output=test-results/story-11-tasot` tuotti 17 läpäisyä ja kaksi profiilin mukaista ohitusta. Palvelutyöntekijän päivitystesti osui koontiajossa aikarajaan ja läpäisi yksin ajetun uusinnan. [Tasonvaihdon ruutukaappaukset työpöydältä ja Android-emulaatiosta](../test-results/story-11-tasot/ylatasot.png)

[Paikallinen ZIP](../release/ellas-kpop-kitty-world.zip) vastaa tuotantokoostetta. SHA-256 `6bad7f469f0a614d2f17ea2e2224f4ac26d80265dace2ed4a024ca59489d9a30`. [Päivitetty manuaalitestauspohja](stories/11-manuaalitestaus.md)

## 9.12.2026 · Ellan liikkuminen

[Story 11](stories/11-ellan-liikkuminen.md) toteutettiin. Ella kävelee näppäimistöllä tai kosketuspainikkeilla neljän huoneen läpi, vaihtaa tasoa lattian nuolen kohdalla ja voi käyttää lähitoimintoja ✓-merkistä. Esineiden sijoittelu säilyttää omat kohdevihjeensä. Kävelytaso palautuu tallenteesta ja sama tallennusavain lukee myös aiemmat tallenteet.

Lint, 77 tila-, sääntö- ja materiaalitestiä sekä TypeScriptin tarkistus ja tuotantokooste läpäisivät. Ajokomennot olivat `npm.cmd run lint`, `npm.cmd test` ja `npm.cmd run build`.

Selaintestien koonti `npm.cmd run test:e2e -- --workers=2` tuotti 15 läpäisyä ja kaksi profiilin mukaista ohitusta. Yhdessä työpöytätestissä apufunktion pitkä nuolipainallus vei Ellan kohdan ohi toiseen huoneeseen. Kohdistaminen vaihdettiin lyhyisiin painalluksiin ja viisi sitä käyttävää skenaariota uusittiin molemmissa selainprofiileissa. Kaikki 10 uusintatestiä läpäisivät. Kävelyn omassa päästä päähän -testissä käytettiin edelleen pitkiä näppäin- ja kosketuspainalluksia. Tuotantoversion offline-testissä käveltiin huoneesta toiseen ja käytettiin sänkyä verkon katkaisun jälkeen.

Neljän huoneen kuvat tarkastettiin [työpöydällä](../test-results/story-11-tyopoyta.png), [Androidin pystynäkymässä](../test-results/story-11-android-pysty.png) ja [Androidin vaakanäkymässä](../test-results/story-11-android-vaaka.png). Lyhyessä vaakanäkymässä joidenkin hahmojen nimilaput sekä lattian nuolen alareuna voivat osua pelialueen rajaan. Nuolipainikkeet ja palaute näkyvät pelialueen alla.

`node scripts/package.mjs` loi paikallisen [ZIP-paketin](../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. SHA-256 `98cda03602819fb4c2a4b38249a2da6de2078610b28fe6c5efe23ebe9c214507`.

Kosketuksen tuntuma ja reittien löydettävyys varsinaisella kohdelaitteella ovat avoinna. [Manuaalitestauspohja](stories/11-manuaalitestaus.md)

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
3. Jos testissä löytyy korjattavaa, toista se ensin paikallisesti ja varmista korjaus [storyn testausohjeen](install.md#paikalliset-tarkistukset) mukaan. Julkaise hyväksytty versio erillisessä [GitHub Pages -työvaiheessa](install.md#github-pages--julkaisu). Käytä laitekokeilussa samaa HTTPS-osoitetta tai localhost-porttia, jotta tallenne säilyy.
4. P1:n lisäteemat, laajemmat vaate- ja reseptivalikoimat, kissojen yksilölliset persoonallisuudet ja tallenteen vienti sekä P2-ideat odottavat mahdollista jatkotyötä.

Kohdelaitteen ja Androidin USB-työkalun saatavuutta ei voitu todentaa tässä työtilassa. Asennuksen paikallinen palvelin ja lahjan jako on kuvattu asennusohjeessa.
