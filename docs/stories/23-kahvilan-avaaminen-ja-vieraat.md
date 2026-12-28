# Story 23 · Kahvilan avaaminen ja vieraat

**Tila** · Toteutettu. [Varmennukset](../progress.md#26122026--kahvilan-avaaminen-ja-vieraat)

> [Story 24](24-kahvilan-astiat-ja-poistumisovi.md) lisää pöytäpaikoille lautasen ja mukin, astianpesukoneen sekä vieraan poistumisen kahvilan ovesta.

## Tavoite

Ella voi avata kahvilan, palvella pöytään saapuvia asiakkaita ja siivota heidän jälkensä. Pelaaja päättää kahvilan aukiolosta. Muissa huoneissa vierailut alkavat ja päättyvät pelaajan toimesta.

## Hyväksymiskriteerit

### Pelipalaute · Vieraat saapuvat kutsusta

Uudessa pelissä ihmisvieraat odottavat kutsua huoneiden ulkopuolella. Huoneiden omat kissat aloittavat tutuilla paikoillaan. Puhelimella voi kutsua ystäviä ja kissoja. Auki oleva kahvila ottaa asiakkaat huoneiden ulkopuolella odottavista ystävistä.

Kahvilasta poistuva tai **Heippa**-toiminnolla hyvästelty vieras siirtyy huoneiden ulkopuolelle kannettavineen. Sulkeminen ja nukkumaanmeno käyttävät samaa poistumissääntöä. Vanhoista tallenteista vapaat ihmisvieraat siirtyvät odottamaan kutsua. Kalusteisiin sijoitetut vieraat ja käynnissä olevat asiakaskäynnit säilyvät.

1. **Vierailut oletuksena.** Nykyinen automaattinen vierailukierto poistuu kaikista huoneista. Suljettuun kahvilaan ei tule asiakkaita itsestään. Puhelimella voi edelleen kutsua ystäviä ja kissoja. **Heippa** ja hahmon vetäminen reunanuolelle toimivat edelleen.
2. **Avaaminen ja saapuminen.** **Avaa kahvila** avaa näkyvästi ulko-oven ja näyttää **Auki**-tilan. Oven paikka vaihtui oikealta vasemmalle [kahvilan asettelupalautteessa](25-mobiilipelin-kaytettavyys.md#kahvilan-asettelu-ja-kahvilammikko). Yksi asiakas saapuu heti, jos hänelle on vapaa ja puhdas paikka. Aukiolon aikana yritetään tuoda yksi asiakas lisää minuutin välein. Asiakas on ystävä, joka saapuu oven suunnasta ja istuu vapaaseen tuoliin. Varattuun tai muruiseen paikkaan ei istuta. Jos sopivaa paikkaa tai asiakasta ei ole, seuraava yritys on seuraavalla vuorolla. Jokaisella hahmolla on pelissä yksi instanssi.
3. **Kalusteet.** Siirrä pöytää hieman vasemmalle pois vitriinin edestä ja lisää kolmas tuoli pöydän taakse. Jokaisella kolmella tuolilla on oma tarjoilu- ja siivouskohta pöydällä. Tavalliselle pöydälle sijoittelulle säilyy neljä paikkaa. Tuolien, tarjoilukohtien ja vitriinin hyllyjen pitää olla erotettavissa ja käytettävissä kosketuksella myös pienessä pystynäkymässä.
4. **Palvelun odotus.** Asiakkaalla on istuutumisesta yksi minuutti aikaa saada syötävää tai juotavaa. Tarjoilu onnistuu asiakkaan pöytäkohtaan tai suoraan asiakkaalle nykyisillä syötävän ja juotavan kelpoisuussäännöillä. Näytä kelvollinen kohde valinnassa ja vedossa. Tyhjä astia tai toiseen pöytäkohtaan asetettu annos ei täytä odotusta. Kun minuutti täyttyy ilman tarjoilua, asiakas lähtee ja peli näyttää **Ei tänään herkkuja. Nähdään Ella!** Paikka jää puhtaaksi. Palaute vaikuttaa vain tähän vierailuun.
5. **Onnistunut tarjoilu.** Ensimmäinen kelvollinen tarjoilu asiakkaalle odotusaikana näyttää **Hyvää palvelua!** ja käynnistää minuutin istuma-ajan tarjoiluhetkestä. Ruoka tai juoma kuluu ja asiakkaan pöytäkohtaan jää näkyvät murut myös suorasta tarjoilusta. Astia jää tyhjänä ja likaisena nykyisen tarjoilusäännön mukaan. Jokainen kelvollinen annos käynnistää minuutin uudelleen. Minuutti viimeisestä annoksesta asiakas lähtee ja sanoo **Maistuvat herkut. Kiitos Ella, nähdään!** Asiakkaan ajastin jatkuu tuolin vaihtuessa ja lattialle siirryttäessä. Puhelimella kutsutun vieraan vierailulla ei ole aikarajaa.
6. **Siivous.** Murut varaavat vain kyseisen asiakaspaikan ja jäävät pöydälle asiakkaan lähdettyä. Peli näyttää **Pöytä kaipaa siivousta**, kun murut estävät uuden saapumisen tai pelaaja yrittää käyttää tyhjää muruista asiakaspaikkaa. Kahvilan vitriinissä on oma uudelleenkäytettävä siivousliina. Vedä liina muruihin tai valitse liina ja napauta murukohtaa. Paikka vapautuu, kun murut on pyyhitty ja tuoli on tyhjä. Pyyhkiminen ei itsessään kutsu asiakasta.
7. **Sulkeminen.** **Sulje kahvila** sulkee oven, keskeyttää saapumiset ja lähettää kaikki paikalla olevat vieraat pois palveluvaiheesta riippumatta. Tämä koskee myös erikseen kutsuttuja vieraita. Ella ja kahvilan omat kissat Mango ja Noki voivat jäädä. Sulkemisesta ei tule palveluarviota. Murut ja astiat säilyvät seuraavaan avaukseen.
8. **Yö ja nukkuminen.** Yön alkaminen ei sulje kahvilaa eikä estä avaamista. Kun Ella käy nukkumaan, kahvila suljetaan ja vieraat poistuvat samalla säännöllä kuin ovesta suljettaessa. Aamulla kahvila avataan taas ovesta.
9. **Tallennus ja aika.** Minuutti tarkoittaa näkyvissä pelattua tosiaikaa. Auki olevan kahvilan aika kuluu myös Ellan käydessä toisessa huoneessa. Taustalla tai sivun ollessa suljettuna kulunut aika ohitetaan. Tallenna aukiolo, istumapaikat, vierailun vaihe ja jäljellä oleva aika sekä murut. Vanhasta tallenteesta peli jatkuu hahmoineen ja tavaroineen, kahvila suljettuna. Uusi tuoli ja kahvilan liina lisätään kerran myös vanhaan tallenteeseen.

## Riippuvuudet

- [Story 12](12-kissakahvilan-vapaa-leikki.md) ja [kahvilan nykyiset säännöt](../room-rules/cafe.md) määrittelevät sijoittelun, vitriinin ja tarjoilun lähtötilan.
- [Story 17](17-ellan-liikkuminen-ja-vierailut.md) määrittelee käsin kutsumisen ja poistamisen. [Story 19](19-huonetoiminnot-ja-aanipalaute.md) määrittelee nykyisen kahvilan oven ja korvattavan viiden minuutin automaattikierron.
- [Story 18](18-vuorokausi-tallennus-ja-varmennus.md) määrittelee näkyvän peliajan ja nukkumisen. Sovita kahvilan ajastus samaan elinkaareen.

## Testit

| Tarkistus | Odotettu tulos |
| --- | --- |
| Ohjattu aika kahvila suljettuna ja muissa huoneissa | Vieraat eivät saavu tai lähde itsestään. Puhelin, **Heippa** ja reunanuolelle vetäminen toimivat. |
| Avaus, minuutin vuorot, kolme tuolia | Yksi saapuu heti ja korkeintaan yksi kullakin vuorolla. Tarkista täysi pöytä, Ellan varaama tuoli, murut ja tilanne, jossa sopivaa asiakasta ei löydy. |
| Tarjoilu pöydälle ja suoraan | Tarkista ruoka ja juoma molempiin kohteisiin, väärä pöytäkohta, tyhjä astia ja tarjoilu ennen aikarajaa sekä sen jälkeen. Varmista tarkat palautetekstit, astiat ja onnistuneen vierailun lähtöaika. |
| Siivous, sulkeminen ja nukkuminen | Murut varaavat yhden paikan, säilyvät suljettaessa ja poistuvat liinalla. Tarkista kaikkien vieraiden poistuminen, avaaminen yöllä ja automaattinen sulkeminen nukkumaan mennessä. |
| Tallennus ja ajastus | Tarkista vanha tallenne, offline-uudelleenlataus, huoneenvaihto ja taustalta palaaminen sekä odottavan ja palvellun asiakkaan jäljellä oleva aika. Tarkista myös samalle hetkelle osuvat lähtö- ja saapumisvuorot. |
| Selain ja kosketus | Tarkista oven avautuminen, saapuminen, palaute, murut, kalusteiden sijoittelu ja kosketuskohteet työpöydällä sekä Androidin pysty- ja vaakakoossa. Tarkista vähennetyn liikkeen tilassa näkyvä tilanvaihto ja palaute. |

[Kahvilan huonesäännöt](../room-rules/cafe.md) ja [vierailujen yhteiset säännöt](../room-rules/README.md#puhelin-ja-vierailut) kuvaavat toteutettua toimintaa.
