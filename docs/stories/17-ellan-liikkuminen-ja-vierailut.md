# Story 17 · Ellan liikkuminen ja vierailut

**Tila** · Toteutettu. Varmennukset kirjataan [edistymisraporttiin](../progress.md).

> [Story 19](19-huonetoiminnot-ja-aanipalaute.md) lisää hyvästelyn ennen poistumisliikettä. [Story 23](23-kahvilan-avaaminen-ja-vieraat.md) korvaa huoneiden automaattisen vierailukierron auki olevan kahvilan asiakasvierailuilla. [Story 23:n pelipalaute](23-kahvilan-avaaminen-ja-vieraat.md#pelipalaute--vieraat-saapuvat-kutsusta) korvaa myös vieraiden aloituspaikat ja poistumisen naapurihuoneeseen.

> [Story 25:n kohdat 1–2](25-mobiilipelin-kaytettavyys.md) korvaavat kosketusnuolet tyhjän kohdan pidolla, joka liikuttaa Ellaa painalluksen suuntaan. Kaikki neljä nuolinäppäintä säilyvät tietokoneohjaimina. Reunaa kohti pidetty syöte siirtää Ellan reitin yli; alla kuvattu reittinuoli säilyy vaihtoehtoisena ohjaustapana.

## Tavoite

Pelaajana voin sekä kävellä Ellalla että siirtää hänet vetämällä. Samat huoneen reunat toimivat kaverien saapumis- ja lähtöreitteinä kaikissa huoneissa. Puhelimella voin valita, kenet haluan leikkiin mukaan.

## Ellan liikkuminen

- Nuolinäppäimet ja kosketusnuolet säilyttävät nykyiset kaksi kävelytasoa, huonekohtaiset esteet ja etualan reitit. Huonejärjestys on kissakahvila, keittiö, keikkasali ja Ellan koti. Viereiseen huoneeseen pääsee kävelemällä etualan yli tai napauttamalla lattian reittinuolta. Reittinuolet korvaavat huonevälilehdet.
- Ellaa voi vetää tai napauttaa valituksi ja napauttaa kohdetta. Päästäminen vapaalle lattialle asettaa jalat lähimmälle sallitulle kävelytasolle. Seinälle, pelialueen ulkopuolelle tai hylättyyn kohteeseen pudottaminen jättää Ellan ja kannettavan paikalleen.
- Ellan valinnan aikana ✓ näkyy hyväksytyissä pudotuskohteissa. Kalusteiden nykyiset rajat pätevät. Esimerkiksi varattuun sänkyyn tai täydelle lavalle pudotus hylätään ja kohteen luona kerrotaan syy. Onnistunut siirtyminen vapauttaa aiemman paikan ja vie kannettavan mukana. Ella voi edelleen vastaanottaa esineitä ja kissoja.
- Toimintokohdetta voi käyttää napauttamalla myös kauempaa. Ella siirtyy paikalle, kun toiminto vaatii häntä, esimerkiksi istuessa, pestessä käsiä tai mennessä nukkumaan. Toiminnon ehdot tarkistetaan ennen siirtymistä. Kävelyn lähimerkki, Enter ja välilyönti käyttävät samaa toimintoa kuin kohteen napautus.
- Jos pelaaja on valinnut esineen ja käyttää lattian reittiä, esine siirtyy Ellan mukana. Huonevaihto ja sijoitus muodostavat yhden tallennettavan tilamuutoksen. Vedon tai kosketuksen peruminen ja kohdistuksen menetys päättävät käynnissä olevan ohjauksen turvallisesti.

## Puhelin ja vierailut

- **Puhelin** on ylätunnisteessa kellon vieressä kaikissa huoneissa. Seinäpuhelin poistuu myös tallenteista. **Soita kaverille** näyttää kaikki ystävät ja kissat nimellä ja kuvalla. Valittu hahmo saapuu sivureunasta kannettavineen. Peli etsii tilaa koko lattialta ja käyttää ruuhkassa väljintä paikkaa. Jos hahmo on jo huoneessa, valikko kertoo siitä, ja hahmon paikka säilyy. Huoneiden vaihto käyttää hahmojen pysyviä tunnisteita. Puhelin on erillinen käyttöliittymän painike, joten se toimii kaikkien asujen, asusteiden ja kannettavien kanssa. Asuja vaihdetaan kodin vaatekaapilla ja keikkasalin vaaterekillä.
- Valitse ystävä tai kissa ja napauta näkyviin tulevaa **Heippa**-reunanuolta tai vedä hahmo siihen. Hahmo poistuu reunan kautta naapurihuoneeseen kannettavineen. Maailman päätyhuoneessa käytetään ainoaa naapurihuoneeseen vievää reunaa. Ella jää paikalleen. Vierailuovien toiminnot poistuvat kaikista huoneista. Kahvilan WC-ovi säilyttää WC-toimintonsa.
- Saapuessaan vieras saa kävelytavan. Suunnilleen puolet huoneen vieraista jää paikalleen ja puolet kulkee rauhallisesti edestakaisin etualalla. Huoneen poikki kulkemiseen menee noin 30 sekuntia. Noin viiden minuutin välein yksi ystävä tai kissa saapuu tai lähtee. Automaattinen saapuminen tuo huoneeseen enintään neljä muuta hahmoa kerrallaan. Pelaajan kutsut toimivat myös automaattisen rajan täytyttyä. Valitse liikutettavat hahmot ja vapaat sijoituspaikat deterministisesti.
- Automaattinen lähtö ja saapuminen odottavat vedon, valinnan ja avoimen valikon ajan. Vieraat kävelevät myös valinnan aikana, ja kohdemerkit seuraavat niiden liikettä. Veto tai modaalinen ikkuna pysäyttää kävelyn hetkeksi. Nukkujat, istujat ja lavalle sijoitetut pysyvät paikoillaan. Kannettava hahmo liikkuu kantajansa mukana. Jos sopivaa hahmoa tai paikkaa ei löydy, vuoro ohitetaan. Taustalta palattaessa väliin jääneitä vuoroja ei ajeta. Saapuminen ja lähtö näkyvät lyhyenä liikkeenä sivureunalla. Vähennetyn liikkeen tilassa rauhallinen kävely jatkuu. Saapumisessa ja lähdössä käytetään heti uutta sijaintia ja lyhyttä palautetta.
- Jälkipalautteena ihmisvieraat voivat tehdä samoja vedettäviä toimintoja kuin Ella: käsienpesun keittiössä sekä käsilläseisonnan, peseytymisen, hampaidenpesun, lukemisen ja rengaskeinun kotona. Varattu pesuallas, pesunurkkaus tai leikkipaikka antaa palautteen. Aktiivista toimintoa tekevä vieras pysyy paikallaan, kunnes toiminto päättyy tai hahmo siirretään.
- Säilytä vanhojen tallenteiden hahmot, esineet, kannettavat ja käytössä olevat leikkipaikat. Poista vanhat vierailuovet tallenteesta ja niiden lisäys vanhaan tallenteeseen. Korvaa vanhat kutsu- ja poistumisreitit yhteisillä toiminnoilla.

## Riippuvuudet ja hyväksyntä

Riippuvuudet ovat [nykyinen kävely](11-ellan-liikkuminen.md), [kohdevihjeet](06-sijoittelun-pohja.md) ja [huonesäännöt](../room-rules/README.md). Sovita käyttöliittymä suunnitelman kohdevalikkoihin, joissa toimintokohde avautuu huoneesta ja valitun hahmon tai esineen sijoitus on ensisijainen. Kellon uudistus on [story 18](18-vuorokausi-tallennus-ja-varmennus.md). Story 17:n vierailuväli toimii nykyisestä päivätilasta riippumatta.

- Tilatestit kattavat Ellan lattiasijoituksen, varatun sängyn ja täyden lavan, paikan vapautumisen, kannettavan huonesiirron, kutsun ja lähdön kaikissa huoneissa, vanhojen poistumisovien tallennemigraation sekä yhden instanssin per hahmo. Aja vierailukierto ohjatulla ajalla ja tarkista automaattinen enimmäismäärä, suojatut hahmot, siirron peruutus ja taustalla vietetyn ajan ohitus.
- Selaimessa kävele reittien yli ja napauta lattian reittinuolta. Sijoita Ella hiirellä, kosketuksella ja napauttamalla sekä käynnistä vähintään istuminen, käsienpesu ja nukkuminen. Vedä ihmisvieras käsienpesuun, jumppamatolle, pesunurkkaukseen, hammasharjalle, kuvakirjalle ja renkaisiin. Kutsu erikseen ystävä ja kissa, hyvästele hahmo nuolella ja vedolla ja varmista WC:n toiminta. Toista kutsu ja huoneenvaihto tuotantoversiossa offline-uudelleenlatauksen jälkeen.
- Tarkista työpöytä sekä Androidin pysty- ja vaakanäkymä, myös ✓-merkkien ja reunanuolien kohdistus. Varmista näkyvä saapumis- ja poistumisliike sekä palaute vähennetyllä liikkeellä. Aja `npm.cmd run check` ja kirjaa tulokset, kuvakaappaukset ja mahdollinen laitevarmennuksen aukko edistymisraporttiin.
- Päivitä toteutuksen yhteydessä yhteiset ja huonekohtaiset säännöt, niiden testit ja README. Merkitse aiemmista storyista korvatut huonevälilehti-, lähitoiminto-, puhelu- ja vierailuovikohdat ja linkitä tähän storyyn.
