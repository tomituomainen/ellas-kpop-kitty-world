# Huoneiden sijoittelusäännöt

[Kissakahvila](cafe.md) · [Keittiö](kitchen.md) · [Keikkasali](stage.md) · [Ellan koti](home.md)

Tämän hakemiston säännöt kuvaavat pelin nykyistä toimintaa. Kalusteen säännöt ovat sen omalla huonesivulla. Tässä kuvatut liikkuvien kohteiden säännöt pätevät jokaisessa huoneessa. Taulukoiden tunnisteet yhdistävät säännöt niiden alla oleviin testitapauksiin.

## Sijoittaminen ja huoneen vaihto

Valitse esine tai hahmo napauttamalla tai aloita veto. Korostus ja ✓ näyttävät näkyvät kohteet, jotka hyväksyvät valinnan juuri nyt. Napauta merkkiä tai vedä merkille tai kohteen päälle. Vedon aikana päällimmäinen sopiva kohde voittaa. Jos kohdalla on vain sopimattomia kohteita, sijoitus hylätään. Valinnan voi perua napauttamalla taustaa tai valitsemalla **Peru valinta**. Vedon peruutus ja huoneen ulkopuolelle pudottaminen jättävät esineen ennalleen.

Esinettä voi vetää myös vapaaseen kohtaan pelialueella. Tämä irrottaa sen paikasta tai kantajasta ja rajaa sijainnin niin, että esine pysyy pelialueella. Tällä hetkellä vapaa alue kattaa myös taustakuvan seinän, jos siinä kohdassa ei ole kohdetta. **Siirrä huoneeseen** irrottaa valinnan aiemmasta paikasta ja siirtää sen sekä mukana kulkevat esineet. Ella seuraa huoneen vaihtuessa. Eri huoneissa olevia olioita, oliota itseensä tai kantajaa omaan kannettavaansa ei voi yhdistää.

Muilla pelihahmoilla ja irtoesineillä on vetovalinta. Ellaa ohjataan nuolilla, ja Ellan oma toiminto, kuten istuminen tai nukkuminen, avataan lähietäisyydellä näkyvästä ✓-merkistä. Samat taulukoissa dokumentoidut kalusteiden ehdot ja kapasiteetit pätevät. Taulukoiden Ellan sijoitustestit tarkistavat yhteistä tilalogiikkaa. Kalusteet, tahrat ja muut ympäristökohteet ovat kiinteitä. Kalustetaulukoissa **irtoesine** tarkoittaa kaikkia siirrettäviä esineitä, myös likaisia astioita, mutta ei ihmisiä eikä kissoja. Kapasiteetti lasketaan muista jo paikan käyttävistä olioista. Onnistunut muutos tallentuu paikallisesti. Hylätty sijoitus ei muuta pelitilaa. Testit tarkistavat myös onnistuneen tilan luettavuuden tallenteesta.

## Yhteiset kohteet

| Sääntö | Siirrettävä | Kohde | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| Y1 | Valmis ruoka tai juoma | Ihminen | Ei vaadi istumista tai vapaata syliä. | Annos kuluu. Sen tilalle jää likainen astia hahmon viereen. |
| Y2 | Kissanruoka | Kissa | Ei paikkaehtoa. | Ruoka kuluu. Likainen ruokakuppi jää kissan viereen. |
| Y3 | Kissanruoka | Ruokakuppi | Kupin pitää olla puhdas. | Tyhjä kuppi korvautuu ruokaa sisältävällä esineellä samassa kohdassa. Likainen kuppi hylätään. |
| Y4 | Lelu, myös mikrofoni | Kissa | Ei paikkaehtoa. | Kissa leikkii. Lelu jää lähtöpaikkaansa. |
| Y5 | Asu | Ihminen | Ei vaadi vapaata syliä. | Hahmo pukee uuden asun. Vanha asu jää hahmon viereen. |
| Y6 | Kissa tai irtoesine | Ihminen | Yksi kannettava. Raaka-aineita, kissanruokaa ja valmiita annoksia ei kanneta. Ruokinta, pukeminen ja Ellan hygienia käsitellään ensin. | Kissa tai tavara kulkee hahmon mukana. Varattu syli hylkää uuden kannettavan. |
| Y7 | Moppi tai siivousliina | Tahra tai muruset | Sotkun on oltava samassa huoneessa. | Sotku poistuu. Väline jää lähtöpaikkaansa. |
| Y8 | Hammasharja tai pyyhe | Ella | Ei vaadi vapaata syliä. | Ella pesee hampaat tai pesee ja kuivaa kasvot. Väline jää lähtöpaikkaansa. |

Kissan napauttaminen silittää kissaa. Jos irtoesine tai hahmo on jo valittu, eri kissan napauttaminen yrittää ensin sijoitusta. Yhdistelmät, joita näillä sivuilla ei sallita, hylätään. Esimerkiksi kissanruoka ei sovi ihmiselle eikä valmis ihmisille tarkoitettu annos kissalle.

## Testitapaukset

Lähtökohtana on uusi peli. Valmistelussa `@tunniste` tuo esineen huoneeseen, `+tunniste` lisää uuden ja `dirty` merkitsee astian likaiseksi. `esine > kohde` yrittää sijoitusta ja `cook` käynnistää laitteen. Testi lukee tuloksesta tarkistettavat tilakentät. `-` tarkoittaa tyhjää saraketta. `null` tarkoittaa poistettua instanssia tai puuttuvaa kenttää. `$` viittaa koko pelin tilaan.

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| Y1 | - | coffee > ella | kyllä | {"coffee":{"def":"cup","dirty":true,"parent":null}} |
| Y2 | - | catfood > luna | kyllä | {"catfood":{"def":"bowl","dirty":true,"parent":null}} |
| Y3 | +bowl | catfood > bowl | kyllä | {"bowl":null,"catfood":{"def":"catfood","x":10,"y":70}} |
| Y3 | +bowl; dirty bowl | catfood > bowl | ei | - |
| Y4 | - | yarn > luna | kyllä | {"luna":{"pose":"play"},"yarn":{"parent":null,"x":72,"y":86}} |
| Y5 | - | apron > ella | kyllä | {"ella":{"outfit":"apron"},"apron":{"def":"casual","parent":null}} |
| Y6 | - | luna > ella | kyllä | {"luna":{"parent":"ella","link":"carry"}} |
| Y6 | cup > ella | luna > ella | ei | - |
| Y6 | @milk | milk > ella | ei | - |
| Y7 | @mop | mop > spill | kyllä | {"spill":null,"mop":{"parent":null}} |
| Y7 | - | cup > spill | ei | - |
| Y8 | @brush | brush > ella | kyllä | {"ella":{"pose":"teeth"},"brush":{"parent":null}} |
| Y8 | @towel | towel > ella | kyllä | {"ella":{"pose":"wash"},"towel":{"parent":null}} |
