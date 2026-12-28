# Huoneiden sijoittelusäännöt

[Kissakahvila](cafe.md) · [Keittiö](kitchen.md) · [Keikkasali](stage.md) · [Ellan koti](home.md)

Tämän hakemiston säännöt kuvaavat pelin nykyistä toimintaa. Kalusteen säännöt ovat sen omalla huonesivulla. Tässä kuvatut liikkuvien kohteiden säännöt pätevät jokaisessa huoneessa. Taulukoiden tunnisteet yhdistävät säännöt niiden alla oleviin testitapauksiin.

## Sijoittaminen ja huoneen vaihto

Valitse esine tai hahmo napauttamalla tai aloita veto. Valinta näkyy kohteen korostuksena ja sitä vastaavina sijoitusmerkkeinä, ei pelialueen alle tulevana nimirivinä. Napauta merkkiä tai vedä merkille tai kohteen päälle. Vedon aikana päällimmäinen sopiva kohde voittaa. Jos kohdalla on vain sopimattomia kohteita, sijoitus hylätään. Valinnan voi perua napauttamalla tyhjää taustaa. Vedon peruutus ja huoneen ulkopuolelle pudottaminen jättävät esineen ennalleen.

Esinettä voi vetää myös vapaaseen kohtaan pelialueella. Tämä irrottaa sen paikasta tai kantajasta ja rajaa sijainnin pelialueelle. Näkyvän lattian ja kalusteiden tarkemmat säännöt löytyvät [kissakahvilan](cafe.md) ja [keittiön](kitchen.md) sivuilta. **Siirrä huoneeseen** irrottaa valinnan aiemmasta paikasta ja siirtää sen sekä mukana kulkevat esineet. Ella seuraa huoneen vaihtuessa. Eri huoneissa olevia olioita, oliota itseensä tai kantajaa omaan kannettavaansa ei voi yhdistää.

Tyhjän lattia-alueen painaminen liikuttaa Ellaa painalluksen suunnassa, kunnes painike tai sormi vapautetaan. Hahmon tai tavaran painaminen valitsee sen tai aloittaa vedon; Ella ei liiku niiden päältä pidettäessä. Klikkauksella valittua hahmoa tai tavaraa voi pitää ja vetää. Päällekkäin olevista liikkuvista kohteista Ella näkyy päällimmäisenä, muut ihmiset kissojen ja tavaroiden päällä ja kissat tavaroiden päällä. Kannettava tavara näkyy kantajansa päällä. Pystysuunta vaihtaa etu- ja taaemman tason kulkukohtien ja esteiden rajoissa. Näppäimistön nuolet vasemmalle, oikealle, ylös ja alas toimivat tietokoneella. Aktiivisen valinnan aikana tyhjän kohdan napautus peruu valinnan eikä liikuta Ellaa. Tason voi vaihtaa myös vetämällä Ellan sallitulle kohdalle. Viereiseen huoneeseen pääsee pitämällä painallusta pelialueen vasenta tai oikeaa reunaa tai lattian reittinuolta kohti, kunnes Ella kulkee nykyistä reittiä pitkin rajan yli. Reittinuolen napautus vaihtaa huonetta heti. Ellan voi myös vetää reuna-alueelle. Reuna ilman naapuria pysäyttää Ellan saman huoneen kävelylinjalle. Esineiden ja toimintokohteiden napautukset sekä pudotukset käsitellään ennen taustan liikettä.

Pelinäkymässä on yksi aina näkyvä tilarivi. Siinä näkyvät huoneen nimi ja viimeisin toiminto-, valinta- tai sijoitusviesti. Viesti mahtuu tilariville eikä lisää pelialueen alle erillistä tekstiriviä.

Lattialle sijoitus valitsee läheisen sallitun kävelytason. Voit napauttaa istuinta, allasta tai sänkyä myös kauempaa. Ella siirtyy kohteelle, jos toiminnon ehdot täyttyvät. Lähietäisyydellä näkyvä ✓, Enter ja välilyönti käyttävät samaa toimintoa. Varattu paikka hylkää siirron ennen kuin Ella vaihtaa paikkaa. Onnistunut siirto vapauttaa aiemman paikan ja vie kannettavan mukana. Huoneenvaihto vie myös Ellan mukana kulkevan esineen.

Kalusteet, tahrat ja muut ympäristökohteet ovat kiinteitä. Kalustetaulukoissa **irtoesine** tarkoittaa kaikkia siirrettäviä esineitä, myös likaisia astioita, mutta ei ihmisiä eikä kissoja. Kapasiteetti lasketaan muista jo paikan käyttävistä olioista. Onnistunut muutos tallentuu paikallisesti. Hylätty sijoitus ei muuta pelitilaa. Testit tarkistavat myös onnistuneen tilan luettavuuden tallenteesta.

## Puhelin ja vierailut

Kellon vieressä oleva **Puhelin** avaa **Soita kaverille** -valikon kaikissa huoneissa. Ystävät ja kissat löytyvät nimellä ja kuvalla. Kutsuttu saapuu sivureunasta kannettavineen. Jos reunan paikat ovat varattuja, peli etsii tilaa koko lattialta. Täydessä huoneessa kutsuttu sijoitetaan mahdollisimman kauas muista. Jos hahmo on jo paikalla, valikko kertoo siitä ja hahmo pysyy paikallaan. Valitse vieras tai kissa ja napauta **Heippa** tai vedä hahmo reunanuolelle. Hahmo sanoo Ellalle **Hei!** ennen kuin poistuu kannettavineen huoneiden ulkopuolelle. Ella jää paikalleen. Kahvilan WC-ovi toimii edelleen vessana.

Uuden pelin alkaessa ihmisvieraat odottavat huoneiden ulkopuolella. Huoneiden omat kissat ovat aloituspaikoillaan. Vieraat tulevat kutsusta. Auki oleva [kissakahvila](cafe.md) voi myös ottaa asiakkaita huoneiden ulkopuolelta. Kahvilassa vieraan voi saattaa ulos myös ulko-ovesta. Hyvästellyn vieraan voi kutsua uudelleen puhelimella. Osa vapaalla lattialla olevista hahmoista kulkee hiljaa edestakaisin. Liikkuva vieras kulkee näkyvän huoneen lattian etualaa pitkin noin 30 sekunnissa reunasta toiseen. Liike ja kävelysuunta tallentuvat pelin mukana. Valinta ei pysäytä kävelyä, ja kohdemerkit seuraavat liikkuvia vieraita. Veto ja modaalinen ikkuna pysäyttävät kävelyn hetkeksi. Vähennetyn liikkeen tilassa rauhallinen kävely jatkuu, ja reunasiirrosta näkyy teksti. Istuvat, nukkuvat ja lavalle sijoitetut hahmot eivät kävele edestakaisin. Kannettava hahmo liikkuu kantajansa mukana.

## Vuorokausi

Uusi peli alkaa ensimmäisen päivän aamusta kello 06.00. Yläpalkin kello näyttää päivän numeron, vaiheen ja alkaneen pelitunnin. Näkyvissä pelattu minuutti vastaa kahta pelituntia. Aamu, päivä, ilta ja yö alkavat kello 06.00, 12.00, 18.00 ja 00.00. Huoneen valaistus vaihtuu vaiheen mukana. Kellon napautus kertoo ajan kulusta ja [kodin univalinnoista](home.md). Seuraavan aamun alkaessa päivälaskuri kasvaa kerran, nukkuva Ella herää ja huoneiden järjestelyt sekä käynnissä oleva keikka säilyvät.

Aika pysähtyy, kun peli piilotetaan, suljetaan tai keskeytetään. Pelitoimet, vaiheen vaihtuminen ja sivulta poistuminen tallentavat päivän numeron ja päivän alusta kuluneen ajan. Peli jatkuu tallennetusta kohdasta myös offline-tilassa.

## Yhteiset kohteet

| Sääntö | Siirrettävä | Kohde | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| Y1 | Valmis ruoka tai juoma | Ihminen | Ei vaadi istumista tai vapaata syliä. | Annos kuluu. Sen tilalle jää likainen astia hahmon viereen. |
| Y2 | Kissanruoka | Kissa | Ei paikkaehtoa. | Ruoka kuluu. Likainen ruokakuppi jää kissan viereen. |
| Y3 | Kissanruoka tai ruokakuppi | Ruokakuppi tai kissanruoka | Kupin pitää olla tyhjä ja puhdas. | Kuppi täyttyy samassa kohdassa ja ruoka kuluu. Täysi tai likainen kuppi hylätään. |
| Y4 | Lelu, kuten lankakerä tai leluhiiri | Kissa | Ei paikkaehtoa. | Kissa leikkii. Leikkihiiri kiertää kissan ja jää tämän viereen, muut lelut jäävät lähtöpaikkaansa. Hiiren paikka tallentuu. |
| Y5 | Asu | Ihminen | Ei vaadi vapaata syliä. | Hahmo pukee uuden asun. Vanha asu jää hahmon viereen. |
| Y6 | Kissa tai irtoesine | Ihminen | Yksi kannettava. Raaka-aineita, kissanruokaa ja valmiita annoksia ei kanneta. Ruokinta, pukeminen ja Ellan hygienia käsitellään ensin. | Kissa tai tavara kulkee hahmon mukana. Varattu syli hylkää uuden kannettavan. |
| Y7 | Moppi tai siivousliina | Tahra tai muruset | Sotkun on oltava samassa huoneessa. Keittiössä moppi sopii lätäkköön ja siivousliina työtason muruihin. | Sotku poistuu. Keittiössä väline palaa kaappitasolle. Muissa huoneissa väline jää lähtöpaikkaansa. |
| Y8 | Hammasharja | Ella | Ellan käden pitää olla vapaa tai harja on jo hänen kädessään. | Ella pesee hampaat. Harja jää käteen ja hammastahna palaa kodin altaan viereen. |
| Y9 | Kahvikannu tai muki | Muki tai kahvikannu | Mukin pitää olla tyhjä ja puhdas. | Muki täyttyy samassa kohdassa. Kannu säilyy lähtöpaikassaan. |
| Y10 | Hattu, maski tai lasit | Ella | Yksi kutakin. | Asuste näkyy Ellalla ja kulkee mukana. Vaihdossa aiempi kappale laskeutuu Ellan viereen tai palaa keikkasalin vaaterekkiin. |
| Y11 | Mikrofoni | Kissa | Yksi mikrofoni tassuihin. | Kissa laulaa ja mikrofoni kulkee sen mukana. Napauta kissaa kuullaksesi laulun uudelleen tai vedä mikrofoni takaisin lattialle. |

Täyttäessä voit valita kumman tahansa esineen ensin ja vedossa osua myös astian kosketusalueen reunaan. Yhdistäminen toimii, kun esineet ovat samassa huoneessa, myös kalusteilla ja sylissä. ✓-merkki auttaa, jos toinen esine peittää astiaa.

Kissan napauttaminen silittää kissaa. Jos irtoesine tai hahmo on jo valittu, eri kissan napauttaminen yrittää ensin sijoitusta. Yhdistelmät, joita näillä sivuilla ei sallita, hylätään. Kissanruoka ja tähtikeksit sopivat kissalle. Kissakahvilassa myös Kakkupala käy kissalle. Keittiössä tyhjän tai likaisen astian tarjoiluyritys säilyttää astian lähtöpaikassa. Keittiön lätäköllä ja työtason muruilla on [omat siivoussääntönsä](kitchen.md).

## Testitapaukset

Lähtökohtana on uusi peli. Valmistelussa `@tunniste` tuo esineen huoneeseen, `+tunniste` lisää uuden ja `dirty` merkitsee astian likaiseksi. `esine > kohde` yrittää sijoitusta ja `cook` käynnistää laitteen. Testi lukee tuloksesta tarkistettavat tilakentät. `-` tarkoittaa tyhjää saraketta. `null` tarkoittaa poistettua instanssia tai puuttuvaa kenttää. `$` viittaa koko pelin tilaan.

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| Y1 | pot > cup | cup > ella | kyllä | {"cup":{"def":"cup","dirty":true,"parent":null}} |
| Y2 | - | catfood > mango | kyllä | {"catfood":{"def":"bowl","dirty":true,"parent":null}} |
| Y3 | @bowl | catfood > bowl | kyllä | {"catfood":null,"bowl":{"def":"bowl","fill":"catfood","x":10,"y":70}} |
| Y3 | - | bowl > catfood | kyllä | {"catfood":null,"bowl":{"fill":"catfood","parent":"counter","link":"display","slot":6}} |
| Y3 | dirty bowl | catfood > bowl | ei | - |
| Y3 | dirty bowl | bowl > catfood | ei | - |
| Y4 | - | yarn > mango | kyllä | {"mango":{"pose":"play"},"yarn":{"parent":null,"x":72,"y":86}} |
| Y4 | @mouse | mouse > mango | kyllä | {"mango":{"pose":"play"},"mouse":{"parent":null}} |
| Y5 | @apron | apron > ella | kyllä | {"ella":{"outfit":"apron"},"apron":{"def":"casual","parent":null}} |
| Y6 | - | mango > ella | kyllä | {"mango":{"parent":"ella","link":"carry"}} |
| Y6 | cup > ella | mango > ella | ei | - |
| Y6 | @milk | milk > ella | ei | - |
| Y7 | +spill; @mop | mop > spill | kyllä | {"spill":null,"mop":{"parent":null}} |
| Y7 | +spill | cup > spill | ei | - |
| Y8 | @brush | brush > ella | kyllä | {"ella":{"pose":"teeth"},"brush":{"parent":"ella","link":"carry"}} |
| Y9 | cup > ella | pot > cup | kyllä | {"cup":{"fill":"coffee","parent":"ella","link":"carry"},"pot":{"parent":"counter"}} |
| Y9 | cup > table | cup > pot | kyllä | {"cup":{"fill":"coffee","parent":"table","link":"surface"},"pot":{"parent":"counter"}} |
| Y9 | pot > cup | cup > pot | ei | - |
| Y9 | dirty cup | cup > pot | ei | - |
| Y10 | @starhat | starhat > ella | kyllä | {"starhat":{"parent":"ella","link":"wear","room":"cafe"},"ella":{"outfit":"casual"}} |
| Y11 | @mic | mic > mango | kyllä | {"mic":{"parent":"mango","link":"carry","room":"cafe"}} |
