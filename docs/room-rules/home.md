# Ellan koti

Huoneen leikit löytyvät kuvista. Korostus ja ✓ näyttävät sopivat kohteet kävellessä tai hahmoa siirrettäessä. Sänky ja jumppamatto käytetään etualalta. Kuvakirja, renkaat, risti-nolla, vaatekaappi ja pesunurkkaus löytyvät taaemmalta kävelylinjalta. Sängyn kohdalla ei voi siirtyä taaemmas. Leikit voi avata myös suoraan kuvasta.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| H1 | Ellan sänky `bed` | Ihminen tai kissa | Yksi nukkuja. Sotku ei estä nukkumista. | Hahmo nukkuu sängyssä. Kun Ella nukkuu, sängyn napautus tai lähimerkki avaa **Univalinnat**. **Herää** nostaa Ellan sängyn viereen ja säilyttää päivän sekä vaiheen. **Aloita uusi aamu** herättää Ellan ja siirtää ajan seuraavan päivän alkuun. Myös automaattinen aamu herättää Ellan ja sulkee valikon. Varattu sänky pitää hahmot paikoillaan. Nukkuja ja vuorokauden kohta tallentuvat. |
| H2 | Kissanpeti `petbed2` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. |
| H3 | Vaatekaappi `cabinet` | Irtoesine | Kolme kodin asua ja kuusi muuta tavaraa. | Napauta pyjamaa, jumppa-asua tai mekkoa, niin Ella pukee sen ja asu pysyy valikoimassa. Muut tavarat voi noutaa. |
| H4 | Pesunurkkaus `bath` | Ella | Muut hahmot ja esineet hylätään. | Ella siirtyy altaan kohdalle taaemmalle tasolle. Altaalta kohoaa pieni saippuakupla. |
| H5 | Syntymäpäivälahja `gift` | Ei sijoituksia | Napauta lahjaa huoneen oikeassa laidassa tai käytä ✓-merkkiä etualalla. | Kortin konfetti sataa jatkuvasti ja syntymäpäiväkappale alkaa. Vähennetyn liikkeen tilassa konfetti pysyy aluksi paikallaan. **Käynnistä konfettisade** aloittaa sateen ja **Pysäytä konfettisade** pysäyttää sen. Sulje kortti painikkeella **Jatka leikkiä** tai ruksista. Lahjan voi avata uudelleen. |
| H6 | Yövalo `secret` | Ei sijoituksia | Napauta ilman valintaa. | Tähtikissan salaisuus paljastuu. |
| H7 | Kuvakirja `home-book` | Ei sijoituksia | Ella käyttää kirjaa yhdellä lukupaikalla. | Ella istuu lukemaan. Uusi napautus kääntää sivua, ja kävely tai huoneenvaihto sulkee kirjan. Katsottu sivu tallentuu. |
| H8 | Jumppamatto `home-mat` ja renkaat `home-rings` | Ei sijoituksia | Yksi Ella kerrallaan. Varattu leikkipaikka antaa palautteen. | Ella käy käsillään tai keinuu. Kävely ja huoneenvaihto päättävät tempun. Ladattaessa Ella on jaloillaan. |
| H10 | Risti-nolla `home-tic` | Ei sijoituksia | Pelaaja käyttää ristiä, tietokone ympyrää. Varattuun ruutuun ei voi pelata. | Kolme merkkiä peräkkäin päättää pelin voittoon. Täysi lauta ilman kolmea on tasapeli. Peli tallentaa keskeneräisen kierroksen ja tarjoaa uuden pelin. |
| H11 | Hammasharja | Hammastahna | Tahnan ja harjan voi yhdistää kummassa järjestyksessä tahansa. | Tahna näkyy harjassa. Kun hampaat pestään, harja jää Ellan käteen ja tahnatuubi palaa altaan viereen. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| H1 | @ella | ella > bed | kyllä | {"ella":{"parent":"bed","pose":"sleep"}} |
| H1 | - | mochi > bed | kyllä | {"mochi":{"parent":"bed","pose":"sleep"}} |
| H1 | mochi > bed; @ella | ella > bed | ei | - |
| H2 | - | mochi > petbed2 | kyllä | {"mochi":{"parent":"petbed2","pose":"sleep"}} |
| H2 | mochi > petbed2; @helmi | helmi > petbed2 | ei | - |
| H3 | - | brush > cabinet | kyllä | {"brush":{"parent":"cabinet","link":"store"}} |
| H3 | - | mochi > cabinet | ei | - |
| H4 | @ella | ella > bath | kyllä | {"ella":{"pose":"wash","parent":null,"x":83,"y":66}} |
| H4 | @sumi | sumi > bath | ei | - |
| H5 | - | brush > gift | ei | - |
| H6 | - | mochi > secret | ei | - |
| H7 | - | brush > home-book | ei | - |
| H8 | - | mochi > home-mat | ei | - |
| H8 | @sumi | sumi > home-rings | ei | - |
| H10 | - | brush > home-tic | ei | - |
| H11 | - | toothpaste > brush | kyllä | {"brush":{"pasted":true}} |
