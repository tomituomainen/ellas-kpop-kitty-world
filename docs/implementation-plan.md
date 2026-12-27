# Toteutussuunnitelma

P0 etenee siivuittain. Jokaisessa vaiheessa pelitila pysyy riippumattomana käyttöliittymästä.

1. Kahvilan ensimmäinen pelisilmukka, osoitinohjaus, tallennus ja kehitysympäristö.
2. Neljä huonetta, hahmot ja kissojen hoito, vuorokausi sekä huonesiirrot.
3. Kahvila ja keittiö, reseptit, tarjoilu ja astiat.
4. Konsertti, koti, siivous ja syntymäpäivä.
5. Palvelutyöntekijä, tuotantotestit ja laitteen asennusohje.

## GitHub Pages -jakelu

[Story 22 · GitHub Pages -julkaisu](stories/22-github-pages-julkaisu.md) määrittelee tuotantokoosteen verkkojakelun, julkaisuluvan ja Androidin offline-varmennuksen. Hyväksytyn version julkaisu tehdään erillisenä työvaiheena storyjen toteutuksen ja paikallisen varmennuksen jälkeen.

## Keittiön jatkotyö

[Story 13 · Ohjattu kokkailu ja vapaa leikki keittiössä](stories/13-keittion-vapaa-leikki.md) kattaa ohjatut reseptit, astiat ja tarjoilun sekä työtason, hyllyn, jääkaapin, veden ja kissaleikin. [Keittiön säännöt](room-rules/kitchen.md) kuvaavat käytössä olevat yhdistelmät.

## Keikkasalin jatkotyö

[Story 20 · Lahjan ja keikan musiikki](stories/20-lahjan-ja-keikan-musiikki.md) liittää toimitetut MP3-kappaleet lahjaan, keikkaan ja tuotantoversion offline-välimuistiin.

[Story 14 · Järjestä oma keikka](stories/14-keikkasalin-vapaa-leikki.md) kattaa sivupaneelin keikkaohjaimet, viisi lavavalon väriä, näyttämön tehosteet, laulavan kissan mikrofonin ja vaaterekin. [Story 17](stories/17-ellan-liikkuminen-ja-vierailut.md) yhdistää huoneiden kulkureitit ja vierailut sekä tuo Ellan puhelimen ylätunnisteeseen.

## Sijoittelun jatkotyö

1. [Yhteinen sijoitteluarviointi ja kohdevihjeet](stories/06-sijoittelun-pohja.md).
2. [Kissakahvila](stories/07-kissakahvilan-sijoittelu.md), [Keittiö](stories/08-keittion-sijoittelu.md), [Keikkasali](stories/09-keikkasalin-sijoittelu.md) ja [Ellan koti](stories/10-ellan-kodin-sijoittelu.md).
3. [Tarkat säännöt](room-rules/README.md) ja niiden automaattiset testit osana koontitarkistusta.

TypeScript määrittelee pelitilan, katalogin ja säännöt. Vite kokoaa staattisen sovelluksen. HTML-painikkeet ja SVG-piirroskerrokset jakavat saman koordinaatiston. Valinta poikkeaa Phaser-oletuksesta, koska peli tarvitsee kohdistettavia esineitä ja mukautuvan käyttöliittymän, mutta ei fysiikkaa eikä ruutusilmukkaa. Web Audio syntetisoi äänet paikallisesti. Palvelutyöntekijä esilataa saman julkaisuversion tiedostot. P1 ja P2 odottavat P0:n laitehyväksyntää.

## Liikkumisen jatkotyö

[Story 25 · Mobiilipelin käytettävyys](stories/25-mobiilipelin-kaytettavyys.md) laajentaa puhelimen pelialuetta ja määrittelee kosketusohjauksen, tiiviin yläpalkin sekä kahvilan astianpesukoneen uuden toiminnan.

[Story 18 · Vuorokausi, tallennus ja varmennus](stories/18-vuorokausi-tallennus-ja-varmennus.md) määrittelee automaattisen päivärytmin ja vanhojen kellovaiheiden siirron uuteen tallenneskeemaan.

[Story 11 · Ellan liikkuminen huoneissa](stories/11-ellan-liikkuminen.md) määrittelee sivuttaiskävelyn, kaksi syvyystasoa ja lähietäisyydeltä käytettävät toiminnot. Kosketuksen tuntuman ja reittien löydettävyyden voi kirjata [manuaalitestauspohjaan](stories/11-manuaalitestaus.md).

## Kahvilan jatkotyö

[Story 24 · Kahvilan astiat ja poistumisovi](stories/24-kahvilan-astiat-ja-poistumisovi.md) lisää asiakaskattauksen, astianpesukoneen ja uuden poistumiskohteen.

[Story 23 · Kahvilan avaaminen ja vieraat](stories/23-kahvilan-avaaminen-ja-vieraat.md) määrittelee asiakkaiden saapumisen aukioloaikana, tarjoilun, pöytäpaikkojen siivouksen ja kahvilan sulkemisen.

[Story 12 · Vapaampi leikki kissakahvilassa](stories/12-kissakahvilan-vapaa-leikki.md) etenee sijoittelusta ja huoneessa näkyvästä palautteesta tarjoiluun ja kissojen leikkiin. Kolmas vaihe kattaa vitriinin, WC-käynnin ja vieraan poistumisen.
